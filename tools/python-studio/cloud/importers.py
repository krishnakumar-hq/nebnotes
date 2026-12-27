"""Local zero-cost document and image importers for NEB Notes Python Studio.

Supports:
- PDF: pypdf text extraction per page, scanned-page detection, optional local Tesseract OCR check, original PDF preservation.
- PPTX: slide-ordered text & embedded image extraction via zipfile + XML, original PPTX preservation.
- DOCX: heading, paragraph, table & embedded image extraction via zipfile + XML, original DOCX preservation.
- Images: signature validation, animated GIF preservation, safe local compression/resize/rotate, SHA-256 duplicate check.
"""
from __future__ import annotations

import hashlib
import re
import shutil
import stat
import zipfile
from html.parser import HTMLParser
from pathlib import PurePosixPath
from dataclasses import dataclass, field
from pathlib import Path
from typing import Any
from xml.etree import ElementTree as ET

from .block_model import new_block

MAX_D1_ASSET_BYTES = 12 * 1024 * 1024

MAX_OPENXML_ENTRIES = 512
MAX_OPENXML_TOTAL_BYTES = 120 * 1024 * 1024
MAX_OPENXML_ENTRY_BYTES = 60 * 1024 * 1024
MAX_LEGACY_TEXT_BYTES = 5 * 1024 * 1024


def validate_openxml_archive(path: Path) -> None:
    """Reject unsafe, macro-enabled or zip-bomb-like DOCX/PPTX containers."""
    if path.stat().st_size > MAX_OPENXML_TOTAL_BYTES:
        raise ValueError("Office document exceeds the 120 MB compressed file limit.")
    with zipfile.ZipFile(path, "r") as archive:
        infos = archive.infolist()
        if not infos or len(infos) > MAX_OPENXML_ENTRIES:
            raise ValueError("Office archive must contain between 1 and 512 entries.")
        names = set()
        total = 0
        for info in infos:
            name = info.filename
            normalized = name.rstrip("/")
            raw_parts = normalized.split("/")
            mode = (info.external_attr >> 16) & 0xFFFF
            lower_name = normalized.lower()
            if (
                not normalized
                or "\\" in name
                or ":" in name
                or name.startswith("/")
                or any(part in {"", ".", ".."} for part in raw_parts)
                or normalized in names
                or stat.S_ISLNK(mode)
                or (info.flag_bits & 0x1)
                or "vbaproject.bin" in lower_name
                or "macroenabled" in lower_name
            ):
                raise ValueError("Office archive contains an unsafe, duplicate, encrypted or macro-enabled entry.")
            names.add(normalized)
            if info.is_dir():
                continue
            if info.file_size > MAX_OPENXML_ENTRY_BYTES:
                raise ValueError("An Office archive entry exceeds the 60 MB safety limit.")
            if info.file_size and not info.compress_size:
                raise ValueError("Office archive contains an invalid compressed entry.")
            total += info.file_size
            if total > MAX_OPENXML_TOTAL_BYTES:
                raise ValueError("Office archive exceeds the 120 MB uncompressed size limit.")
            if info.file_size > 1024 * 1024 and info.compress_size > 0:
                if info.file_size / info.compress_size > 1000:
                    raise ValueError("Office archive contains a suspiciously compressed entry.")
            if lower_name.endswith((".xml", ".rels")):
                xml_bytes = archive.read(info).upper()
                if b"<!DOCTYPE" in xml_bytes or b"<!ENTITY" in xml_bytes:
                    raise ValueError("Office XML with DTD or entity declarations is not accepted.")


