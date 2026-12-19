"""Source-aware record adapters & immutable snapshot management for NEB Notes Python Studio.

Every loaded website record keeps:
- `original_snapshot`: immutable deep copy of the exact fetched record.
- `working_record`: mutable structured copy preserving all type-specific fields.
- `save_route`: explicit target ('site-content', 'bachelor-resources', 'calendar-events', 'static-pr', or 'read-only').
"""
from __future__ import annotations

import copy
import json
from dataclasses import dataclass, field
from typing import Any


def _safe_json_load(raw: Any, fallback: Any) -> Any:
    if isinstance(raw, (dict, list)):
        return copy.deepcopy(raw)
    if isinstance(raw, str) and raw.strip():
        try:
            return json.loads(raw)
        except Exception:
            return copy.deepcopy(fallback)
    return copy.deepcopy(fallback)


def decode_d1_site_content_row(row: dict[str, Any]) -> dict[str, Any]:
    """Decode either camelCase API JSON or raw snake_case D1 `managed_site_content` row."""
    if "contentType" in row and "destinationType" in row:
        out = copy.deepcopy(row)
        out["metadata"] = _safe_json_load(out.get("metadata"), {})
        out["attachments"] = _safe_json_load(out.get("attachments"), [])
        out["blocks"] = _safe_json_load(out.get("blocks"), [])
        return out
    return {
        "id": str(row.get("id") or ""),
        "contentType": str(row.get("content_type") or "note"),
        "destinationType": str(row.get("destination_type") or "subject"),
        "destinationId": str(row.get("destination_id") or ""),
        "title": str(row.get("title") or ""),
        "summary": str(row.get("summary") or ""),
        "body": str(row.get("body") or ""),
        "status": str(row.get("status") or "draft"),
        "version": int(row.get("version") or 1),
        "subtype": str(row.get("subtype") or ""),
        "metadata": _safe_json_load(row.get("metadata_json"), {}),
        "attachments": _safe_json_load(row.get("attachments_json"), []),
        "blocks": _safe_json_load(row.get("blocks_json"), []),
        "createdAt": str(row.get("created_at") or ""),
        "updatedAt": str(row.get("updated_at") or ""),
        "publishedAt": row.get("published_at"),
    }


def decode_d1_bachelor_row(row: dict[str, Any]) -> dict[str, Any]:
    """Decode either camelCase API JSON or raw snake_case D1 `managed_bachelor_content` row."""
    if "courseId" in row and "resourceType" in row:
        out = copy.deepcopy(row)
        out["questions"] = _safe_json_load(out.get("questions"), [])
        out["attachments"] = _safe_json_load(out.get("attachments"), [])
        out["blocks"] = _safe_json_load(out.get("blocks"), [])
        return out
    return {
        "id": str(row.get("id") or ""),
        "programmeId": str(row.get("programme_id") or "csit"),
        "curriculumProfileId": str(row.get("curriculum_profile_id") or "csit-2079-grading"),
        "semesterNumber": int(row.get("semester_number") or 1),
        "courseId": str(row.get("course_id") or ""),
        "unitId": row.get("unit_id"),
        "unitNumber": row.get("unit_number"),
        "resourceType": str(row.get("resource_type") or "notes"),
        "title": str(row.get("title") or ""),
        "summary": str(row.get("summary") or ""),
        "content": str(row.get("content") or ""),
        "questions": _safe_json_load(row.get("questions_json"), []),
        "attachments": _safe_json_load(row.get("attachments_json"), []),
        "blocks": _safe_json_load(row.get("blocks_json"), []),
        "status": str(row.get("status") or "draft"),
        "version": int(row.get("version") or 1),
        "updatedAt": str(row.get("updated_at") or ""),
        "source": str(row.get("source") or "cloudflare-d1"),
    }


def decode_d1_calendar_row(row: dict[str, Any]) -> dict[str, Any]:
    """Decode either camelCase API JSON or raw snake_case D1 `managed_calendar_events` row."""
    if "dateIso" in row and "verificationStatus" in row:
        return copy.deepcopy(row)
    return {
        "id": str(row.get("id") or ""),
        "title": str(row.get("title") or ""),
        "nepaliTitle": str(row.get("nepali_title") or ""),
        "description": str(row.get("description") or ""),
        "category": str(row.get("category") or "Board Examinations"),
        "dateIso": str(row.get("date_iso") or ""),
        "endDateIso": row.get("end_date_iso"),
        "dateBS": str(row.get("date_bs") or ""),
        "applicableGrade": str(row.get("applicable_grade") or "All"),
        "scope": str(row.get("scope") or "Nationwide"),
        "officialSource": str(row.get("official_source") or ""),
        "sourceUrl": str(row.get("source_url") or ""),
        "lastVerifiedDate": str(row.get("last_verified_date") or ""),
        "verificationStatus": str(row.get("verification_status") or "official"),
        "status": str(row.get("status") or "draft"),
        "version": int(row.get("version") or 1),
        "updatedAt": str(row.get("updated_at") or ""),
    }


