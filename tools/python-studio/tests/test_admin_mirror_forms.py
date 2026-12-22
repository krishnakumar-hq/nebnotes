from __future__ import annotations

import sys
import types
import unittest
from pathlib import Path

# Some headless CI images omit Tk. These form-validation tests never create a
# window, so provide import-only base classes when the Tk bindings are absent.
try:
    import tkinter  # noqa: F401
except ModuleNotFoundError:
    tkinter_stub = types.ModuleType("tkinter")

    class _TkBase:
        pass

    tkinter_stub.Tk = _TkBase
    tkinter_stub.Toplevel = _TkBase
    tkinter_stub.Misc = _TkBase
    tkinter_stub.StringVar = _TkBase
    tkinter_stub.Text = _TkBase
    for module_name in ("filedialog", "messagebox", "simpledialog", "ttk"):
        module = types.ModuleType(f"tkinter.{module_name}")
        setattr(tkinter_stub, module_name, module)
        sys.modules[f"tkinter.{module_name}"] = module
    tkinter_stub.filedialog.askopenfilename = lambda *args, **kwargs: ""
    tkinter_stub.simpledialog.askstring = lambda *args, **kwargs: None
    tkinter_stub.messagebox.askyesnocancel = lambda *args, **kwargs: False
    tkinter_stub.messagebox.askyesno = lambda *args, **kwargs: False
    for widget_name in (
        "Frame", "Label", "Button", "Notebook", "Panedwindow", "Treeview",
        "Scrollbar", "LabelFrame", "Entry", "Combobox", "Checkbutton",
    ):
        setattr(tkinter_stub.ttk, widget_name, _TkBase)
    sys.modules["tkinter"] = tkinter_stub

STUDIO_DIR = Path(__file__).resolve().parents[1]
if str(STUDIO_DIR) not in sys.path:
    sys.path.insert(0, str(STUDIO_DIR))

from cloud.mirror_views import (
    validate_calendar_editor_payload,
    validate_site_content_editor_payload,
)


class CalendarEditorValidationTests(unittest.TestCase):
    def valid_event(self):
        return {
            "title": "NEB examination routine",
            "nepaliTitle": "परीक्षा तालिका",
            "description": "Official examination schedule.",
            "category": "Board Examinations",
            "dateIso": "2026-12-22",
            "endDateIso": None,
            "dateBS": "२०८३ पौष ७",
            "applicableGrade": "Grade 12",
            "scope": "Nationwide",
            "officialSource": "",
            "sourceUrl": "https://neb.gov.np",
            "lastVerifiedDate": "",
            "verificationStatus": "unverified",
            "status": "draft",
        }

    def test_calendar_form_supplies_required_official_source_default(self):
        payload = validate_calendar_editor_payload(self.valid_event())
        self.assertEqual(payload["officialSource"], "NEB Notes Nepal")
        self.assertEqual(payload["status"], "draft")

    def test_calendar_form_rejects_missing_or_invalid_start_date(self):
        payload = self.valid_event()
        payload["dateIso"] = "December 22, 2026"
        with self.assertRaisesRegex(ValueError, "YYYY-MM-DD"):
            validate_calendar_editor_payload(payload)

    def test_calendar_form_rejects_end_date_before_start_date(self):
        payload = self.valid_event()
        payload["endDateIso"] = "2026-12-20"
        with self.assertRaisesRegex(ValueError, "before its start date"):
            validate_calendar_editor_payload(payload)

    def test_calendar_form_rejects_non_https_source_urls(self):
        payload = self.valid_event()
        payload["sourceUrl"] = "http://example.com"
        with self.assertRaisesRegex(ValueError, "HTTPS"):
            validate_calendar_editor_payload(payload)


class NoticeResultEditorValidationTests(unittest.TestCase):
    def valid_notice(self):
        return {
            "contentType": "notice",
            "destinationType": "notices",
            "destinationId": "notice-board",
            "title": "Exam notice",
            "summary": "Routine update",
            "body": "Full notice body for students.",
            "metadata": {
                "priority": "normal",
                "audience": "students",
                "publishAt": "2026-12-22T09:00:00+05:45",
                "expiresAt": "2026-12-23T09:00:00+05:45",
            },
            "attachments": [],
            "blocks": [],
            "status": "draft",
        }

    def test_notice_body_and_schedule_are_accepted(self):
        payload = validate_site_content_editor_payload(self.valid_notice())
        self.assertEqual(payload["body"], "Full notice body for students.")

    def test_notice_requires_title_and_body(self):
        payload = self.valid_notice()
        payload["body"] = "  "
        with self.assertRaisesRegex(ValueError, "full Notice / Result body"):
            validate_site_content_editor_payload(payload)

    def test_notice_expiry_must_be_after_publish_time(self):
        payload = self.valid_notice()
        payload["metadata"]["expiresAt"] = "2026-12-22T08:00:00+05:45"
        with self.assertRaisesRegex(ValueError, "later than"):
            validate_site_content_editor_payload(payload)

    def test_result_uses_the_results_destination(self):
        payload = self.valid_notice()
        payload.update({
            "contentType": "result",
            "destinationType": "results",
            "destinationId": "results-board",
        })
        self.assertEqual(
            validate_site_content_editor_payload(payload)["destinationId"],
            "results-board",
        )


if __name__ == "__main__":
    unittest.main()