class _LegacyHtmlParser(HTMLParser):
    """Convert a restricted subset of legacy HTML to inert text/Markdown blocks."""

    DROP_TAGS = {"script", "style", "iframe", "object", "embed", "svg", "math", "form", "input", "button", "textarea", "select", "option", "template", "noscript"}
    VOID_TAGS = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"}
    BLOCK_TAGS = {"p", "div", "section", "article", "blockquote", "pre"}

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.blocks: list[dict[str, Any]] = []
        self.drop_depth = 0
        self.mode: str | None = None
        self.parts: list[str] = []
        self.heading_level = 2
        self.list_items: list[str] | None = None
        self.list_ordered = False
        self.table_rows: list[list[str]] | None = None
        self.table_cells: list[str] = []
        self.total_chars = 0

    def _text(self) -> str:
        return " ".join("".join(self.parts).split()).strip()

    def _start_text(self, mode: str):
        if self.mode == "paragraph":
            value = self._text()
            if value:
                self.blocks.append(new_block("paragraph", text=value))
        self.mode = mode
        self.parts = []

    def _flush_text(self):
        value = self._text()
        if value and self.mode == "heading":
            self.blocks.append(new_block("heading", level=self.heading_level, text=value))
        elif value and self.mode == "paragraph":
            self.blocks.append(new_block("paragraph", text=value))
        elif value and self.mode == "list-item" and self.list_items is not None:
            self.list_items.append(value)
        elif value and self.mode == "table-cell" and self.table_rows is not None:
            self.table_cells.append(value)
        self.parts = []
        self.mode = None

    def handle_starttag(self, tag, attrs):
        tag = tag.lower()
        if tag in self.DROP_TAGS:
            if tag not in self.VOID_TAGS:
                self.drop_depth += 1
            return
        if self.drop_depth:
            return
        if tag in {"ul", "ol"}:
            self._flush_text()
            self.list_items = []
            self.list_ordered = tag == "ol"
        elif tag == "table":
            self._flush_text()
            self.table_rows = []
        elif tag == "tr" and self.table_rows is not None:
            self._flush_text()
            self.table_cells = []
        elif tag in {"td", "th"} and self.table_rows is not None:
            self._start_text("table-cell")
        elif tag == "li" and self.list_items is not None:
            self._start_text("list-item")
        elif re.fullmatch(r"h[1-6]", tag):
            self._start_text("heading")
            self.heading_level = int(tag[1])
        elif tag in self.BLOCK_TAGS and self.list_items is None and self.table_rows is None:
            self._start_text("paragraph")
        elif tag == "br" and self.mode:
            self.parts.append(" ")
        if len(self.blocks) > 5000:
            raise ValueError("Legacy document produces too many content blocks.")

    def handle_endtag(self, tag):
        tag = tag.lower()
        if tag in self.DROP_TAGS:
            if self.drop_depth:
                self.drop_depth -= 1
            return
        if self.drop_depth:
            return
        if tag in {"h1", "h2", "h3", "h4", "h5", "h6", "p", "div", "section", "article", "blockquote", "pre", "li", "td", "th"}:
            self._flush_text()
        elif tag in {"ul", "ol"}:
            self._flush_text()
            if self.list_items:
                self.blocks.append(new_block("list", ordered=self.list_ordered, items=self.list_items))
            self.list_items = None
        elif tag == "tr" and self.table_rows is not None:
            self._flush_text()
            if self.table_cells:
                self.table_rows.append(self.table_cells)
            self.table_cells = []
        elif tag == "table":
            self._flush_text()
            if self.table_rows:
                headers = self.table_rows[0]
                rows = self.table_rows[1:]
                if len(headers) == 1 and rows and len(rows[0]) == 1:
                    self.blocks.extend(new_block("paragraph", text=" | ".join(row)) for row in self.table_rows)
                else:
                    width = len(headers)
                    normalized = [row + [""] * max(0, width - len(row)) for row in rows]
                    self.blocks.append(new_block("table", headers=headers, rows=[row[:width] for row in normalized]))
            self.table_rows = None

    def handle_data(self, data):
        if self.drop_depth or not data:
            return
        self.total_chars += len(data)
        if self.total_chars > MAX_LEGACY_TEXT_BYTES:
            raise ValueError("Extracted legacy text exceeds the 5 MB safety limit.")
        if self.mode:
            self.parts.append(data)
        elif data.strip() and self.list_items is None and self.table_rows is None:
            self.mode = "paragraph"
            self.parts = [data]


