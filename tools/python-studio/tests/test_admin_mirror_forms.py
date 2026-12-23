from __future__ import annotations

import sys
import types
import unittest
from unittest import mock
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
    tkinter_stub.messagebox.showerror = lambda *args, **kwargs: None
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
    SchoolMcqManagerWindow,
    validate_calendar_editor_payload,
    validate_site_content_editor_payload,
)


class McqNextItemWorkflowTests(unittest.TestCase):
    def _window_stub(self):
        return types.SimpleNamespace(
            _has_unsaved_mcq_edits=lambda: True,
            _save_current_private_record=mock.Mock(),
            _new_mcq=mock.Mock(),
        )

    def test_next_mcq_saves_unsaved_item_before_clearing(self):
        window = self._window_stub()
        with mock.patch("cloud.mirror_views.messagebox.askyesnocancel", return_value=True):
            SchoolMcqManagerWindow._next_mcq(window)
        window._save_current_private_record.assert_called_once_with()
        window._new_mcq.assert_called_once_with()

    def test_next_mcq_discard_choice_does_not_save(self):
        window = self._window_stub()
        with mock.patch("cloud.mirror_views.messagebox.askyesnocancel", return_value=False):
            SchoolMcqManagerWindow._next_mcq(window)
        window._save_current_private_record.assert_not_called()
        window._new_mcq.assert_called_once_with()

    def test_next_mcq_cancel_keeps_current_item_open(self):
        window = self._window_stub()
        with mock.patch("cloud.mirror_views.messagebox.askyesnocancel", return_value=None):
            SchoolMcqManagerWindow._next_mcq(window)
        window._save_current_private_record.assert_not_called()
        window._new_mcq.assert_not_called()

    def test_next_mcq_save_failure_keeps_current_item_open(self):
        window = self._window_stub()
        window._save_current_private_record.side_effect = RuntimeError("private draft unavailable")
        with mock.patch("cloud.mirror_views.messagebox.askyesnocancel", return_value=True), \
             mock.patch("cloud.mirror_views.messagebox.showerror", create=True) as show_error:
            SchoolMcqManagerWindow._next_mcq(window)
        window._save_current_private_record.assert_called_once_with()
        window._new_mcq.assert_not_called()
        show_error.assert_called_once()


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
