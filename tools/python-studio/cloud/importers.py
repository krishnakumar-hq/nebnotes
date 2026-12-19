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
import zipfile
from dataclasses import dataclass, field
from pathlib import Path
from typing import Any
from xml.etree import ElementTree as ET

from .block_model import new_block

MAX_D1_ASSET_BYTES = 12 * 1024 * 1024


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

    size = path.stat().st_size
    report.blocks.append(new_block("pptx", src=str(path), title=path.stem, description=f"Original PowerPoint ({size // 1024} KB)"))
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

    size = path.stat().st_size
    report.blocks.append(new_block("docx", src=str(path), title=path.stem, description=f"Original Word document ({size // 1024} KB)"))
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