def import_legacy_html(path: Path) -> ImportReport:
    """Convert a legacy HTML page into inert, editable heading/text/list/table blocks."""
    report = ImportReport(source_path=path, kind="legacy-html")
    if not path.is_file() or path.suffix.lower() not in {".html", ".htm"}:
        report.ok = False
        report.warnings.append("Choose an existing .html or .htm file.")
        return report
    if path.stat().st_size > MAX_LEGACY_TEXT_BYTES:
        report.ok = False
        report.warnings.append("Legacy HTML exceeds the 5 MB import limit.")
        return report
    try:
        source = path.read_text(encoding="utf-8-sig", errors="replace")
        parser = _LegacyHtmlParser()
        parser.feed(source)
        parser.close()
        parser._flush_text()
        if parser.list_items:
            parser.blocks.append(new_block("list", ordered=parser.list_ordered, items=parser.list_items))
        if parser.table_rows:
            headers = parser.table_rows[0]
            report.blocks = parser.blocks + [new_block("table", headers=headers, rows=parser.table_rows[1:])]
        else:
            report.blocks = list(parser.blocks)
        report.text_extracted = any(
            (block.get("text") or block.get("items") or block.get("headers"))
            for block in report.blocks
        )
        report.total_units = 1
        if not report.text_extracted:
            report.manual_review_required = True
            report.warnings.append("No readable text was found. The original HTML remains unchanged.")
        if "\ufffd" in source:
            report.manual_review_required = True
            report.warnings.append("Some characters required replacement during UTF-8 decoding; review the converted text.")
    except Exception as exc:
        report.ok = False
        report.warnings.append(f"Could not convert legacy HTML: {type(exc).__name__}: {exc}")
    return report


def import_legacy_text(path: Path) -> ImportReport:
    """Import a plain-text legacy file as editable paragraphs without interpreting markup."""
    report = ImportReport(source_path=path, kind="legacy-text")
    if not path.is_file() or path.suffix.lower() != ".txt":
        report.ok = False
        report.warnings.append("Choose an existing .txt file.")
        return report
    if path.stat().st_size > MAX_LEGACY_TEXT_BYTES:
        report.ok = False
        report.warnings.append("Legacy text exceeds the 5 MB import limit.")
        return report
    try:
        source = path.read_text(encoding="utf-8-sig", errors="replace")
        for paragraph in re.split(r"\n\s*\n+", source):
            text = paragraph.strip()
            if text:
                report.blocks.append(new_block("paragraph", text=text))
        report.text_extracted = bool(report.blocks)
        report.total_units = 1
        if not report.blocks:
            report.manual_review_required = True
            report.warnings.append("The text file is empty.")
        if "\\ufffd" in source:
            report.manual_review_required = True
            report.warnings.append("Some characters required replacement during UTF-8 decoding; review the converted text.")
    except Exception as exc:
        report.ok = False
        report.warnings.append(f"Could not convert legacy text: {type(exc).__name__}: {exc}")
    return report




@dataclass
class ImportReport:
    source_path: Path
    kind: str
    ok: bool = True
    text_extracted: bool = False
    images_extracted: int = 0
    original_preserved: bool = True
    total_units: int = 0  # pages or slides
    empty_units: list[int] = field(default_factory=list)
    needs_ocr: bool = False
    manual_review_required: bool = False
    warnings: list[str] = field(default_factory=list)
    extracted_images: list[Path] = field(default_factory=list)
    blocks: list[dict[str, Any]] = field(default_factory=list)

    def summary_text(self) -> str:
        lines = [
            f"Source: {self.source_path.name} ({self.kind.upper()})",
            f"- Original document preserved: {'Yes' if self.original_preserved else 'No'}",
            f"- Text extracted: {'Yes' if self.text_extracted else 'No'}",
            f"- Images extracted: {self.images_extracted}",
        ]
        if self.total_units:
            lines.append(f"- Total pages/slides: {self.total_units}")
        if self.empty_units:
            lines.append(f"- Pages/slides with no extractable text: {', '.join(str(u) for u in self.empty_units)}")
        if self.needs_ocr:
            lines.append("- OCR notice: Document appears scanned or image-only; local OCR is unavailable or incomplete. Original file preserved.")
        if self.manual_review_required:
            lines.append("- Manual review required: Yes")
        for w in self.warnings:
            lines.append(f"- Warning: {w}")
        return "\n".join(lines)