@dataclass
class SourceRecordAdapter:
    """Holds an immutable source snapshot + editable working record and computes exact save payloads."""

    record_id: str
    content_type: str
    source: str
    source_path: str
    save_route: str
    original_snapshot: dict[str, Any]
    working_record: dict[str, Any] = field(default_factory=dict)

    @classmethod
    def from_fetched(cls, item: dict[str, Any], raw_record: dict[str, Any]) -> "SourceRecordAdapter":
        source = str(item.get("source") or raw_record.get("source") or "static")
        ctype = str(item.get("contentType") or raw_record.get("contentType") or "")
        rid = str(item.get("id") or raw_record.get("id") or "")
        spath = str(item.get("sourcePath") or raw_record.get("sourcePath") or "")

        # The origin is authoritative. A static or Firestore record must never be
        # routed into a D1 endpoint merely because its schema resembles a CSIT item.
        if source == "cloudflare-d1":
            if ctype.startswith("csit:") or "courseId" in raw_record:
                decoded = decode_d1_bachelor_row(raw_record)
                save_route = "bachelor-resources"
            elif ctype == "calendar" or "dateIso" in raw_record or "date_iso" in raw_record:
                decoded = decode_d1_calendar_row(raw_record)
                save_route = "calendar-events"
            else:
                decoded = decode_d1_site_content_row(raw_record)
                save_route = "site-content"
        elif source in {"static", "server-static"}:
            decoded = copy.deepcopy(raw_record)
            save_route = "static-pr"
        elif source == "legacy-firestore":
            decoded = copy.deepcopy(raw_record)
            save_route = "read-only"
        else:
            decoded = copy.deepcopy(raw_record)
            save_route = "read-only"

        return cls(
            record_id=rid,
            content_type=ctype,
            source=source,
            source_path=spath,
            save_route=save_route,
            original_snapshot=copy.deepcopy(decoded),
            working_record=copy.deepcopy(decoded),
        )

    def display_text(self) -> str:
        """Render a human-readable view of the record for the editor without mutating structured fields."""
        w = self.working_record
        if self.save_route == "site-content":
            return str(w.get("body") or "")
        if self.save_route == "bachelor-resources":
            return str(w.get("content") or "")
        if self.save_route == "calendar-events":
            return str(w.get("description") or "")
        if "content" in w:
            return str(w.get("content") or "")
        if "lessonText" in w and w.get("lessonText"):
            return str(w["lessonText"])
        if isinstance(w.get("sections"), list) and w["sections"]:
            return "\n\n".join(f"## {s.get('heading', '')}\n{s.get('content', '')}" for s in w["sections"])
        if "fullVerifiedAnswer" in w:
            return str(w.get("fullVerifiedAnswer") or "")
        if "finalAnswer" in w:
            steps = w.get("intermediateSteps") or []
            return ("\n".join(str(s) for s in steps) + "\n\nFinal Answer: " + str(w.get("finalAnswer") or "")).strip()
        if "details" in w:
            return str(w.get("details") or "")
        if "gradingSystemSummary" in w:
            return str(w.get("gradingSystemSummary") or "")
        if "front" in w and "back" in w:
            return f"Front: {w['front']}\n\nBack: {w['back']}"
        return json.dumps(w, ensure_ascii=False, indent=2)

    def build_site_content_payload(
        self,
        *,
        title: str,
        summary: str,
        body: str,
        status: str | None = None,
        blocks: list[dict] | None = None,
        attachments: list[dict] | None = None,
        metadata_updates: dict[str, Any] | None = None,
    ) -> dict[str, Any]:
        """Build a lossless `/api/admin/site-content` POST payload from the original D1 record."""
        if self.save_route != "site-content":
            raise ValueError(f"Record '{self.record_id}' belongs to '{self.save_route}', not 'site-content'.")
        orig = self.original_snapshot
        merged_meta = copy.deepcopy(orig.get("metadata") or {})
        if metadata_updates:
            merged_meta.update(metadata_updates)
        return {
            "id": orig["id"],
            "version": int(orig.get("version") or 1),
            "contentType": orig["contentType"],
            "destinationType": orig["destinationType"],
            "destinationId": orig["destinationId"],
            "title": title.strip(),
            "summary": summary.strip(),
            "body": body.strip(),
            "subtype": orig.get("subtype") or "",
            "metadata": merged_meta,
            "attachments": attachments if attachments is not None else copy.deepcopy(orig.get("attachments") or []),
            "blocks": blocks if blocks is not None else copy.deepcopy(orig.get("blocks") or []),
            "status": status or orig.get("status") or "draft",
        }

    def build_bachelor_payload(
        self,
        *,
        title: str | None = None,
        summary: str | None = None,
        content: str | None = None,
        status: str | None = None,
        questions: list[dict] | None = None,
        attachments: list[dict] | None = None,
        blocks: list[dict] | None = None,
    ) -> dict[str, Any]:
        """Build a lossless `/api/admin/bachelor-resources` POST payload retaining questions, attachments, and blocks."""
        if self.save_route != "bachelor-resources" or self.source != "cloudflare-d1":
            raise ValueError(f"Record '{self.record_id}' is not a Cloudflare D1 CSIT resource; refusing a D1 write.")
        orig = self.original_snapshot
        payload: dict[str, Any] = {
            "id": orig["id"],
            "programmeId": orig.get("programmeId", "csit"),
            "curriculumProfileId": orig.get("curriculumProfileId", "csit-2079-grading"),
            "semesterNumber": int(orig.get("semesterNumber") or 1),
            "courseId": orig["courseId"],
            "resourceType": orig["resourceType"],
            "title": (title if title is not None else str(orig.get("title") or "")).strip(),
            "content": (content if content is not None else str(orig.get("content") or "")).strip(),
            "questions": questions if questions is not None else copy.deepcopy(orig.get("questions") or []),
            "attachments": attachments if attachments is not None else copy.deepcopy(orig.get("attachments") or []),
            "blocks": blocks if blocks is not None else copy.deepcopy(orig.get("blocks") or []),
            "status": status or orig.get("status") or "draft",
        }
        if orig.get("unitNumber") is not None:
            payload["unitNumber"] = int(orig["unitNumber"])
        if orig.get("unitId"):
            payload["unitId"] = orig["unitId"]
        final_summary = summary if summary is not None else orig.get("summary")
        if final_summary and str(final_summary).strip():
            payload["summary"] = str(final_summary).strip()
        if self.source == "cloudflare-d1":
            payload["version"] = int(orig.get("version") or 1)
        return payload

    def build_calendar_payload(self, updates: dict[str, Any]) -> dict[str, Any]:
        """Build a lossless `/api/admin/calendar-events` POST payload retaining all 16 calendar fields."""
        orig = self.original_snapshot
        merged = copy.deepcopy(orig)
        merged.update({k: v for k, v in updates.items() if v is not None})
        payload: dict[str, Any] = {
            "id": merged.get("id") or None,
            "title": str(merged.get("title") or "").strip(),
            "nepaliTitle": str(merged.get("nepaliTitle") or "").strip(),
            "description": str(merged.get("description") or "").strip(),
            "category": str(merged.get("category") or "Board Examinations"),
            "dateIso": str(merged.get("dateIso") or "").strip(),
            "endDateIso": merged.get("endDateIso") or None,
            "dateBS": str(merged.get("dateBS") or "").strip(),
            "applicableGrade": str(merged.get("applicableGrade") or "All"),
            "scope": str(merged.get("scope") or "Nationwide"),
            "officialSource": str(merged.get("officialSource") or "").strip(),
            "sourceUrl": str(merged.get("sourceUrl") or "").strip(),
            "lastVerifiedDate": str(merged.get("lastVerifiedDate") or "").strip(),
            "verificationStatus": str(merged.get("verificationStatus") or "official"),
            "status": str(merged.get("status") or "draft"),
        }
        if payload["id"]:
            payload["version"] = int(orig.get("version") or 1)
        return payload

    def build_static_record_update(self, *, title: str | None = None, summary: str | None = None, body: str | None = None) -> dict[str, Any]:
        """Update a static school record while preserving every unrelated original property."""
        updated = copy.deepcopy(self.original_snapshot)
        if title is not None and "title" in updated:
            updated["title"] = title.strip()
        if summary is not None and "summary" in updated:
            updated["summary"] = summary.strip()
        if body is not None:
            body_text = body.strip()
            if "lessonText" in updated:
                updated["lessonText"] = body_text
            elif "content" in updated:
                updated["content"] = body_text
            elif "fullVerifiedAnswer" in updated:
                updated["fullVerifiedAnswer"] = body_text
            elif "details" in updated:
                updated["details"] = body_text
            elif "gradingSystemSummary" in updated:
                updated["gradingSystemSummary"] = body_text
            elif body_text != self.display_text().strip():
                raise ValueError(
                    f"Record '{self.record_id}' uses structured fields that are not editable in the general text editor. "
                    "No structured data was changed. Use the dedicated MCQ/CSIT editor or leave the body unchanged."
                )
        return updated