def file_sha256(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as fh:
        for chunk in iter(lambda: fh.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def _safe_filename(name: str) -> str:
    clean = re.sub(r"[^A-Za-z0-9._-]+", "_", name).strip("._")
    return clean or "extracted"


def has_local_tesseract() -> bool:
    return shutil.which("tesseract") is not None


def import_pdf(path: Path, attach_only: bool = False) -> ImportReport:
    """Validate and extract text from a PDF file page by page using pypdf."""
    report = ImportReport(source_path=path, kind="pdf")
    if not path.is_file():
        report.ok = False
        report.warnings.append("PDF file does not exist.")
        return report
    size = path.stat().st_size
    if size == 0:
        report.ok = False
        report.warnings.append("PDF file is empty.")
        return report
    header = path.read_bytes()[:8]
    if not header.startswith(b"%PDF-"):
        report.ok = False
        report.warnings.append("File signature is not a valid PDF (%PDF-).")
        return report
    if size > MAX_D1_ASSET_BYTES:
        report.warnings.append(f"PDF size ({size / (1024*1024):.1f} MB) exceeds the 12 MB direct upload limit; use an external link or split the file.")

    # Always preserve original PDF as an attachment block
    report.blocks.append(new_block("pdf", src=str(path), title=path.stem, description=f"Original PDF ({size // 1024} KB)"))
    if attach_only:
        return report

    try:
        from pypdf import PdfReader
    except ImportError:
        report.warnings.append("pypdf is not installed; original PDF preserved as attachment without text extraction.")
        report.manual_review_required = True
        return report

    try:
        reader = PdfReader(str(path))
    except Exception as exc:
        report.warnings.append(f"Could not read PDF pages: {exc}. Original PDF preserved.")
        report.manual_review_required = True
        return report

    report.total_units = len(reader.pages)
    extracted_pages: list[tuple[int, str]] = []
    for idx, page in enumerate(reader.pages, start=1):
        try:
            text = (page.extract_text() or "").strip()
        except Exception:
            text = ""
        if text:
            extracted_pages.append((idx, text))
        else:
            report.empty_units.append(idx)

    if extracted_pages:
        report.text_extracted = True
        for page_num, text in extracted_pages:
            report.blocks.append(new_block("heading", level=3, text=f"{path.stem} — Page {page_num}"))
            report.blocks.append(new_block("paragraph", text=text))

    if report.empty_units:
        report.manual_review_required = True
        if len(report.empty_units) == report.total_units:
            report.needs_ocr = True
            if not has_local_tesseract():
                report.warnings.append("All PDF pages appear scanned (no extractable text) and local Tesseract OCR is not installed. Original PDF is preserved.")
            else:
                report.warnings.append("No embedded text found; scanned PDF requires OCR. Original PDF is preserved.")
        else:
            report.warnings.append(f"Some pages had no extractable text ({len(report.empty_units)} of {report.total_units}); manual review required.")

    return report


def import_pptx(path: Path, media_out_dir: Path | None = None, attach_only: bool = False) -> ImportReport:
    """Validate PPTX and extract slide-ordered text and embedded images."""
    report = ImportReport(source_path=path, kind="pptx")
    if not path.is_file():
        report.ok = False
        report.warnings.append("PPTX file does not exist.")
        return report
    if path.suffix.lower() != ".pptx":
        report.ok = False
        report.warnings.append("Only .pptx OpenXML presentations are supported.")
        return report
    if not zipfile.is_zipfile(path):
        report.ok = False
        report.warnings.append("File is not a valid .pptx archive.")
        return report

    try:\n        validate_openxml_archive(path)\n    except (OSError, zipfile.BadZipFile, ValueError) as exc:\n        report.ok = False\n        report.warnings.append(f\"Unsafe or invalid PPTX archive: {exc}\")\n        return report\n\n    size = path.stat().st_size\n    report.blocks.append(new_block(\"pptx\", src=str(path), title=path.stem, description=f"Original PowerPoint ({size // 1024} KB)"))
    if attach_only:
        return report

    try:
        with zipfile.ZipFile(path, "r") as zf:
            names = set(zf.namelist())
            if "[Content_Types].xml" not in names or not any(n.startswith("ppt/slides/slide") and n.endswith(".xml") for n in names):
                report.ok = False
                report.warnings.append("Archive is missing required PowerPoint slide XML entries.")
                return report

            slide_files = sorted(
                (n for n in names if re.match(r"^ppt/slides/slide(\d+)\.xml$", n)),
                key=lambda n: int(re.search(r"slide(\d+)\.xml$", n).group(1)),
            )
            report.total_units = len(slide_files)

            for idx, slide_name in enumerate(slide_files, start=1):
                try:
                    root = ET.fromstring(zf.read(slide_name))
                    texts = [el.text.strip() for el in root.iter() if el.tag.endswith("}t") and el.text and el.text.strip()]
                except Exception:
                    texts = []
                if not texts:
                    report.empty_units.append(idx)
                    continue
                report.text_extracted = True
                title = texts[0]
                body_lines = texts[1:]
                report.blocks.append(new_block("heading", level=3, text=f"Slide {idx}: {title}"))
                if body_lines:
                    report.blocks.append(new_block("list", ordered=False, items=body_lines))

            # Extract embedded images if output directory is provided
            if media_out_dir is not None:
                media_out_dir.mkdir(parents=True, exist_ok=True)
                img_exts = {".png", ".jpg", ".jpeg", ".webp", ".gif"}
                for entry in sorted(names):
                    if entry.startswith("ppt/media/") and Path(entry).suffix.lower() in img_exts:
                        dest = media_out_dir / f"{_safe_filename(path.stem)}_{Path(entry).name}"
                        dest.write_bytes(zf.read(entry))
                        report.extracted_images.append(dest)
                        report.images_extracted += 1
                        report.blocks.append(new_block("image", src=str(dest), caption=f"{path.stem} figure", alt=f"{path.stem} slide image"))
    except Exception as exc:
        report.ok = False
        report.warnings.append(f"Failed to parse PPTX: {exc}")
        return report

    if report.empty_units:
        report.manual_review_required = True
        report.warnings.append(f"Slides with no extractable text: {', '.join(str(s) for s in report.empty_units)}.")
    return report


def import_docx(path: Path, media_out_dir: Path | None = None, attach_only: bool = False) -> ImportReport:
    """Validate DOCX and extract headings, paragraphs, tables, and embedded images."""
    report = ImportReport(source_path=path, kind="docx")
    if not path.is_file():
        report.ok = False
        report.warnings.append("DOCX file does not exist.")
        return report
    if path.suffix.lower() != ".docx":
        report.ok = False
        report.warnings.append("Only .docx Word documents are supported (legacy .doc or macro .docm are rejected).")
        return report
    if not zipfile.is_zipfile(path):
        report.ok = False
        report.warnings.append("File is not a valid .docx archive.")
        return report

    try:\n        validate_openxml_archive(path)\n    except (OSError, zipfile.BadZipFile, ValueError) as exc:\n        report.ok = False\n        report.warnings.append(f\"Unsafe or invalid DOCX archive: {exc}\")\n        return report\n\n    size = path.stat().st_size\n    report.blocks.append(new_block(\"docx\", src=str(path), title=path.stem, description=f"Original Word document ({size // 1024} KB)"))
    if attach_only:
        return report

    ns_w = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"
    try:
        with zipfile.ZipFile(path, "r") as zf:
            names = set(zf.namelist())
            if "[Content_Types].xml" not in names or "word/document.xml" not in names:
                report.ok = False
                report.warnings.append("Archive is missing required word/document.xml.")
                return report

            root = ET.fromstring(zf.read("word/document.xml"))
            body = root.find(f"{ns_w}body")
            if body is not None:
                for child in body:
                    if child.tag == f"{ns_w}p":
                        p_style = child.find(f"{ns_w}pPr/{ns_w}pStyle")
                        style_val = p_style.attrib.get(f"{ns_w}val", "") if p_style is not None else ""
                        texts = [t.text for t in child.iter(f"{ns_w}t") if t.text]
                        para = "".join(texts).strip()
                        if not para:
                            continue
                        report.text_extracted = True
                        hm = re.match(r"Heading([1-6])", style_val, re.IGNORECASE)
                        if hm:
                            report.blocks.append(new_block("heading", level=int(hm.group(1)), text=para))
                        elif style_val.lower() == "title":
                            report.blocks.append(new_block("heading", level=2, text=para))
                        else:
                            report.blocks.append(new_block("paragraph", text=para))
                    elif child.tag == f"{ns_w}tbl":
                        rows_data: list[list[str]] = []
                        for tr in child.findall(f"{ns_w}tr"):
                            row_cells: list[str] = []
                            for tc in tr.findall(f"{ns_w}tc"):
                                cell_text = " ".join("".join(t.text or "" for t in p.iter(f"{ns_w}t")).strip() for p in tc.findall(f"{ns_w}p")).strip()
                                row_cells.append(cell_text)
                            if any(row_cells):
                                rows_data.append(row_cells)
                        if rows_data:
                            report.text_extracted = True
                            headers = rows_data[0]
                            body_rows = rows_data[1:] if len(rows_data) > 1 else []
                            report.blocks.append(new_block("table", headers=headers, rows=body_rows))

            if media_out_dir is not None:
                media_out_dir.mkdir(parents=True, exist_ok=True)
                img_exts = {".png", ".jpg", ".jpeg", ".webp", ".gif"}
                for entry in sorted(names):
                    if entry.startswith("word/media/") and Path(entry).suffix.lower() in img_exts:
                        dest = media_out_dir / f"{_safe_filename(path.stem)}_{Path(entry).name}"
                        dest.write_bytes(zf.read(entry))
                        report.extracted_images.append(dest)
                        report.images_extracted += 1
                        report.blocks.append(new_block("image", src=str(dest), caption=f"{path.stem} figure", alt=f"{path.stem} image"))
    except Exception as exc:
        report.ok = False
        report.warnings.append(f"Failed to parse DOCX: {exc}")
        return report

    if not report.text_extracted and report.images_extracted == 0:
        report.manual_review_required = True
        report.warnings.append("No extractable text or images were found in the Word document; original file preserved.")
    return report


def compress_image_preserving_gif(src: Path, dest: Path, max_width: int = 1600, quality: int = 85) -> dict[str, Any]:
    """Safely compress/resize raster images locally while preserving animated GIFs untouched."""
    from PIL import Image

    ext = src.suffix.lower()
    if ext == ".svg":
        shutil.copy2(src, dest)
        return {"preserved_original": True, "size": dest.stat().st_size, "animated": False}

    with Image.open(src) as img:
        is_animated = getattr(img, "is_animated", False) and getattr(img, "n_frames", 1) > 1
        if ext == ".gif" and is_animated:
            shutil.copy2(src, dest)
            return {"preserved_original": True, "size": dest.stat().st_size, "animated": True}

        w, h = img.size
        if w > max_width:
            ratio = max_width / float(w)
            img = img.resize((max_width, max(1, int(h * ratio))), Image.Resampling.LANCZOS)

        if ext in (".jpg", ".jpeg"):
            if img.mode not in ("RGB", "L"):
                img = img.convert("RGB")
            img.save(dest, format="JPEG", quality=quality, optimize=True)
        elif ext == ".webp":
            img.save(dest, format="WEBP", quality=quality, method=4)
        elif ext == ".png":
            img.save(dest, format="PNG", optimize=True)
        else:
            shutil.copy2(src, dest)

    return {"preserved_original": False, "size": dest.stat().st_size, "animated": False}


def rotate_image_file(src: Path, degrees: int = 90) -> bool:
    """Rotate a static image locally by 90/180/270 degrees (refuses animated GIFs)."""
    from PIL import Image

    with Image.open(src) as img:
        if getattr(img, "is_animated", False) and getattr(img, "n_frames", 1) > 1:
            return False
        rotated = img.rotate(-degrees, expand=True)
        rotated.save(src)
    return True
