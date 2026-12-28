from __future__ import annotations

import importlib.util
import json
import subprocess
import sys
import tempfile
import types
import unittest
from pathlib import Path
from unittest import mock

STUDIO_DIR = Path(__file__).resolve().parents[1]
if str(STUDIO_DIR) not in sys.path:
    sys.path.insert(0, str(STUDIO_DIR))

# The model/validation tests do not create a GUI. Some Linux CI images ship
# Python without the optional Tk bindings, so provide import-only stubs there.
try:
    import tkinter  # noqa: F401
except ModuleNotFoundError:
    tkinter_stub = types.ModuleType("tkinter")

    class _TkBase:
        pass

    tkinter_stub.Tk = _TkBase
    tkinter_stub.Toplevel = _TkBase
    tkinter_stub.Misc = _TkBase
    tkinter_stub.Text = _TkBase
    tkinter_stub.Listbox = _TkBase
    tkinter_stub.StringVar = _TkBase
    tkinter_stub.BooleanVar = _TkBase
    tkinter_stub.Event = _TkBase
    for _name in ("filedialog", "messagebox", "simpledialog", "ttk"):
        _module = types.ModuleType(f"tkinter.{_name}")
        setattr(tkinter_stub, _name, _module)
        sys.modules[f"tkinter.{_name}"] = _module
    for _ttk_cls in ("Frame", "LabelFrame", "Notebook", "Button", "Label", "Entry", "Combobox", "Treeview", "Scrollbar", "Panedwindow", "Separator", "Checkbutton", "Radiobutton"):
        setattr(tkinter_stub.ttk, _ttk_cls, _TkBase)
    # Methods patched by the non-visual media and draft tests must exist.
    tkinter_stub.filedialog.askopenfilename = lambda *args, **kwargs: ""
    tkinter_stub.simpledialog.askstring = lambda *args, **kwargs: None
    tkinter_stub.messagebox.askyesnocancel = lambda *args, **kwargs: False
    sys.modules["tkinter"] = tkinter_stub

SCRIPT = STUDIO_DIR / "nebnotes_studio.py"
spec = importlib.util.spec_from_file_location("nebnotes_studio", SCRIPT)
studio = importlib.util.module_from_spec(spec)
assert spec and spec.loader
spec.loader.exec_module(studio)


def base_draft(kind: str, **overrides):
    data = {
        "schemaVersion": 1,
        "id": "draft-test0001",
        "contentType": kind,
        "contentLabel": "Test",
        "title": "Test resource",
        "summary": "Test summary",
        "question": "Explain the principle.",
        "body": "A detailed answer.\n\n$$x = y$$",
        "fields": {},
        "context": {"programme": "school", "grade": "12", "subjectId": "g12-sci-physics", "chapterId": "g12-phy-c01"},
    }
    data.update(overrides)
    return data


COURSES = [{
    "id": "csit-2079-csc116",
    "programmeId": "csit",
    "curriculumProfileId": "csit-2079-grading",
    "semesterNumber": 1,
    "courseCode": "CSC116",
    "title": "Digital Logic",
    "units": [
        {"id": "csc116-unit-1", "unitNumber": 1, "title": "Number Systems"},
        {"id": "csc116-unit-2", "unitNumber": 2, "title": "Boolean Algebra"},
    ],
}]


class ContentModelTests(unittest.TestCase):
    def test_basic_level_subject_filter_ignores_previous_higher_secondary_stream(self):
        subjects = [
            {"id": "g6-sci", "grade": "6", "category": "compulsory", "name": "Science"},
            {"id": "g6-math", "grade": "6", "category": "compulsory", "name": "Mathematics"},
            {"id": "g7-sci", "grade": "7", "category": "compulsory", "name": "Science"},
            {"id": "g7-math", "grade": "7", "category": "compulsory", "name": "Mathematics"},
            {"id": "g12-physics", "grade": "12", "stream": "science", "name": "Physics"},
            {"id": "g12-accountancy", "grade": "12", "stream": "management", "name": "Accountancy"},
        ]
        grade6 = studio.filter_school_subjects_by_grade(subjects, "6", "science")
        grade7 = studio.filter_school_subjects_by_grade(subjects, "7", "management")
        grade12 = studio.filter_school_subjects_by_grade(subjects, "12", "science")
        self.assertEqual({row["id"] for row in grade6}, {"g6-sci", "g6-math"})
        self.assertEqual({row["id"] for row in grade7}, {"g7-sci", "g7-math"})
        self.assertEqual({row["id"] for row in grade12}, {"g12-physics"})

    def test_mcq_next_question_uses_highest_existing_number_and_handles_bad_legacy_data(self):
        rows = [
            {"_rawRecord": {"sourceQuestionNumber": 1}},
            {"_rawRecord": {"questionNumber": "5"}},
            {"sourceQuestionNumber": 9},
            {"questionNumber": "not-a-number"},
            {"sourceQuestionNumber": 0},
            {"id": "legacy-without-number"},
        ]
        self.assertEqual(studio.SchoolMcqManagerWindow._next_question_number(rows), 10)
        self.assertEqual(studio.SchoolMcqManagerWindow._next_question_number([]), 1)

    def test_bulk_qa_from_chapter_notes_defaults_to_separate_short_answer_records(self):
        self.assertEqual(
            studio.resolve_school_bulk_qa_target("Chapter notes"),
            ("Short answer question", "school-question"),
        )
        self.assertEqual(
            studio.resolve_school_bulk_qa_target("Numerical question"),
            ("Numerical question", "school-numerical"),
        )
        with self.assertRaisesRegex(ValueError, "separate MCQ bank"):
            studio.resolve_school_bulk_qa_target(studio.MCQ_CONTENT_LABEL)

    def test_note_maps_to_chapter_note_without_question_or_answer_fields(self):
        kind, row = studio.validate_draft(base_draft("school-notes", question="", body="# Introduction\nConcepts.\n\n## Formula\n$$E=mc^2$$"))
        self.assertEqual(kind, "notes")
        self.assertEqual(row["status"], "published")
        self.assertGreaterEqual(len(row["sections"]), 2)
        self.assertTrue(row["sections"][1]["content"])
        self.assertFalse(row["isPrescribedText"])

    def test_invalid_latex_is_rejected_before_school_content_is_published(self):
        broken = base_draft(
            "school-notes",
            question="",
            body="Amplitude ratio:\n\n" + "$$" + "\\" + "\n" + r"\frac=10^" + "\\" + "\n$$",
        )
        with self.assertRaisesRegex(ValueError, "invalid Markdown/LaTeX"):
            studio.validate_draft(broken)

    def test_valid_inline_latex_in_headings_is_allowed(self):
        draft = base_draft(
            "school-notes",
            question="",
            body="#### **1. Richter Magnitude ($M_L$)**\n\nThe value is $M_w$.",
        )
        kind, row = studio.validate_draft(draft)
        self.assertEqual(kind, "notes")
        self.assertIn("$M_L$", row["lessonText"])

    def test_markdown_outline_keeps_answer_labels_in_content_and_nests_numbered_headings(self):
        source = (
            "## **25.1 Earthquake**\n\n"
            "#### **Important Magnitude Scales**\n\n"
            "**1. Richter Magnitude ($M_L$)**\n\n"
            "**Answer:**\n\n"
            "The local magnitude scale uses recorded seismic waves."
        )
        sections = studio.markdown_sections(source)
        earthquake = sections[0]
        important = earthquake["subsections"][0]
        richter = important["subsections"][0]
        self.assertEqual(important["title"], "Important Magnitude Scales")
        self.assertEqual(richter["title"], "1. Richter Magnitude ($M_L$)")
        self.assertIn("**Answer:**", richter["content"])
        self.assertNotIn("Answer:", [node.get("title") or node.get("heading") for node in important.get("subsections", [])])

    def test_literal_zero_is_valid_note_content_and_numeric_answer(self):
        kind, row = studio.validate_draft(base_draft("school-notes", question="", body="0"))
        self.assertEqual(kind, "notes")
        self.assertEqual(row["lessonText"], "0")
        draft = base_draft("school-numerical", question="Find the value.", body="0",
                           fields={"type":"numerical", "difficulty":"medium", "finalAnswer":"0", "givenData":[], "intermediateSteps":[], "sourceReferences":[]})
        kind, row = studio.validate_draft(draft)
        self.assertEqual(kind, "questions")
        self.assertEqual(row["finalAnswer"], "0")

    def test_short_answer_contract(self):
        kind, row = studio.validate_draft(base_draft("school-question", fields={"type": "sa", "difficulty": "medium", "marks": 5, "intermediateSteps": ["Step one"], "finalAnswer": "Answer", "sourceReferences": []}))
        self.assertEqual(kind, "questions")
        self.assertEqual(row["type"], "sa")
        self.assertEqual(row["intermediateSteps"], ["Step one"])

    def test_numerical_contract(self):
        kind, row = studio.validate_draft(base_draft("school-numerical", question="Calculate velocity.", fields={"type": "numerical", "difficulty": "hard", "marks": 5, "givenData": ["u=0"], "intermediateSteps": ["v=u+at"], "finalAnswer": "10 m/s", "sourceReferences": []}))
        self.assertEqual(kind, "questions")
        self.assertEqual(row["type"], "numerical")
        self.assertEqual(row["givenData"], ["u=0"])

    def test_question_preserves_exercise_and_topic_hierarchy_metadata(self):
        draft = base_draft("school-question", context={"programme":"school", "grade":"10", "subjectId":"g10-optmath", "chapterId":"g10-optmath-c01", "chapterTitle":"Algebra", "topicTitle":"Functions", "subtopicTitle":"Inverse Functions and Mapping"}, question="Question 3(a). Find the inverse.", fields={"type":"derivation", "difficulty":"medium", "exerciseNumber":"1.1", "exerciseId":"ex1_1", "questionNumber":"3", "subQuestionNumber":"(a)", "sectionName":"Exercise 1.1", "intermediateSteps":["Step 1"], "finalAnswer":"Answer", "sourceReferences":[]})
        kind, row = studio.validate_draft(draft)
        self.assertEqual(kind, "questions")
        self.assertEqual(row["exerciseNumber"], "1.1")
        self.assertEqual(row["questionNumber"], "3")
        self.assertEqual(row["subQuestionNumber"], "(a)")
        self.assertEqual(row["topicTitle"], "Functions")
        self.assertEqual(row["subtopicTitle"], "Inverse Functions and Mapping")

    def test_important_question_contract(self):
        fields = {"category": "high_priority", "frequencyLabel": "Editorial priority", "importanceRating": 4, "defensibleBasis": "Core learning outcome", "marks": 5, "solutionSummary": "Key points", "keyPointsNeededForFullMarks": ["Definition"], "sourceReferences": []}
        kind, row = studio.validate_draft(base_draft("school-important", fields=fields))
        self.assertEqual(kind, "important")
        self.assertEqual(row["importanceRating"], 4)

    def test_assignment_contract(self):
        fields = {"assignmentNumber": 1, "totalMarks": 5, "suggestedDurationMinutes": 30, "subQuestions": [{"number": "1.a", "marks": 5, "question": "Find x.", "fullSolution": "x=2"}], "sourceReferences": []}
        kind, row = studio.validate_draft(base_draft("school-assignment", body="", question="", fields=fields))
        self.assertEqual(kind, "assignments")
        self.assertEqual(row["subQuestions"][0]["number"], "1.a")

    def test_model_paper_requires_real_questions(self):
        fields = {"examinationType": "practice_model_set", "academicYear": "2083", "fullMarks": 75, "passMarks": 27, "timeAllowedHours": 3, "sections": [{"sectionName": "Section A", "instructions": "Answer all", "totalMarks": 75, "questions": [{"qNumber": 1, "marks": 5, "question": "Define force."}]}]}
        kind, row = studio.validate_draft(base_draft("school-model-paper", body="", question="", fields=fields))
        self.assertEqual(kind, "model-papers")
        self.assertEqual(row["sections"][0]["questions"][0]["qNumber"], 1)
        fields["sections"][0]["questions"] = []
        with self.assertRaisesRegex(ValueError, "zero questions"):
            studio.validate_draft(base_draft("school-model-paper", fields=fields))

    def test_bachelor_resource_unit_one_and_unit_two_keep_correct_unit_ids(self):
        for unit_number, unit_id in ((1, "csc116-unit-1"), (2, "csc116-unit-2")):
            draft = base_draft("bachelor-resource", context={"programme": "csit", "courseId": "csit-2079-csc116", "courseCode": "CSC116", "semesterNumber": 1, "unitId": unit_id, "unitNumber": unit_number}, fields={"resourceType": "notes", "author": "NEB Notes Nepal", "questions": [], "attachments": []})
            kind, row = studio.validate_draft(draft, COURSES)
            self.assertEqual(kind, "bachelor")
            self.assertEqual(row["unitNumber"], unit_number)
            self.assertEqual(row["unitId"], unit_id)

    def test_bachelor_attachment_only_resource_does_not_need_an_answer_box(self):
        draft = base_draft("bachelor-resource", body="", question="", context={"programme":"csit", "courseId":"csit-2079-csc116", "courseCode":"CSC116", "semesterNumber":1, "unitId":"csc116-unit-1", "unitNumber":1}, fields={"resourceType":"resources", "questions":[], "attachments":[{"label":"Reference PDF", "url":"/documents/editor-content/reference.pdf"}]})
        kind, row = studio.validate_draft(draft, COURSES)
        self.assertEqual(kind, "bachelor")
        self.assertEqual(row["attachments"][0]["label"], "Reference PDF")

    def test_bachelor_mcqs_are_extracted_to_server_registry_not_client_resource(self):
        draft = base_draft(
            "bachelor-resource",
            context={"programme": "csit", "courseId": "csit-2079-csc116", "courseCode": "CSC116",
                     "semesterNumber": 1, "unitId": "csc116-unit-1", "unitNumber": 1},
            fields={"resourceType": "mcqs", "questions": [{
                "question": "Which symbol starts a single-line comment in C?",
                "options": ["//", "/*", "#", "<!--"],
                "correctIndex": 0,
                "answer": "The // sequence starts a single-line comment in C.",
            }]},
        )
        kind, row = studio.validate_draft(draft, COURSES)
        self.assertEqual(kind, "bachelor")
        self.assertEqual(row["questions"], [])
        self.assertEqual(len(row["_publishedMcqs"]), 1)
        self.assertEqual(row["_publishedMcqs"][0]["courseId"], "csit-2079-csc116")
        self.assertEqual(row["_publishedMcqs"][0]["unitId"], "csc116-unit-1")
        self.assertEqual(row["_publishedMcqs"][0]["correctOptionKey"], "A")

    def test_bachelor_mcq_only_resource_is_publishable_without_long_answer_body(self):
        question = {
            "question": "Which operator dereferences a pointer in C?",
            "options": ["*", "&", "->", "%"],
            "correctIndex": 0,
            "answer": "The unary * operator dereferences the value stored at the pointer address.",
            "marks": 1,
        }
        draft = base_draft(
            "bachelor-resource",
            title="CSC115 Unit 6 MCQ Practice",
            body="",
            question="",
            context={
                "programme": "csit",
                "courseId": "csit-2079-csc116",
                "courseCode": "CSC116",
                "semesterNumber": 1,
                "unitId": "csc116-unit-1",
                "unitNumber": 1,
            },
            fields={
                "resourceType": "mcqs",
                "questions": [question],
                "attachments": [],
                "author": "NEB Notes Nepal",
            },
        )
        kind, row = studio.validate_draft(draft, COURSES)
        self.assertEqual(kind, "bachelor")
        self.assertEqual(row["questions"], [])
        self.assertEqual(len(row["_publishedMcqs"]), 1)
        self.assertEqual(row["_publishedMcqs"][0]["courseId"], "csit-2079-csc116")
        self.assertEqual(row["_publishedMcqs"][0]["unitId"], "csc116-unit-1")

    def test_school_mcq_public_action_sets_published_status_automatically(self):
        class FakeVar:
            def __init__(self, value):
                self.value = value
            def get(self):
                return self.value
            def set(self, value):
                self.value = value

        window = types.SimpleNamespace(
            status_var=FakeVar("draft"),
            _prepare_static_pr=mock.Mock(),
        )
        studio.SchoolMcqManagerWindow._publish_public_mcq(window)
        self.assertEqual(window.status_var.get(), "published")
        window._prepare_static_pr.assert_called_once_with()

    def test_school_curriculum_location_is_checked_against_latest_catalogue(self):
        catalog = {
            "subjects": [{"id": "g12-sci-physics", "grade": "12"}],
            "chapters": [{"id": "g12-phy-c01", "subjectId": "g12-sci-physics"}],
        }
        studio.validate_draft(base_draft("school-notes"), school_catalog=catalog)
        with self.assertRaisesRegex(ValueError, "latest generated school curriculum"):
            studio.validate_draft(base_draft("school-notes", context={"programme": "school", "grade": "11", "subjectId": "g12-sci-physics", "chapterId": "g12-phy-c01"}), school_catalog=catalog)

    def test_notice_model_contract(self):
        fields = {"slug": "test-notice", "category": "NEB Notices", "publishedAtBS": "२०८३ मंसिर २७", "publishedAtAD": "December 12, 2026", "publishedAtISO": "2026-12-12T00:00:00+05:45", "source": "National Examinations Board", "pinned": False}
        kind, row = studio.validate_draft(base_draft("notice", fields=fields))
        self.assertEqual(kind, "notice")
        self.assertEqual(row["slug"], "test-notice")

    def test_notice_without_source_or_source_url_is_publishable_and_omits_blanks(self):
        fields = {"slug": "self-authored-notice", "category": "Platform Announcements", "publishedAtBS": "२०८३ मंसिर २७", "publishedAtAD": "December 12, 2026", "publishedAtISO": "2026-12-12T00:00:00+05:45", "source": "", "sourceUrl": ""}
        kind, row = studio.validate_draft(base_draft("notice", fields=fields))
        self.assertEqual(kind, "notice")
        self.assertNotIn("source", row)
        self.assertNotIn("sourceUrl", row)

    def test_notice_preserves_optional_source_and_reference_when_supplied(self):
        fields = {"slug": "cited-notice", "category": "NEB Notices", "publishedAtBS": "२०८३ मंसिर २७", "publishedAtAD": "December 12, 2026", "publishedAtISO": "2026-12-12T00:00:00+05:45", "source": "National Examinations Board", "sourceUrl": "https://neb.gov.np/notices/1"}
        _kind, row = studio.validate_draft(base_draft("notice", fields=fields))
        self.assertEqual(row["source"], fields["source"])
        self.assertEqual(row["sourceUrl"], fields["sourceUrl"])

    def test_notice_rejects_non_web_source_reference_urls(self):
        fields = {"slug": "bad-source-url", "category": "NEB Notices", "publishedAtBS": "२०८३ मंसिर २७", "publishedAtAD": "December 12, 2026", "publishedAtISO": "2026-12-12T00:00:00+05:45", "sourceUrl": "javascript:alert(1)"}
        with self.assertRaisesRegex(ValueError, r"HTTP\(S\)"):
            studio.validate_draft(base_draft("notice", fields=fields))

    def test_notice_rejects_http_reference_without_a_host(self):
        fields = {"slug": "bad-source-host", "category": "NEB Notices", "publishedAtBS": "२०८३ मंसिर २७", "publishedAtAD": "December 12, 2026", "publishedAtISO": "2026-12-12T00:00:00+05:45", "sourceUrl": "https://"}
        with self.assertRaisesRegex(ValueError, r"HTTP\(S\)"):
            studio.validate_draft(base_draft("notice", fields=fields))

    def test_notice_accepts_legacy_published_at_alias(self):
        fields = {"slug": "legacy-notice", "category": "NEB Notices", "publishedAtBS": "२०८३ मंसिर २७", "publishedAtAD": "December 12, 2026", "publishedAt": "2026-12-12T12:00:00+05:45", "source": "National Examinations Board"}
        kind, row = studio.validate_draft(base_draft("notice", fields=fields))
        self.assertEqual(kind, "notice")
        self.assertEqual(row["publishedAtISO"], "2026-12-12T12:00:00+05:45")

    def test_notice_date_is_automatically_completed_from_visible_date_control(self):
        draft = base_draft("notice", dateInput="2026-12-13", dateSystem="AD", fields={"slug":"auto-date", "category":"NEB Notices", "source":"National Examinations Board"})
        converted = {"dateBS":"२०८३ पुष २८", "dateAD":"December 13, 2026", "isoDate":"2026-12-13T12:00:00+05:45"}
        with mock.patch.object(studio, "convert_repository_date", return_value=converted) as converter:
            normalized = studio.normalize_notice_publication_fields(draft, Path("/repo"))
        converter.assert_called_once_with(Path("/repo"), "AD", "2026-12-13")
        self.assertEqual(normalized["fields"]["publishedAtBS"], converted["dateBS"])
        self.assertEqual(normalized["fields"]["publishedAtAD"], converted["dateAD"])
        self.assertEqual(normalized["fields"]["publishedAtISO"], converted["isoDate"])
        kind, row = studio.validate_draft(normalized)
        self.assertEqual(kind, "notice")
        self.assertEqual(row["publishedAtISO"], converted["isoDate"])

    def test_notice_record_preserves_feature_image_and_pdf_attachment(self):
        fields = {"slug":"notice-with-media", "category":"NEB Notices", "publishedAtBS":"२०८३ मंसिर २७", "publishedAtAD":"December 12, 2026", "publishedAtISO":"2026-12-12T12:00:00+05:45", "source":"National Examinations Board", "image":"/notices/poster.png", "attachmentUrl":"/documents/editor-content/notice.pdf"}
        _kind, row = studio.validate_draft(base_draft("notice", fields=fields))
        self.assertEqual(row["image"], "/notices/poster.png")
        self.assertEqual(row["attachmentUrl"], "/documents/editor-content/notice.pdf")

    def test_result_model_contract(self):
        fields = {"examination": "NEB Grade 12", "grade": "12", "academicYearBS": "2083", "academicYearAD": "2026", "publicationStatus": "Awaited", "publishedDateBS": "२०८३ मंसिर २७", "publishedDateAD": "December 12, 2026", "officialPortals": [{"name": "NEB", "url": "https://neb.gov.np", "description": "Official board portal", "isOfficialGov": True}], "smsInstructions": [], "instructions": ["Check the official portal."], "gradingSystemSummary": "Letter grading."}
        kind, row = studio.validate_draft(base_draft("result", body="", question="", summary="", fields=fields))
        self.assertEqual(kind, "result")
        self.assertEqual(row["officialPortals"][0]["isOfficialGov"], True)
        self.assertEqual(row["summary"], "Letter grading.")

    def test_result_keeps_structured_fields_and_adds_ordered_details(self):
        fields = {"examination": "NEB Grade 12", "grade": "12", "academicYearBS": "2083", "academicYearAD": "2026", "publicationStatus": "Awaited", "publishedDateBS": "२०८३ मंसिर २७", "publishedDateAD": "December 12, 2026", "officialPortals": [{"name": "NEB", "url": "https://neb.gov.np", "description": "Official board portal", "isOfficialGov": True}], "smsInstructions": [], "instructions": ["Check the official portal."], "gradingSystemSummary": "Letter grading."}
        body = "Result guidance\n\n@[pdf](/documents/editor-content/result-guide.pdf|Guide)"
        _kind, row = studio.validate_draft(base_draft("result", body=body, fields=fields))
        self.assertEqual(row["officialPortals"], fields["officialPortals"])
        self.assertEqual(row["details"], body)
        self.assertEqual(row["contentModelVersion"], 1)
        self.assertEqual([block["type"] for block in row["orderedContent"]], ["text", "pdf"])

    def test_calendar_event_model_contract(self):
        fields = {"category": "Academic Deadlines", "applicableGrade": "All", "scope": "Nationwide", "dateBS": "२०८३ मंसिर २७", "dateAD": "December 12, 2026", "isoDate": "2026-12-12", "monthBS": 8, "yearBS": 2083, "dayBS": 27, "status": "Tentative", "officialSource": "NEB", "lastVerifiedDate": "2026-12-12"}
        kind, row = studio.validate_draft(base_draft("calendar-event", fields=fields))
        self.assertEqual(kind, "calendar")
        self.assertEqual(row["isoDate"], "2026-12-12")

    def test_calendar_event_can_be_published_without_official_verification(self):
        fields = {"category": "School Events", "applicableGrade": "All", "scope": "Nationwide", "dateBS": "२०८३ मंसिर २७", "dateAD": "December 12, 2026", "isoDate": "2026-12-12", "monthBS": 8, "yearBS": 2083, "status": "Tentative"}
        body = "Community meeting\n\n@[video](/videos/editor-content/meeting.mp4|Meeting)"
        _kind, row = studio.validate_draft(base_draft("calendar-event", fields=fields, body=body))
        self.assertNotIn("officialSource", row)
        self.assertNotIn("lastVerifiedDate", row)
        self.assertEqual(row["verificationStatus"], "unverified")
        self.assertEqual(row["contentModelVersion"], 1)

    def test_calendar_event_validates_optional_source_and_date_range(self):
        fields = {"category": "School Events", "applicableGrade": "All", "scope": "Nationwide", "dateBS": "२०८३ मंसिर २७", "dateAD": "December 12, 2026", "isoDate": "2026-12-12", "monthBS": 8, "yearBS": 2083, "status": "Confirmed", "sourceUrl": "javascript:alert(1)"}
        with self.assertRaisesRegex(ValueError, r"safe HTTP\(S\)"):
            studio.validate_draft(base_draft("calendar-event", fields=fields))
        fields["sourceUrl"] = "https://neb.gov.np"
        fields["startIsoDate"] = "2026-12-12"
        fields["endIsoDate"] = "2026-12-11"
        with self.assertRaisesRegex(ValueError, "earlier than the start date"):
            studio.validate_draft(base_draft("calendar-event", fields=fields))

    def test_versioned_ordered_content_preserves_text_media_text_and_legacy_alias(self):
        body = "Before\n\n![Map](/images/editor-content/map.gif)\n\n@[slides](/documents/editor-content/lesson.pptx|Slides)\n\n@[docx](/documents/editor-content/guide.docx|Guide)\n\nAfter"
        blocks = studio.ordered_content_blocks(body)
        self.assertEqual([block["type"] for block in blocks], ["text", "image", "text", "pptx", "text", "docx", "text"])
        self.assertEqual("".join(block.get("markdown", "") for block in blocks if block["type"] == "text"), "Before\n\n\n\n\n\n\n\nAfter")

    def test_docx_validation_accepts_real_ooxml_shape_and_rejects_old_macro_and_bad_archives(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            document = root / "valid.docx"
            with studio.zipfile.ZipFile(document, "w") as archive:
                archive.writestr("[Content_Types].xml", '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="xml" ContentType="application/xml"/></Types>')
                archive.writestr("_rels/.rels", '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"/>')
                archive.writestr("word/document.xml", '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body/></w:document>')
            studio.validate_word_document(document)
            old_doc = root / "old.doc"; old_doc.write_bytes(b"not a docx")
            with self.assertRaisesRegex(ValueError, "save it as .docx"):
                studio.validate_word_document(old_doc)
            macro = root / "macro.docm"; macro.write_bytes(document.read_bytes())
            with self.assertRaisesRegex(ValueError, "macro-enabled"):
                studio.validate_word_document(macro)
            unsafe = root / "unsafe.docx"
            with studio.zipfile.ZipFile(unsafe, "w") as archive:
                archive.writestr("[Content_Types].xml", '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"/>')
                archive.writestr("_rels/.rels", '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="r1" Type="x" Target="%2e%2e/escape.xml"/></Relationships>')
                archive.writestr("word/document.xml", '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body/></w:document>')
            with self.assertRaisesRegex(ValueError, "escapes the document archive"):
                studio.validate_word_document(unsafe)
            malformed = root / "malformed.docx"; malformed.write_bytes(b"not a package")
            with self.assertRaisesRegex(ValueError, "valid .docx package"):
                studio.validate_word_document(malformed)

    def test_mcq_is_not_production_supported(self):
        draft = base_draft("school-mcq-draft", fields={"correctOptionKey": "A"})
        with self.assertRaisesRegex(ValueError, "not production-publishable"):
            studio.validate_draft(draft)

    def test_invalid_source_reference_is_rejected(self):
        draft = base_draft("school-notes", fields={"sourceReferences": [{"name": "bad", "url": "file:///etc/passwd", "retrievedAt": "2026-12-12", "license": "citation_only"}]})
        with self.assertRaisesRegex(ValueError, r"HTTP\(S\)"):
            studio.validate_draft(draft)

    def test_invalid_calendar_date_is_rejected(self):
        fields = {"category": "Academic Deadlines", "applicableGrade": "All", "scope": "Nationwide", "dateBS": "bad", "dateAD": "bad", "isoDate": "2026-02-30", "monthBS": 11, "yearBS": 2083, "status": "Tentative", "officialSource": "NEB", "lastVerifiedDate": "2026-12-12"}
        with self.assertRaises(ValueError):
            studio.validate_draft(base_draft("calendar-event", fields=fields))


class MediaAndDraftTests(unittest.TestCase):
    def test_media_insertion_advances_a_stable_cursor_through_text_and_dialog_focus(self):
        class FakeText:
            def __init__(self, value):
                self.value = value
                self.insert_pos = len(value)
                self.marks = {"insert": self.insert_pos}
                self.gravity = {"insert": "right"}
            def _position(self, index):
                if index in self.marks: return self.marks[index]
                if index == "insert": return self.insert_pos
                if " + " in index and index.endswith(" chars"):
                    mark, amount = index[:-6].split(" + ", 1)
                    return self._position(mark) + int(amount)
                return int(index)
            def index(self, index): return str(self._position(index))
            def mark_set(self, name, index):
                position = self._position(index)
                self.marks[name] = position
                if name == "insert": self.insert_pos = position
            def mark_gravity(self, name, gravity): self.gravity[name] = gravity
            def insert(self, index, value):
                position = self._position(index)
                self.value = self.value[:position] + value + self.value[position:]
                for name, mark_position in list(self.marks.items()):
                    if mark_position > position or (mark_position == position and self.gravity.get(name, "right") == "right"):
                        self.marks[name] = mark_position + len(value)
                self.insert_pos = self.marks["insert"]
            def type_text(self, value):
                self.insert("insert", value)
            def focus_set(self): pass
            def see(self, _index): pass

        fake = studio.ContentStudio.__new__(studio.ContentStudio)
        fake.body = FakeText("Paragraph A.\n\n")
        fake.question_entry = object()
        fake.media_target = fake.body
        fake._queue_autosave = lambda: None
        fake.body.mark_set("studio_media_cursor", "insert")
        fake.body.mark_gravity("studio_media_cursor", "right")

        fake._insert_media("![image-one](/images/example-one.png)\n\n")
        fake.body.type_text("Paragraph B.\n\n")
        fake._remember_media_cursor(fake.body)  # toolbar takes focus
        fake._insert_media("![image-two](/images/example-two.png)\n\n")
        fake.body.type_text("Paragraph C.\n\n")
        fake._remember_media_cursor(fake.body)  # toolbar takes focus again
        fake._insert_media("@[pdf](/documents/example.pdf)\n\n")
        fake.body.type_text("Paragraph D.\n\n")
        fake._remember_media_cursor(fake.body)  # native picker takes focus
        fake._insert_media("@[video](/videos/example.mp4)\n\n")

        self.assertEqual(
            fake.body.value,
            "Paragraph A.\n\n![image-one](/images/example-one.png)\n\nParagraph B.\n\n"
            "![image-two](/images/example-two.png)\n\nParagraph C.\n\n"
            "@[pdf](/documents/example.pdf)\n\nParagraph D.\n\n@[video](/videos/example.mp4)\n\n",
        )

    def test_streaming_file_hash_matches_standard_hash_with_small_chunks(self):
        import hashlib
        payload = (b"NEB Notes Nepal image content\x00" * 60000)
        with tempfile.TemporaryDirectory() as temp:
            path = Path(temp) / "sample.bin"
            path.write_bytes(payload)
            self.assertEqual(
                studio.sha256_file(path, chunk_size=113),
                hashlib.sha256(payload).hexdigest(),
            )
            with self.assertRaisesRegex(ValueError, "positive"):
                studio.sha256_file(path, chunk_size=0)

    def test_media_toolbar_actions_and_picker_filters_are_distinct(self):
        expected = {
            "image": ("Select educational image", "Images and animations", "*.png *.jpg *.jpeg *.webp *.gif *.svg"),
            "video": ("Select educational video", "MP4 / WebM video", "*.mp4 *.webm"),
            "pdf": ("Select PDF attachment", "PDF files", "*.pdf"),
            "pptx": ("Select PowerPoint slide deck", "PowerPoint presentation", "*.pptx"),
            "docx": ("Select Word document", "Word documents", "*.docx *.doc *.docm"),
        }
        callbacks = dict(studio.MEDIA_TOOLBAR_ACTIONS)
        self.assertEqual(callbacks["Image / GIF…"], "_add_image")
        self.assertEqual(callbacks["Video file…"], "_add_video_file")
        self.assertEqual(callbacks["PDF…"], "_add_pdf")
        self.assertEqual(callbacks["PowerPoint…"], "_add_slides")
        self.assertEqual(callbacks["Word…"], "_add_word")
        self.assertEqual(callbacks["Video URL…"], "_add_video")
        for media_type, (title, label, pattern) in expected.items():
            with self.subTest(media_type=media_type), mock.patch.object(
                studio.filedialog, "askopenfilename", return_value="selected.file"
            ) as picker:
                self.assertEqual(studio.choose_media_file(media_type), "selected.file")
                picker.assert_called_once_with(title=title, filetypes=[(label, pattern)])

    def test_docx_upload_uses_word_picker_and_inserts_inline_at_cursor(self):
        import types
        with tempfile.TemporaryDirectory() as temp:
            base = Path(temp); source = base / "handout.docx"
            with studio.zipfile.ZipFile(source, "w") as archive:
                archive.writestr("[Content_Types].xml", '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="xml" ContentType="application/xml"/></Types>')
                archive.writestr("_rels/.rels", '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"/>')
                archive.writestr("word/document.xml", '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body/></w:document>')
            fake = studio.ContentStudio.__new__(studio.ContentStudio)
            fake.content_label = types.SimpleNamespace(get=lambda: "Chapter notes")
            fake._read_fields = lambda: {}
            fake._show_document_preview = lambda *_args: None
            fake.status = types.SimpleNamespace(set=lambda _value: None)
            inserted = []; fake._insert_media = inserted.append
            with mock.patch.object(studio, "ROOT", base), \
                 mock.patch.object(studio.filedialog, "askopenfilename", return_value=str(source)) as picker, \
                 mock.patch.object(studio.simpledialog, "askstring", return_value="Handout"):
                fake._add_word()
            picker.assert_called_once_with(title="Select Word document", filetypes=[("Word documents", "*.docx *.doc *.docm")])
            self.assertEqual(len(inserted), 1)
            self.assertIn("@[docx](/documents/editor-content/", inserted[0])
            self.assertIn("|Handout)", inserted[0])

    def test_notice_image_upload_copies_poster_and_sets_first_class_image_field(self):
        import types
        with tempfile.TemporaryDirectory() as tmp:
            base = Path(tmp); source = base / "notice-poster.png"
            source.write_bytes(b"\x89PNG\r\n\x1a\n" + b"\x00\x00\x00\rIHDR" + b"\x00" * 13 + b"IEND\xaeB`\x82")
            fake = studio.ContentStudio.__new__(studio.ContentStudio)
            fake.content_label = types.SimpleNamespace(get=lambda: "Notice / announcement")
            metadata = {"slug":"test-notice"}; fake._read_fields = lambda: dict(metadata)
            fake._write_fields = lambda value: metadata.update(value)
            fake._show_image_preview = lambda *_args: None
            fake.status = types.SimpleNamespace(set=lambda _value: None)
            inserted = []; fake._insert_media = lambda value: inserted.append(value)
            with mock.patch.object(studio, "ROOT", base), \
                 mock.patch.object(studio.filedialog, "askopenfilename", return_value=str(source)), \
                 mock.patch.object(studio.simpledialog, "askstring", return_value="Official examination notice poster"), \
                 mock.patch.object(studio.messagebox, "askyesnocancel", return_value=True):
                fake._add_image()
            self.assertEqual(metadata.get("image", ""), "")
            self.assertTrue(any("![Official examination notice poster](/images/editor-content/" in value for value in inserted))
            self.assertTrue(list((base / "web/public/images/editor-content").glob("*.png")))

    def test_notice_image_can_be_explicitly_selected_as_poster(self):
        import types
        with tempfile.TemporaryDirectory() as tmp:
            base=Path(tmp); source=base/"poster.png"
            source.write_bytes(b"\x89PNG\r\n\x1a\n" + b"\x00\x00\x00\x0dIHDR" + b"\x00"*13 + b"IEND\xaeB`\x82")
            fake=studio.ContentStudio.__new__(studio.ContentStudio)
            fake.content_label=types.SimpleNamespace(get=lambda:"Notice / announcement")
            fields={}; fake._read_fields=lambda:dict(fields); fake._write_fields=lambda value:fields.update(value)
            fake._show_image_preview=lambda *_args:None; fake.status=types.SimpleNamespace(set=lambda _value:None)
            with mock.patch.object(studio,"ROOT",base), mock.patch.object(studio.filedialog,"askopenfilename",return_value=str(source)), \
                 mock.patch.object(studio.simpledialog,"askstring",return_value="Notice poster"), mock.patch.object(studio.messagebox,"askyesnocancel",return_value=False):
                fake._add_image()
            self.assertTrue(fields["image"].startswith("/notices/"))
            self.assertTrue((base/"web/public"/fields["image"].lstrip("/")).is_file())

    def test_notice_pdf_upload_sets_attachment_url_and_inserts_inline_marker(self):
        import types
        with tempfile.TemporaryDirectory() as tmp:
            base = Path(tmp); source = base / "notice-attachment.pdf"
            source.write_bytes(b"%PDF-1.4\n" + b"/Catalog /Pages /Page " + b"x" * 32 + b"\n%%EOF")
            fake = studio.ContentStudio.__new__(studio.ContentStudio)
            fake.content_label = types.SimpleNamespace(get=lambda: "Notice / announcement")
            metadata = {"slug":"test-notice"}; inserted = []
            fake._read_fields = lambda: dict(metadata)
            fake._write_fields = lambda value: metadata.update(value)
            fake._insert_media = lambda value: inserted.append(value)
            fake._show_pdf_preview = lambda *_args: None
            fake.status = types.SimpleNamespace(set=lambda _value: None)
            with mock.patch.object(studio, "ROOT", base), \
                 mock.patch.object(studio.filedialog, "askopenfilename", return_value=str(source)):
                fake._add_pdf()
            self.assertTrue(str(metadata.get("attachmentUrl", "")).startswith("/documents/editor-content/"))
            self.assertTrue((base / "web/public" / metadata["attachmentUrl"].lstrip("/")).is_file())
            self.assertTrue(any("@[pdf](" in value for value in inserted))

    def test_png_signature_and_invalid_image(self):
        with tempfile.TemporaryDirectory() as temp:
            good = Path(temp) / "good.png"
            good.write_bytes(b"\x89PNG\r\n\x1a\n" + b"\x00\x00\x00\x0dIHDR" + b"\x00" * 13 + b"IEND\xaeB`\x82")
            studio.validate_image(good)
            bad = Path(temp) / "bad.png"
            bad.write_bytes(b"not a png")
            with self.assertRaisesRegex(ValueError, "Invalid .png"):
                studio.validate_image(bad)

    def test_svg_rejects_script_and_external_references(self):
        with tempfile.TemporaryDirectory() as temp:
            unsafe = Path(temp) / "unsafe.svg"
            unsafe.write_text('<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>', encoding="utf-8")
            with self.assertRaises(ValueError): studio.validate_image(unsafe)
            external = Path(temp) / "external.svg"
            external.write_text('<svg xmlns="http://www.w3.org/2000/svg"><image href="https://evil.example/a.png" /></svg>', encoding="utf-8")
            with self.assertRaises(ValueError): studio.validate_image(external)

    def test_pdf_rejects_incomplete_and_active_documents(self):
        with tempfile.TemporaryDirectory() as temp:
            path = Path(temp) / "unsafe.pdf"
            path.write_bytes(b"%PDF-1.7\n1 0 obj\n<< /OpenAction 2 0 R /EmbeddedFile /RichMedia >>\nendobj\n%%EOF")
            studio.validate_pdf(path)
            path.write_bytes(b"%PDF-1.7\n1 0 obj\n<< /JavaScript (alert) >>\nendobj\n%%EOF")
            with self.assertRaisesRegex(ValueError, "executable or remote-launch"):
                studio.validate_pdf(path)
            path.write_bytes(b"%PDF-1.7\n1 0 obj\n<< /JS 2 0 R >>\nendobj\n%%EOF")
            with self.assertRaisesRegex(ValueError, "executable or remote-launch"):
                studio.validate_pdf(path)
            path.write_bytes(b"%PDF-1.7\n1 0 obj\n<< /JS 2 0 R >>\nendobj\n%%EOF")
            with self.assertRaisesRegex(ValueError, "executable or remote-launch"):
                studio.validate_pdf(path)
            path.write_bytes(b"%PDF-1.7\n1 0 obj\n<<>>\nendobj")
            with self.assertRaises(ValueError):
                studio.validate_pdf(path)

    def test_programme_change_keeps_context_and_content_type_compatible(self):
        self.assertEqual(studio.compatible_content_label("TU B.Sc. CSIT", "Chapter notes"), "Bachelor course resource")
        self.assertEqual(studio.compatible_content_label("School Grades 6–12", "Bachelor course resource"), "Chapter notes")
        self.assertEqual(studio.compatible_content_label("TU B.Sc. CSIT", "Notice / announcement"), "Notice / announcement")

    def test_notice_video_upload_copies_and_inserts_inline_video_marker(self):
        import types
        with tempfile.TemporaryDirectory() as tmp:
            base = Path(tmp); source = base / "notice-video.mp4"
            source.write_bytes(b"\x00\x00\x00\x18ftypisom" + b"\x00" * 40)
            fake = studio.ContentStudio.__new__(studio.ContentStudio)
            fake.content_label = types.SimpleNamespace(get=lambda: "Notice / announcement")
            fake._read_fields = lambda: {}
            inserted = []
            fake._insert_media = lambda value: inserted.append(value)
            with mock.patch.object(studio, "ROOT", base), \
                 mock.patch.object(studio.filedialog, "askopenfilename", return_value=str(source)), \
                 mock.patch.object(studio.simpledialog, "askstring", return_value="Notice video"):
                fake._add_video_file()
            target = base / "web/public/videos/editor-content"
            self.assertEqual(len(list(target.glob("*.mp4"))), 1)
            self.assertTrue(any("@[video](/videos/editor-content/" in value for value in inserted))

    def test_pdf_signature_validation(self):
        with tempfile.TemporaryDirectory() as temp:
            path = Path(temp) / "file.pdf"
            path.write_bytes(b"%PDF-1.7\n1 0 obj\n<<>>\nendobj\n%%EOF")
            studio.validate_pdf(path)
            path.write_bytes(b"not pdf")
            with self.assertRaises(ValueError): studio.validate_pdf(path)

    def test_powerpoint_validation_accepts_valid_macro_free_pptx_and_rejects_invalid_or_macro_files(self):
        with tempfile.TemporaryDirectory() as temp:
            good=Path(temp)/"slides.pptx"
            with studio.zipfile.ZipFile(good,"w") as archive:
                archive.writestr("[Content_Types].xml", "<Types><Override ContentType='application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml'/></Types>")
                archive.writestr("ppt/presentation.xml", "<p:presentation xmlns:p='urn:presentation'/>")
                archive.writestr("ppt/slides/slide1.xml", "<p:sld xmlns:p='urn:slide'/>")
            studio.validate_powerpoint(good)
            bad=Path(temp)/"bad.pptx"; bad.write_bytes(b"not a powerpoint package")
            with self.assertRaisesRegex(ValueError,"not a valid .pptx"):
                studio.validate_powerpoint(bad)
            macro=Path(temp)/"macro.pptx"
            with studio.zipfile.ZipFile(macro,"w") as archive:
                archive.writestr("[Content_Types].xml", "<Types><Override ContentType='macroEnabled'/></Types>")
                archive.writestr("ppt/presentation.xml", "<p:presentation/>")
                archive.writestr("ppt/vbaProject.bin", b"macro")
            with self.assertRaisesRegex(ValueError,"Macro-enabled"):
                studio.validate_powerpoint(macro)

    def test_powerpoint_upload_inserts_deck_at_the_current_cursor(self):
        import types
        with tempfile.TemporaryDirectory() as temp:
            base=Path(temp); source=base/"lecture-slides.pptx"
            with studio.zipfile.ZipFile(source,"w") as archive:
                archive.writestr("[Content_Types].xml", "<Types><Override ContentType='application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml'/></Types>")
                archive.writestr("ppt/presentation.xml", "<p:presentation xmlns:p='urn:presentation'/>")
                archive.writestr("ppt/slides/slide1.xml", "<p:sld xmlns:p='urn:slide'/>")
            fake=studio.ContentStudio.__new__(studio.ContentStudio)
            fake.content_label=types.SimpleNamespace(get=lambda:"Chapter notes")
            fake._read_fields=lambda:{}
            inserted=[]; fake._insert_media=lambda value:inserted.append(value)
            fake._show_document_preview=lambda *_args:None
            fake.status=types.SimpleNamespace(set=lambda _value:None)
            with mock.patch.object(studio,"ROOT",base), \
                 mock.patch.object(studio.filedialog,"askopenfilename",return_value=str(source)), \
                 mock.patch.object(studio.simpledialog,"askstring",return_value="Lecture slides"):
                fake._add_slides()
            target_dir=base/"web/public/documents/editor-content"
            self.assertEqual(len(list(target_dir.glob("*.pptx"))),1)
            self.assertTrue(any("@[slides](/documents/editor-content/" in value and "|Lecture slides)" in value for value in inserted))

    def test_media_paths_are_confined_and_external_https_is_not_copied(self):
        draft = base_draft("school-notes", body='![diagram](/images/notes/12/physics/c1/fig.png)')
        refs = studio.referenced_public_assets(draft, {"attachments": [{"label": "remote", "url": "https://example.org/handout.pdf"}]})
        self.assertEqual(refs, ["/images/notes/12/physics/c1/fig.png"])
        with self.assertRaises(ValueError):
            studio.referenced_public_assets(draft, {"attachmentUrl": "/images/notes/../secret.png"})

    def test_note_record_and_publishing_asset_copy_preserve_inline_images(self):
        with tempfile.TemporaryDirectory() as temp:
            base=Path(temp); url="/images/notes/12/physics/chapter-1-diagram.png"
            source=base/"web/public"/url.lstrip("/"); source.parent.mkdir(parents=True)
            source.write_bytes(b"\x89PNG\r\n\x1a\n" + b"\x00\x00\x00\x0dIHDR" + b"\x00"*13 + b"IEND\xaeB`\x82")
            draft=base_draft("school-notes", body=f"# Chapter\nOpening text.\n\n![Energy diagram]({url})\n\nClosing explanation.")
            kind,row=studio.validate_draft(draft)
            self.assertIn(f"![Energy diagram]({url})", row["lessonText"])
            self.assertIn(f"![Energy diagram]({url})", row["sections"][0]["content"])
            refs=studio.referenced_public_assets(draft,row)
            worktree=base/"worktree"
            copied=studio.copy_public_assets(base,worktree,refs)
            self.assertEqual(copied,["web/public"+url])
            self.assertEqual((worktree/copied[0]).read_bytes(),source.read_bytes())

    def test_publishing_stage_allowlist_is_specific_to_selected_content(self):
        self.assertEqual(studio.publication_registry_paths("notice"), [
            "shared/data/editorGeneratedStudioPlatformNotices.ts", "shared/data/notices.ts"
        ])
        self.assertEqual(studio.publication_registry_paths("school-notes"), [
            "shared/data/editorGeneratedStudioSchoolNotes.ts", "shared/data/notes.ts"
        ])
        self.assertNotIn("shared/data/editor-content/universal-studio", studio.publication_registry_paths("notice"))
        with self.assertRaises(ValueError): studio.publication_registry_paths("not-supported")

    def test_local_draft_and_recovery_persistence(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            payload = {"id": "draft-a", "title": "Recovery test", "status": "draft"}
            with mock.patch.object(studio, "DRAFT_ROOT", root):
                studio.atomic_json(root / "draft-a.json", payload)
                studio.atomic_json(root / "recovery.json", payload)
                self.assertEqual(json.loads((root / "draft-a.json").read_text())["status"], "draft")
                self.assertEqual(json.loads((root / "recovery.json").read_text())["id"], "draft-a")

    def test_existing_record_path_is_preserved_when_editing(self):
        draft = base_draft("school-notes", sourcePath="shared/data/editor-content/school/grade-12/note.note.json")
        self.assertEqual(studio.target_for(draft).as_posix(), draft["sourcePath"])
        draft["sourcePath"] = "../../outside.json"
        with self.assertRaises(ValueError): studio.target_for(draft)

    def test_platform_record_source_path_is_tied_to_selected_type(self):
        notice = base_draft("notice", context={"programme": "platform"}, sourcePath="shared/data/editor-content/universal-studio/platform/notices/notice.json")
        self.assertEqual(studio.target_for(notice).as_posix(), notice["sourcePath"])
        notice["sourcePath"] = "shared/data/editor-content/universal-studio/platform/results/notice.json"
        with self.assertRaisesRegex(ValueError, "does not match"):
            studio.target_for(notice)

    def test_website_preview_uses_shared_renderer_and_structured_renderers(self):
        repo_root = SCRIPT.parents[2]
        candidates = [
            repo_root / "web/app/editor-preview/EditorPreviewClient.tsx",
            repo_root / "web/app/editor-preview/page.tsx",
            repo_root / "website-integration/web/app/editor-preview/EditorPreviewClient.tsx",
            repo_root / "website-integration/web/app/editor-preview/page.tsx",
            SCRIPT.parents[3] / "website-integration/web/app/editor-preview/EditorPreviewClient.tsx",
            SCRIPT.parents[3] / "website-integration/web/app/editor-preview/page.tsx",
        ]
        preview = next((path for path in candidates if path.is_file()), None)
        if preview is None:
            self.skipTest("Website preview route is not installed in this checkout yet.")
        source = preview.read_text(encoding="utf-8")
        route = repo_root / "web/app/editor-preview/page.tsx"
        if route.is_file():
            self.assertIn("EditorPreviewClient", route.read_text(encoding="utf-8"))
        self.assertIn("import { MathRenderer } from '../../components/MathRenderer'", source)
        self.assertIn("function RenderAssignment", source)
        self.assertIn("function RenderModelPaper", source)
        self.assertIn("attachments", source)
        self.assertIn("fields.image", source)
        self.assertIn("fields.attachmentUrl", source)
        self.assertIn("InlinePdfViewer", (repo_root / "web/components/InlinePdfViewer.tsx").read_text(encoding="utf-8"))
        renderer = (repo_root / "web/components/MathRenderer.tsx").read_text(encoding="utf-8")
        self.assertIn("data-inline-pdf-src", renderer)
        self.assertNotIn("Open PDF", renderer)
        self.assertNotIn("<iframe src=\"' + pdfPath", renderer)

    def test_date_converter_uses_repository_nepali_date_implementation(self):
        converter = studio.ROOT / "scripts/nebnotes_editor_date.ts"
        source = converter.read_text(encoding="utf-8")
        self.assertIn("from 'nepdate-core'", source)
        self.assertIn("getDailyCalendarInfoFromAD", source)
        self.assertIn("getDailyCalendarInfo(year, month, day)", source)
        self.assertNotIn("fixedOffset", source)


class RegistryIntegrationTests(unittest.TestCase):
    def fixture_repo(
        self,
        root: Path,
        notes_alias: str = "EDITOR_STUDIO_SCHOOL_NOTES",
        notes_module: str = "editorGeneratedStudioSchoolNotes",
    ):
        data = root / "shared/data"
        (data / "bachelors").mkdir(parents=True, exist_ok=True)
        for filename in ("csitCoursesSem1to4.ts", "csitCoursesSem5to6.ts", "csitCoursesSem7to8.ts"):
            (data / "bachelors" / filename).write_text("export const COURSES = [];", encoding="utf-8")
        rows = COURSES
        (data / "bachelors/csitCoursesSem1to4.ts").write_text("export const COURSES = " + json.dumps(rows) + ";", encoding="utf-8")
        if notes_module == "editorGeneratedStudioSchoolNotes":
            existing_registry = (
                "// Generated by NEB Notes Nepal Content Studio. Do not edit by hand.\\n"
                "import type { ChapterNote } from '../types';\\n"
                f"export const {notes_alias}: ChapterNote[] = [];\\n"
            )
        else:
            existing_registry = f"// legacy generated registry must be preserved\\nexport const {notes_alias} = [];\\n"
        (data / f"{notes_module}.ts").write_text(existing_registry, encoding="utf-8")
        (data / "editorGeneratedSchoolQuestions.ts").write_text("export const EDITOR_SCHOOL_QUESTIONS = [];\n", encoding="utf-8")
        (data / "notes.ts").write_text(
            f"import {{ {notes_alias} }} from './{notes_module}';\n"
            f"export const CHAPTER_NOTES = [\n  ...{notes_alias},\n];\n",
            encoding="utf-8",
        )
        (data / "questions.ts").write_text("import { EDITOR_SCHOOL_QUESTIONS } from './editorGeneratedSchoolQuestions';\nimport { CORE_SOLVED_QUESTIONS } from './core';\nexport const SOLVED_QUESTIONS = [\n  ...CORE_SOLVED_QUESTIONS,\n];\n", encoding="utf-8")
        (data / "assignments.ts").write_text("import { BASIC_SECONDARY_ASSIGNMENTS } from './basicSecondaryAssignments';\nexport const ASSIGNMENTS = [\n  ...BASIC_SECONDARY_ASSIGNMENTS,\n];\n", encoding="utf-8")
        (data / "importantQuestions.ts").write_text("import { GRADE12_NEPALI_IMPORTANT_QUESTIONS } from './grade12NepaliImportantQuestions';\nexport const IMPORTANT_QUESTIONS: ImportantQuestion[] = [\n  ...GRADE12_NEPALI_IMPORTANT_QUESTIONS,\n];\n", encoding="utf-8")
        (data / "modelPapers.ts").write_text("import { BASIC_SECONDARY_MODEL_PAPERS } from './basicSecondaryModelPapers';\nexport const MODEL_PAPERS: ModelPaper[] = [\n  ...BASIC_SECONDARY_MODEL_PAPERS,\n];\n", encoding="utf-8")
        (data / "notices.ts").write_text("export interface NoticeItem { id: string }\nexport const NOTICES: NoticeItem[] = [\n];\n", encoding="utf-8")
        (data / "results.ts").write_text("export interface ResultItem { id: string }\nexport const OFFICIAL_RESULTS: ResultItem[] = [\n];\n", encoding="utf-8")
        (data / "academicCalendar.ts").write_text("export interface CalendarEvent { id: string }\nexport const ACADEMIC_CALENDAR_EVENTS: CalendarEvent[] = [\n];\n", encoding="utf-8")
        # Existing + new public/protected Bachelor resources must be partitioned correctly.
        old_content = data / "bachelors/editor-content/existing"
        old_content.mkdir(parents=True, exist_ok=True)
        for uid, un in (("csc116-unit-1", 1), ("csc116-unit-2", 2)):
            payload = {"id": f"old-u{un}", "courseId": "csit-2079-csc116", "unitId": uid, "unitNumber": un, "status": "published"}
            (old_content / f"u{un}.json").write_text(json.dumps(payload), encoding="utf-8")
        school = data / "editor-content/universal-studio/school/notes"
        school.mkdir(parents=True, exist_ok=True)
        (school / "one.note.json").write_text(json.dumps({"id": "note-one"}), encoding="utf-8")
        return data

    def test_notes_registry_refuses_to_overwrite_unrecognised_current_module(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            data = self.fixture_repo(root)
            registry = data / "editorGeneratedStudioSchoolNotes.ts"
            registry.write_text("// custom content; not a generated registry\\nexport const CUSTOM = [];\\n", encoding="utf-8")
            original = registry.read_text(encoding="utf-8")

            with self.assertRaisesRegex(RuntimeError, "unrecognised notes registry file"):
                studio.integrate_notes_registry(root, "shared/data/editor-content/universal-studio/school")

            self.assertEqual(registry.read_text(encoding="utf-8"), original)

    def test_notes_registry_supports_legacy_export_alias_without_name_collision(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            data = self.fixture_repo(root, notes_alias="EDITOR_SCHOOL_NOTES", notes_module="editorGeneratedSchoolNotes")
            legacy_before = (data / "editorGeneratedSchoolNotes.ts").read_text(encoding="utf-8")

            studio.integrate_registries(root)
            studio.integrate_registries(root)

            notes = (data / "notes.ts").read_text(encoding="utf-8")
            generated = (data / "editorGeneratedContentStudioSchoolNotes.ts").read_text(encoding="utf-8")

            self.assertIn(
                "import { EDITOR_SCHOOL_NOTES } from './editorGeneratedSchoolNotes';",
                notes,
            )
            self.assertIn(
                "import { EDITOR_CONTENT_STUDIO_SCHOOL_NOTES } from './editorGeneratedContentStudioSchoolNotes';",
                notes,
            )
            self.assertIn("  ...EDITOR_SCHOOL_NOTES,", notes)
            self.assertIn("  ...EDITOR_CONTENT_STUDIO_SCHOOL_NOTES,", notes)
            self.assertIn(
                "export const EDITOR_CONTENT_STUDIO_SCHOOL_NOTES: ChapterNote[] = [",
                generated,
            )
            self.assertEqual((data / "editorGeneratedSchoolNotes.ts").read_text(encoding="utf-8"), legacy_before)

    def test_generated_school_registries_are_isolated_and_bachelors_units_partitioned(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            data = self.fixture_repo(root)
            original_notes_import = "import { EDITOR_STUDIO_SCHOOL_NOTES } from './editorGeneratedStudioSchoolNotes';"
            original_notes_spread = "  ...EDITOR_STUDIO_SCHOOL_NOTES,"
            studio.integrate_registries(root)

            # Simulate the duplicate imports/spreads produced by older Studio
            # versions after publishing the same category more than once.
            managed = {
                "questions.ts": [
                    "import { EDITOR_STUDIO_SCHOOL_QUESTIONS } from './editorGeneratedStudioSchoolQuestions';",
                    "  ...EDITOR_SCHOOL_QUESTIONS,",
                    "  ...EDITOR_STUDIO_SCHOOL_QUESTIONS,",
                ],
                "assignments.ts": [
                    "import { EDITOR_STUDIO_SCHOOL_ASSIGNMENTS } from './editorGeneratedStudioSchoolAssignments';",
                    "  ...EDITOR_STUDIO_SCHOOL_ASSIGNMENTS,",
                ],
                "importantQuestions.ts": [
                    "import { EDITOR_STUDIO_SCHOOL_IMPORTANT_QUESTIONS } from './editorGeneratedStudioSchoolImportantQuestions';",
                    "  ...EDITOR_STUDIO_SCHOOL_IMPORTANT_QUESTIONS,",
                ],
                "modelPapers.ts": [
                    "import { EDITOR_STUDIO_SCHOOL_MODEL_PAPERS } from './editorGeneratedStudioSchoolModelPapers';",
                    "  ...EDITOR_STUDIO_SCHOOL_MODEL_PAPERS,",
                ],
                "notices.ts": [
                    "import { EDITOR_STUDIO_PLATFORM_NOTICES } from './editorGeneratedStudioPlatformNotices';",
                    "  ...EDITOR_STUDIO_PLATFORM_NOTICES,",
                ],
                "results.ts": [
                    "import { EDITOR_STUDIO_PLATFORM_RESULTS } from './editorGeneratedStudioPlatformResults';",
                    "  ...EDITOR_STUDIO_PLATFORM_RESULTS,",
                ],
                "academicCalendar.ts": [
                    "import { EDITOR_STUDIO_PLATFORM_CALENDAR } from './editorGeneratedStudioPlatformCalendar';",
                    "  ...EDITOR_STUDIO_PLATFORM_CALENDAR,",
                ],
            }
            for filename, lines in managed.items():
                path = data / filename
                content = path.read_text(encoding="utf-8")
                for line in lines:
                    if line not in content:
                        raise AssertionError(f"Expected registry line missing before duplicate simulation: {filename}: {line}")
                    content = content.replace(line, line + "\n" + line, 1)
                path.write_text(content, encoding="utf-8")

            # Re-running publication must both repair old duplicate lines and
            # remain idempotent on all future runs.
            studio.integrate_registries(root)
            studio.integrate_registries(root)

            generated_notes = (data / "editorGeneratedStudioSchoolNotes.ts").read_text(encoding="utf-8")
            self.assertIn("one.note.json", generated_notes)
            notes_source = (data / "notes.ts").read_text(encoding="utf-8")
            self.assertEqual(notes_source.count(original_notes_import), 1)
            self.assertEqual(notes_source.count(original_notes_spread), 1)
            self.assertFalse((data / "editorGeneratedContentStudioSchoolNotes.ts").exists())
            for filename, lines in managed.items():
                content = (data / filename).read_text(encoding="utf-8").splitlines()
                for line in lines:
                    self.assertEqual(content.count(line), 1, f"{filename} must contain exactly one: {line}")
            questions = (data / "questions.ts").read_text(encoding="utf-8")
            self.assertIn("...EDITOR_SCHOOL_QUESTIONS", questions)
            self.assertIn("...EDITOR_STUDIO_SCHOOL_QUESTIONS", questions)
            public = (data / "bachelors/editorGeneratedPublic.ts").read_text(encoding="utf-8")
            protected = (data / "bachelors/editorGeneratedProtected.ts").read_text(encoding="utf-8")
            self.assertIn("u1.json", public)
            self.assertNotIn("u2.json", public)
            self.assertIn("u2.json", protected)
            self.assertNotIn("u1.json", protected)


class PublishingPreflightTests(unittest.TestCase):
    def test_github_create_pr_defaults_to_ready_for_review_and_supports_explicit_drafts(self):
        response = mock.MagicMock()
        response.__enter__.return_value.read.return_value = json.dumps({
            "number": 123,
            "html_url": "https://github.com/krishnakumar-hq/nebnotes/pull/123",
        }).encode("utf-8")
        with mock.patch.object(studio.urllib.request, "urlopen", return_value=response) as urlopen:
            studio.github_create_pr("token", "Content test", "Body", "content-studio/test")
            request = urlopen.call_args.args[0]
            payload = json.loads(request.data.decode("utf-8"))
            self.assertFalse(payload["draft"])

            studio.github_create_pr("token", "Draft test", "Body", "content-studio/draft", draft=True)
            draft_request = urlopen.call_args.args[0]
            draft_payload = json.loads(draft_request.data.decode("utf-8"))
            self.assertTrue(draft_payload["draft"])

    def test_missing_github_auth_fails_before_any_git_or_worktree_operation(self):
        draft = base_draft("school-notes")
        with mock.patch.object(studio, "get_github_token", side_effect=RuntimeError("GitHub CLI authentication required")), \
             mock.patch.object(studio, "run_git") as run_git:
            with self.assertRaisesRegex(RuntimeError, "authentication required"):
                studio.publish_draft(draft, Path(tempfile.gettempdir()))
        run_git.assert_not_called()

    def test_retry_reuses_existing_pr_for_same_unchanged_draft(self):
        draft = base_draft("school-notes", id="draft-retry-12345678")
        remote_pr = {
            "number": 84,
            "html_url": "https://github.com/krishnakumar-hq/nebnotes/pull/84",
            "state": "open",
            "head": {"sha": "abc123"},
        }
        completed = lambda stdout="": subprocess.CompletedProcess(args=["git"], returncode=0, stdout=stdout, stderr="")
        with mock.patch.object(studio, "get_github_token", return_value="test-token"), \
             mock.patch.object(studio, "run_git", side_effect=[
                 completed("https://github.com/krishnakumar-hq/nebnotes.git"),
                 completed(),
                 completed("deadbeef\trefs/heads/content-studio/test"),
             ]) as run_git, \
             mock.patch.object(studio, "github_find_pr_by_branch", return_value=remote_pr) as find_pr, \
             mock.patch.object(studio.tempfile, "gettempdir", return_value=tempfile.gettempdir()):
            result = studio.publish_draft(draft, Path(tempfile.gettempdir()))
        self.assertTrue(result["existing"])
        self.assertEqual(result["pr_number"], 84)
        self.assertEqual(result["commit"], "abc123")
        find_pr.assert_called_once()
        self.assertEqual(run_git.call_count, 3)
        self.assertFalse(any("worktree" in call.args for call in run_git.call_args_list))

    def test_orphaned_existing_branch_is_not_force_overwritten(self):
        draft = base_draft("school-notes", id="draft-orphan-12345678")
        completed = lambda stdout="": subprocess.CompletedProcess(args=["git"], returncode=0, stdout=stdout, stderr="")
        with mock.patch.object(studio, "get_github_token", return_value="test-token"), \
             mock.patch.object(studio, "run_git", side_effect=[
                 completed("https://github.com/krishnakumar-hq/nebnotes.git"),
                 completed(),
                 completed("deadbeef\trefs/heads/content-studio/test"),
             ]) as run_git, \
             mock.patch.object(studio, "github_find_pr_by_branch", return_value=None):
            with self.assertRaisesRegex(RuntimeError, "no matching PR was found"):
                studio.publish_draft(draft, Path(tempfile.gettempdir()))
        self.assertEqual(run_git.call_count, 3)
        self.assertFalse(any("push" in call.args for call in run_git.call_args_list))




class DraftRecoveryAndContextTests(unittest.TestCase):
    class _FakeVar:
        def __init__(self, value=""):
            self.value = value
        def get(self):
            return self.value
        def set(self, value):
            self.value = value

    def test_new_item_saves_current_work_before_clearing_and_keeps_lesson(self):
        context = {"programme": "school", "grade": "12", "subjectId": "physics", "chapterId": "physics-25"}
        snapshot = {"id": "draft-current", "title": "First Law", "body": "Saved lesson text", "fields": {}, "context": context}
        fake = types.SimpleNamespace(
            content_label=self._FakeVar("Chapter notes"),
            active_content_label="Chapter notes",
            active_context=context,
            _draft_data=mock.Mock(return_value=snapshot),
            _persist_before_selection_change=mock.Mock(return_value=True),
            _clear_editor_preserving_location=mock.Mock(),
            status=self._FakeVar(),
        )
        with mock.patch.object(studio, "draft_has_authored_content", return_value=True), \
             mock.patch.object(studio.messagebox, "askyesno", return_value=True) as confirm:
            studio.ContentStudio._new(fake)
        confirm.assert_called_once()
        fake._persist_before_selection_change.assert_called_once_with(
            content_label="Chapter notes", context=context
        )
        fake._clear_editor_preserving_location.assert_called_once_with("Chapter notes", context)
        self.assertIn("previous work is saved privately", fake.status.get())

    def test_new_item_cancel_keeps_the_current_editor_untouched(self):
        context = {"programme": "school", "grade": "12", "subjectId": "physics", "chapterId": "physics-25"}
        fake = types.SimpleNamespace(
            content_label=self._FakeVar("Chapter notes"),
            active_content_label="Chapter notes",
            active_context=context,
            _draft_data=mock.Mock(return_value={"id": "draft-current", "title": "First Law", "body": "Text", "fields": {}}),
            _persist_before_selection_change=mock.Mock(return_value=True),
            _clear_editor_preserving_location=mock.Mock(),
            status=self._FakeVar(),
        )
        with mock.patch.object(studio, "draft_has_authored_content", return_value=True), \
             mock.patch.object(studio.messagebox, "askyesno", return_value=False):
            studio.ContentStudio._new(fake)
        fake._persist_before_selection_change.assert_not_called()
        fake._clear_editor_preserving_location.assert_not_called()

    def test_reset_current_item_confirms_and_keeps_a_private_copy_before_clearing(self):
        context = {"programme": "school", "grade": "12", "subjectId": "physics", "chapterId": "physics-25"}
        snapshot = {"id": "draft-current", "title": "First Law", "body": "Saved lesson text", "fields": {}, "context": context}
        fake = types.SimpleNamespace(
            content_label=self._FakeVar("Chapter notes"),
            active_content_label="Chapter notes",
            active_context=context,
            _draft_data=mock.Mock(return_value=snapshot),
            _persist_before_selection_change=mock.Mock(return_value=True),
            _clear_editor_preserving_location=mock.Mock(),
            status=self._FakeVar(),
        )
        with mock.patch.object(studio, "draft_has_authored_content", return_value=True), \
             mock.patch.object(studio.messagebox, "askyesno", return_value=True) as confirm:
            studio.ContentStudio._reset_current_item(fake)
        confirm.assert_called_once()
        self.assertIn("private draft", confirm.call_args.args[1])
        fake._persist_before_selection_change.assert_called_once_with(
            content_label="Chapter notes", context=context
        )
        fake._clear_editor_preserving_location.assert_called_once_with("Chapter notes", context)
        self.assertIn("private Draft Library", fake.status.get())

    def test_primary_item_save_blocks_transition_when_disk_write_fails(self):
        fake = types.SimpleNamespace(
            suppress_autosave=False,
            autosave_job=None,
            status=self._FakeVar(),
            current_id=None,
            _draft_data=mock.Mock(return_value={
                "id": "draft-do-not-lose",
                "title": "Chapter notes",
                "body": "Authored lesson text",
                "fields": {},
                "context": {"programme": "school", "chapterId": "physics-25"},
            }),
            _snapshot_matches_local_draft=mock.Mock(return_value=False),
        )
        with tempfile.TemporaryDirectory() as temp, \
             mock.patch.object(studio, "DRAFT_ROOT", Path(temp)), \
             mock.patch.object(studio, "atomic_json", side_effect=OSError("disk is read-only")), \
             mock.patch.object(studio.messagebox, "showerror", create=True) as showerror:
            saved = studio.ContentStudio._persist_before_selection_change(
                fake,
                content_label="Chapter notes",
                context={"programme": "school", "chapterId": "physics-25"},
            )
        self.assertFalse(saved)
        self.assertIn("disk is read-only", fake.status.get())
        showerror.assert_called_once()

    def test_secondary_recovery_snapshot_failure_does_not_block_saved_item(self):
        fake = types.SimpleNamespace(
            suppress_autosave=False,
            autosave_job=None,
            status=self._FakeVar(),
            current_id=None,
            _draft_data=mock.Mock(return_value={
                "id": "draft-primary-is-safe",
                "title": "Chapter notes",
                "body": "Authored lesson text",
                "fields": {},
                "context": {"programme": "school", "chapterId": "physics-25"},
            }),
        )
        original_atomic_json = studio.atomic_json
        calls = {"count": 0}
        def write_primary_then_fail_recovery(path, data):
            calls["count"] += 1
            if calls["count"] == 1:
                return original_atomic_json(path, data)
            raise OSError("recovery snapshot unavailable")
        with tempfile.TemporaryDirectory() as temp, \
             mock.patch.object(studio, "DRAFT_ROOT", Path(temp)), \
             mock.patch.object(studio, "atomic_json", side_effect=write_primary_then_fail_recovery):
            saved = studio.ContentStudio._persist_before_selection_change(
                fake,
                content_label="Chapter notes",
                context={"programme": "school", "chapterId": "physics-25"},
            )
            self.assertTrue((Path(temp) / "draft-primary-is-safe.json").is_file())
        self.assertTrue(saved)
        self.assertIn("recovery snapshot", fake.status.get().lower())

    def test_draft_library_load_is_cancelled_when_current_item_cannot_be_saved(self):
        fake = types.SimpleNamespace(
            suppress_autosave=False,
            _restoring_workspace_draft=False,
            current_id="draft-current",
            active_content_label="Chapter notes",
            content_label=self._FakeVar("Chapter notes"),
            active_context={"programme": "school", "chapterId": "physics-25"},
            _persist_before_selection_change=mock.Mock(return_value=False),
            active_adapter="keep-current-adapter",
            record_source_var=self._FakeVar("Current record"),
        )
        studio.ContentStudio._load_draft(fake, {"id": "draft-next"})
        fake._persist_before_selection_change.assert_called_once()
        self.assertEqual(fake.active_adapter, "keep-current-adapter")
        self.assertEqual(fake.record_source_var.get(), "Current record")

    def test_synced_record_load_is_cancelled_when_current_item_cannot_be_saved(self):
        fake = types.SimpleNamespace(
            active_content_label="Chapter notes",
            content_label=self._FakeVar("Chapter notes"),
            active_context={"programme": "school", "chapterId": "physics-25"},
            _persist_before_selection_change=mock.Mock(return_value=False),
            active_adapter="keep-current-adapter",
        )
        studio.ContentStudio._open_synced_record(fake, {}, {})
        fake._persist_before_selection_change.assert_called_once()
        self.assertEqual(fake.active_adapter, "keep-current-adapter")

    def test_published_record_load_is_cancelled_when_current_item_cannot_be_saved(self):
        fake = types.SimpleNamespace(
            active_content_label="Chapter notes",
            content_label=self._FakeVar("Chapter notes"),
            active_context={"programme": "school", "chapterId": "physics-25"},
            _persist_before_selection_change=mock.Mock(return_value=False),
            active_adapter="keep-current-adapter",
            record_source_var=self._FakeVar("Current record"),
        )
        studio.ContentStudio._load_published(fake)
        fake._persist_before_selection_change.assert_called_once()
        self.assertEqual(fake.active_adapter, "keep-current-adapter")
        self.assertEqual(fake.record_source_var.get(), "Current record")

    def test_close_can_be_cancelled_when_save_fails_and_user_chooses_to_keep_editing(self):
        fake = types.SimpleNamespace(
            active_content_label="Chapter notes",
            content_label=self._FakeVar("Chapter notes"),
            active_context={"programme": "school", "chapterId": "physics-25"},
            _persist_before_selection_change=mock.Mock(return_value=False),
            _stop_preview_server=mock.Mock(),
            destroy=mock.Mock(),
        )
        with mock.patch.object(studio.messagebox, "askyesno", create=True, return_value=False) as confirm:
            studio.ContentStudio._close(fake)
        fake._persist_before_selection_change.assert_called_once()
        confirm.assert_called_once()
        fake._stop_preview_server.assert_not_called()
        fake.destroy.assert_not_called()

    def test_close_offers_an_explicit_exit_when_final_save_cannot_be_verified(self):
        fake = types.SimpleNamespace(
            active_content_label="Chapter notes",
            content_label=self._FakeVar("Chapter notes"),
            active_context={"programme": "school", "chapterId": "physics-25"},
            _persist_before_selection_change=mock.Mock(return_value=False),
            _stop_preview_server=mock.Mock(),
            destroy=mock.Mock(),
        )
        with mock.patch.object(studio.messagebox, "askyesno", create=True, return_value=True):
            studio.ContentStudio._close(fake)
        fake._stop_preview_server.assert_called_once()
        fake.destroy.assert_called_once()

    def test_existing_autosaved_snapshot_is_accepted_after_a_transient_final_write_failure(self):
        data = {
            "id": "draft-already-autosaved",
            "contentType": "school-notes",
            "contentLabel": "Chapter notes",
            "title": "Chapter 25",
            "summary": "",
            "question": "",
            "body": "Saved lesson body",
            "fields": {},
            "context": {"programme": "school", "chapterId": "physics-25"},
            "dateInput": "",
            "dateSystem": "AD",
            "sourcePath": None,
            "updatedAt": "2026-12-22T05:00:00Z",
        }
        fake = types.SimpleNamespace(
            suppress_autosave=False,
            autosave_job=None,
            status=self._FakeVar(),
            current_id=data["id"],
            _draft_data=mock.Mock(return_value={**data, "updatedAt": "2026-12-22T05:01:00Z"}),
            _snapshot_matches_local_draft=mock.Mock(return_value=True),
        )
        with mock.patch.object(studio, "atomic_json", side_effect=OSError("temporary file lock")), \
             mock.patch.object(studio.messagebox, "showerror", create=True) as showerror:
            saved = studio.ContentStudio._persist_before_selection_change(
                fake,
                content_label="Chapter notes",
                context=data["context"],
            )
        self.assertTrue(saved)
        self.assertEqual(fake.current_id, data["id"])
        self.assertIn("already autosaved", fake.status.get())
        showerror.assert_not_called()

    def test_snapshot_matcher_verifies_the_exact_saved_item(self):
        data = {
            "id": "draft-exact-match",
            "contentType": "school-notes",
            "contentLabel": "Chapter notes",
            "title": "Chapter 25",
            "summary": "",
            "question": "",
            "body": "Original saved body",
            "fields": {"difficulty": "medium"},
            "context": {"programme": "school", "chapterId": "physics-25"},
            "dateInput": "",
            "dateSystem": "AD",
            "sourcePath": None,
        }
        fake = types.SimpleNamespace()
        with tempfile.TemporaryDirectory() as temp:
            with mock.patch.object(studio, "DRAFT_ROOT", Path(temp)):
                draft_path = Path(temp) / (data["id"] + ".json")
                draft_path.write_text(json.dumps(data), encoding="utf-8")
                self.assertTrue(studio.ContentStudio._snapshot_matches_local_draft(fake, data))
                changed = {**data, "body": "Different unsaved body"}
                self.assertFalse(studio.ContentStudio._snapshot_matches_local_draft(fake, changed))

    def test_invalid_json_text_can_be_saved_without_being_discarded(self):
        raw = '{"sections": [ { "questions": [ '
        fields, saved_text = studio.decode_structured_fields(raw, preserve_invalid=True)
        self.assertEqual(fields, {})
        self.assertEqual(saved_text, raw)
        with self.assertRaisesRegex(ValueError, "line 1"):
            studio.decode_structured_fields(raw)

    def test_valid_non_object_json_is_preserved_during_draft_editing(self):
        raw = '[{"question":"unfinished"}]'
        fields, saved_text = studio.decode_structured_fields(raw, preserve_invalid=True)
        self.assertEqual(fields, {})
        self.assertEqual(saved_text, raw)
        with self.assertRaisesRegex(ValueError, "JSON object"):
            studio.decode_structured_fields(raw)

    def test_structured_only_recovery_is_detected(self):
        self.assertTrue(studio.has_recoverable_draft_content({"title":"Model paper", "fields":{"sections":[{}]}}))
        self.assertTrue(studio.has_recoverable_draft_content({"fieldsText":"{ invalid"}))
        self.assertFalse(studio.has_recoverable_draft_content({"fields":{}, "body":"", "title":""}))

    def test_ui_hides_question_and_date_for_chapter_notes(self):
        flags = studio.content_type_ui_flags("school-notes")
        self.assertFalse(flags["show_prompt"])
        self.assertFalse(flags["show_date"])
        self.assertTrue(flags["show_curriculum_location"])

    def test_inline_media_controls_are_enabled_for_all_ordered_record_types(self):
        for kind in ("school-notes", "school-question", "school-numerical", "school-important", "school-assignment", "school-model-paper", "bachelor-resource", "notice", "result", "calendar-event"):
            with self.subTest(kind=kind):
                self.assertTrue(studio.content_type_ui_flags(kind)["show_media"])
        self.assertTrue(studio.content_type_ui_flags("school-assignment", {"subQuestions": [{"question":"Q"}]})["show_media"])

    def test_platform_content_hides_curriculum_selector(self):
        for kind in ("notice", "result", "calendar-event"):
            with self.subTest(kind=kind):
                self.assertFalse(studio.content_type_ui_flags(kind)["show_curriculum_location"])
        self.assertTrue(studio.content_type_ui_flags("bachelor-resource")["show_curriculum_location"])

    def test_ui_shows_question_only_for_question_like_types(self):
        for kind in ("school-question", "school-numerical", "school-important", "school-assignment"):
            with self.subTest(kind=kind):
                self.assertTrue(studio.content_type_ui_flags(kind)["show_prompt"])
                self.assertFalse(studio.content_type_ui_flags(kind)["show_date"])

    def test_ui_shows_date_only_for_platform_date_types(self):
        for kind in ("notice", "result", "calendar-event"):
            with self.subTest(kind=kind):
                self.assertFalse(studio.content_type_ui_flags(kind)["show_prompt"])
                self.assertTrue(studio.content_type_ui_flags(kind)["show_date"])


class StructuredContentRegressionTests(unittest.TestCase):
    def test_legacy_double_escaped_math_is_normalized(self):
        legacy = r"\\[ \text{Range}=\left\\{\frac12,\frac13,\frac14\right\\} \\]"
        expected = r"\[ \text{Range}=\left\{\frac12,\frac13,\frac14\right\} \]"
        self.assertEqual(studio.normalize_math_markdown(legacy), expected)

    def test_inline_legacy_math_is_normalized(self):
        legacy = r"\\( (1,\frac12)\\rightarrow(\frac12,1) \\)"
        expected = r"\( (1,\frac12)\rightarrow(\frac12,1) \)"
        self.assertEqual(studio.normalize_math_markdown(legacy), expected)

    def test_math_inside_code_fence_is_not_rewritten(self):
        source = "```tex\n" + r"\\[ x \\]" + "\n```"
        self.assertEqual(studio.normalize_math_markdown(source), source)

    def test_markdown_sections_create_nested_topic_and_subtopic_tree(self):
        source = "# Algebra\n\n## Functions\nIntro\n\n### Domain and range\nDefinition\n\n#### Range\nFormula\n\n### Inverse functions\nInverse definition"
        sections = studio.markdown_sections(source)
        self.assertEqual(len(sections), 1)
        self.assertEqual(sections[0]["heading"], "Functions")
        self.assertEqual(sections[0]["subsections"][0]["title"], "Domain and range")
        self.assertEqual(sections[0]["subsections"][0]["subsections"][0]["title"], "Range")
        self.assertEqual(sections[0]["subsections"][1]["title"], "Inverse functions")

    def test_bold_textbook_headings_create_a_nested_chapter_outline(self):
        source = (
            "Recent Trends in Physics & Seismology\n\n"
            "Introduction\n\n"
            "**25.1 Earthquake**\n\n"
            "**25.1.1 Introduction**\n"
            "An earthquake is sudden shaking.\n\n"
            "**25.1.2 Important Terms Related to Earthquakes**\n"
            "1. Focus or Hypocentre\n"
            "2. Epicentre\n\n"
            "**25.1.7 Seismic Waves**\n\n"
            "**1. Body Waves**\n\n"
            "**A. P-Waves**\n"
            "P-waves are longitudinal waves.\n\n"
            "**B. S-Waves**\n"
            "S-waves are transverse waves.\n\n"
            "**2. Surface Waves**\n\n"
            "**A. Love Waves**\n"
            "Love waves produce horizontal motion.\n\n"
            "**25.2 Gorkha Earthquake – 2015 (2072 B.S.)**\n"
            "The earthquake occurred in Nepal."
        )
        sections = studio.markdown_sections(source, "Recent Trends in Physics & Seismology")
        self.assertEqual([item["heading"] for item in sections], [
            "Introduction", "25.1 Earthquake", "25.2 Gorkha Earthquake – 2015 (2072 B.S.)"
        ])
        earthquake = sections[1]
        self.assertEqual(earthquake["subsections"][0]["title"], "25.1.1 Introduction")
        self.assertIn("An earthquake is sudden shaking.", earthquake["subsections"][0]["content"])
        self.assertEqual(earthquake["subsections"][1]["title"], "25.1.2 Important Terms Related to Earthquakes")
        seismic = next(item for item in earthquake["subsections"] if item["title"] == "25.1.7 Seismic Waves")
        self.assertEqual([item["title"] for item in seismic["subsections"]], ["1. Body Waves", "2. Surface Waves"])
        self.assertEqual([item["title"] for item in seismic["subsections"][0]["subsections"]], ["A. P-Waves", "B. S-Waves"])
        self.assertEqual([item["title"] for item in seismic["subsections"][1]["subsections"]], ["A. Love Waves"])

    def test_plain_scientific_notation_is_wrapped_without_changing_code_or_existing_math(self):
        source = (
            "One nanometer is equal to 10^-9 metre. A large value is 1.1 x 10^25.\n"
            "The speed relation is c=3×10^8.\n"
            + chr(96) + "10^-9" + chr(96) + " must remain code.\n"
            "$10^-9$ is already mathematics."
        )
        normalized = studio.normalize_math_markdown(source)
        self.assertIn(r"$10^{-9}$", normalized)
        self.assertIn(r"$1.1 \times 10^{25}$", normalized)
        self.assertIn(r"$c = 3 \times 10^{8}$", normalized)
        self.assertIn(chr(96) + "10^-9" + chr(96), normalized)
        self.assertIn("$10^-9$", normalized)


    def test_note_title_uses_canonical_chapter_and_selected_topic(self):
        draft = base_draft("school-notes", title="Chapter 1: Functions", summary="Functions notes",
                            context={"programme":"school","grade":"10","subjectId":"g10-optmath","chapterId":"g10-optmath-c01",
                                     "chapterTitle":"Algebra","topicTitle":"Functions","subtopicTitle":"Domain and range"},
                            question="", body="# Functions\n\n## Domain and range\nThe range is the set of second elements.")
        kind, row = studio.validate_draft(draft)
        self.assertEqual(kind, "notes")
        self.assertEqual(row["title"], "Algebra")
        self.assertEqual(row["topicTitle"], "Functions")
        self.assertEqual(row["subtopicTitle"], "Domain and range")
        self.assertEqual(row["contentSchemaVersion"], 2)
        self.assertEqual(row["outlinePath"], ["Algebra", "Functions", "Domain and range"])

    def test_chapter_notes_accepts_bulk_solved_qa_and_preserves_the_complete_document(self):
        body = (
            "# Fluid Statics and Dynamics\n\n"
            "## Bernoulli and Torricelli\n\n"
            "### Question 1: State Bernoulli's theorem.\n"
            "Answer: Total mechanical energy per unit volume remains constant along a streamline.\n\n"
            "### Question 2: Write Bernoulli's equation.\n"
            + "Answer:\n"
            + r"$P + \frac{1}{2}\rho v^2 + \rho gh = C$"
            + "\n\n### Question 3: Explain Torricelli's theorem.\n"
            "Solution: The speed of efflux is related to the height of the liquid column.\n\n"
            "### Question 4: Give one application.\n"
            "Answer: It estimates the speed of liquid leaving a small opening.\n\n"
            "This is a question bank and solved exercises may remain in the same Chapter Notes document."
        )
        kind, row = studio.validate_draft(base_draft("school-notes", question="", body=body))
        self.assertEqual(kind, "notes")
        self.assertEqual(row["lessonText"], body.strip())
        self.assertIn("### Question 4", row["lessonText"])
        self.assertIn(r"\rho gh", row["lessonText"])

    def test_bulk_qa_markdown_copy_and_chapter_notes_append_preserve_answers_and_latex(self):
        items = [{
            "number": "7",
            "question": "State Bernoulli's theorem.",
            "answer": r"The relation is $$P + \frac{1}{2}\rho v^2 + \rho gh = C$$.",
        }]
        markdown = studio.format_qa_items_as_markdown(items)
        self.assertIn("### Question 7", markdown)
        self.assertIn("**Answer:**", markdown)
        self.assertIn(r"\frac{1}{2}\rho", markdown)
        combined = studio.append_qa_markdown_to_notes("# Theory\n\nOriginal notes.", items)
        self.assertTrue(combined.startswith("# Theory\n\nOriginal notes."))
        self.assertIn("## Questions and Answers", combined)
        self.assertIn("The relation is", combined)
        self.assertIn("### Question 7", combined)

    def test_animated_gif_signature_is_accepted(self):
        with tempfile.TemporaryDirectory() as temp:
            gif = Path(temp) / "animation.gif"
            gif.write_bytes(b"GIF89a" + b"\x01\x00\x01\x00" + b"\x80\x00\x00" + b"\x00\x00\x00" + b"\xff\xff\xff" + b";" )
            studio.validate_image(gif)

    def test_mp4_and_webm_signatures_are_accepted(self):
        with tempfile.TemporaryDirectory() as temp:
            mp4 = Path(temp) / "clip.mp4"
            mp4.write_bytes(b"\x00\x00\x00\x18ftypisom" + b"\x00" * 40)
            studio.validate_video(mp4)
            webm = Path(temp) / "clip.webm"
            webm.write_bytes(b"\x1a\x45\xdf\xa3" + b"\x00" * 40)
            studio.validate_video(webm)

    def test_notice_defaults_to_public_everyone_and_accepts_audience_label(self):
        fields={"slug":"audience-test","category":"NEB Notices","publishedAtBS":"२०८३ मंसिर २७","publishedAtAD":"December 12, 2026","publishedAtISO":"2026-12-12T12:00:00+05:45","source":"NEB","audience":"students"}
        _kind,row=studio.validate_draft(base_draft("notice",fields=fields))
        self.assertEqual(row["audience"],"students")
        fields["audience"]="private-users-only"
        with self.assertRaisesRegex(ValueError,"Notice audience"):
            studio.validate_draft(base_draft("notice",fields=fields))

    def test_pdf_video_pptx_and_gif_asset_refs_are_recognized(self):
        body = (
            "![Diagram](/images/notes/10/math/ch1/diagram.gif)\n\n"
            "@[pdf](/documents/editor-content/reference.pdf|Reference PDF)\n\n"
            "@[video](/videos/editor-content/example.mp4|Example video)\n\n"
            "@[slides](/documents/editor-content/lesson-slides.pptx|Lesson slides)"
            "\n\n@[docx](/documents/editor-content/handout.docx|Handout)"
        )
        references = studio.referenced_public_assets({"body": body}, {})
        self.assertEqual(set(references), {
            "/images/notes/10/math/ch1/diagram.gif",
            "/documents/editor-content/reference.pdf",
            "/videos/editor-content/example.mp4",
            "/documents/editor-content/lesson-slides.pptx",
            "/documents/editor-content/handout.docx",
        })

    def test_json_export_detection_blocks_missing_media_bytes(self):
        self.assertTrue(studio.has_local_media_references("![Figure](/images/notes/10/math/c1/a.gif)"))
        self.assertTrue(studio.has_local_media_references("@[pdf](/documents/editor-content/book.pdf|Book)"))
        self.assertTrue(studio.has_local_media_references("@[video](/videos/editor-content/clip.mp4|Clip)"))
        self.assertFalse(studio.has_local_media_references("A text-only note with $x^2$."))

    def test_json_export_detection_blocks_media_in_nested_fields(self):
        draft = {
            "body": "Short text only.",
            "question": "Question with no attachment.",
            "fields": {"subQuestions": [
                {"question": "Part (a)", "fullSolution": "![Diagram](/images/notes/10/math/c1/a.gif)"},
                {"question": "Part (b)", "fullSolution": "@[pdf](/documents/editor-content/source.pdf|Source)"},
            ]},
        }
        self.assertTrue(studio.has_local_media_references(draft))

    def test_media_references_are_collected_from_all_nested_content_fields(self):
        draft = {
            "body": "Body video: @[video](/videos/editor-content/lesson.mp4|Lesson)",
            "fields": {"subQuestions": [{
                "fullSolution": "![Diagram](/images/notes/10/math/c1/diagram.gif)",
            }]},
        }
        refs = studio.referenced_public_assets(draft, {})
        self.assertEqual(set(refs), {
            "/videos/editor-content/lesson.mp4",
            "/images/notes/10/math/c1/diagram.gif",
        })

    def test_package_asset_placeholders_are_replaced_in_nested_fields(self):
        record = {
            "body": "Body text.",
            "fields": {"subQuestions": [{"fullSolution": "{{asset:diagram}}"}]},
        }
        replaced = studio.map_nested_strings(
            record,
            lambda value: value.replace("{{asset:diagram}}", "![Diagram](/images/notes/10/math/c1/diagram.svg)"),
        )
        self.assertIn("![Diagram](/images/notes/10/math/c1/diagram.svg)", replaced["fields"]["subQuestions"][0]["fullSolution"])

class ProtectedAutoMergeTests(unittest.TestCase):
    def test_auto_merge_refuses_to_queue_without_required_checks(self):
        response = mock.MagicMock()
        response.__enter__.return_value.read.return_value = b'{"required_status_checks": null}'
        with mock.patch.object(studio.urllib.request, "urlopen", return_value=response), \
             mock.patch.object(studio.shutil, "which", return_value="gh") as which, \
             mock.patch.object(studio.subprocess, "run") as run:
            result = studio.protected_auto_merge_status("token", 123, Path(tempfile.gettempdir()))
        self.assertIn("no required CI status checks", result)
        which.assert_not_called()
        run.assert_not_called()

    def test_auto_merge_requires_both_main_build_and_cloudflare_checks(self):
        response = mock.MagicMock()
        response.__enter__.return_value.read.return_value = b'{"required_status_checks":{"contexts":["Security, TypeScript & Cloudflare Pages Build"]}}'
        with mock.patch.object(studio.urllib.request, "urlopen", return_value=response), \
             mock.patch.object(studio.shutil, "which", return_value="gh") as which, \
             mock.patch.object(studio.subprocess, "run") as run:
            result = studio.protected_auto_merge_status("token", 123, Path(tempfile.gettempdir()))
        self.assertIn("Cloudflare Pages", result)
        self.assertIn("Missing required checks", result)
        which.assert_not_called()
        run.assert_not_called()

    def test_auto_merge_refuses_when_github_cli_is_unavailable(self):
        response = mock.MagicMock()
        response.__enter__.return_value.read.return_value = b'{"required_status_checks":{"contexts":["Security, TypeScript & Cloudflare Pages Build","Cloudflare Pages"]}}'
        with mock.patch.object(studio.urllib.request, "urlopen", return_value=response), \
             mock.patch.object(studio.shutil, "which", return_value=None), \
             mock.patch.object(studio.subprocess, "run") as run:
            result = studio.protected_auto_merge_status("token", 123, Path(tempfile.gettempdir()))
        self.assertIn("GitHub CLI is unavailable", result)
        run.assert_not_called()

    def test_auto_merge_uses_github_auto_mode_not_a_direct_merge(self):
        response = mock.MagicMock()
        response.__enter__.return_value.read.return_value = b'{"required_status_checks":{"contexts":["Security, TypeScript & Cloudflare Pages Build","Cloudflare Pages"]}}'
        completed = subprocess.CompletedProcess(args=["gh"], returncode=0, stdout="Auto-merge enabled", stderr="")
        with mock.patch.object(studio.urllib.request, "urlopen", return_value=response), \
             mock.patch.object(studio.shutil, "which", return_value="gh"), \
             mock.patch.object(studio.subprocess, "run", return_value=completed) as run:
            result = studio.protected_auto_merge_status("token", 123, Path(tempfile.gettempdir()))
        self.assertIn("GitHub auto-merge requested", result)
        args = run.call_args.args[0]
        self.assertIn("--auto", args)
        self.assertIn("--squash", args)
        self.assertNotIn("--admin", args)

class ConsolidationEnhancementTests(unittest.TestCase):
    def test_default_draft_root_uses_localappdata_content_studio_folder(self):
        # Do not read a real user's .studio-config.json or touch their drafts.
        with tempfile.TemporaryDirectory() as temp_dir:
            root = Path(temp_dir)
            isolated_config = root / ".studio-config.json"
            local_app_data = root / "AppData" / "Local"
            with mock.patch.object(studio, "CONFIG_PATH", isolated_config), \
                 mock.patch.dict("os.environ", {
                     "NEBNOTES_STUDIO_DRAFTS_DIR": "",
                     "LOCALAPPDATA": str(local_app_data),
                 }, clear=False):
                resolved = studio.resolve_draft_root()
        self.assertEqual(
            resolved,
            local_app_data / "NEBNotesNepal" / "ContentStudio" / "Drafts",
        )

    def test_legacy_draft_migration_copies_without_overwriting_or_deleting_sources(self):
        with tempfile.TemporaryDirectory() as temp_dir:
            root = Path(temp_dir)
            source = root / "legacy-editor" / "drafts"
            target = root / "AppData" / "NEBNotesNepal" / "ContentStudio" / "Drafts"
            source.mkdir(parents=True)
            target.mkdir(parents=True)

            (source / "new-lesson.json").write_text('{"id":"new-lesson"}', encoding="utf-8")
            (source / "same.json").write_text('{"id":"same"}', encoding="utf-8")
            (target / "same.json").write_text('{"id":"same"}', encoding="utf-8")
            (source / "conflict.json").write_text('{"id":"legacy"}', encoding="utf-8")
            (target / "conflict.json").write_text('{"id":"current"}', encoding="utf-8")

            result = studio.migrate_legacy_drafts(target, (source,))

            self.assertEqual(result, {"copied": 2, "unchanged": 1, "conflicts": 1})
            self.assertEqual(
                (target / "new-lesson.json").read_text(encoding="utf-8"),
                '{"id":"new-lesson"}',
            )
            self.assertEqual(
                (target / "conflict.json").read_text(encoding="utf-8"),
                '{"id":"current"}',
            )
            preserved_conflict = (
                target / "Legacy Imports" / "legacy-editor" / "conflict.json"
            )
            self.assertEqual(
                preserved_conflict.read_text(encoding="utf-8"),
                '{"id":"legacy"}',
            )
            self.assertTrue((source / "new-lesson.json").is_file())
            self.assertTrue((source / "same.json").is_file())
            self.assertTrue((source / "conflict.json").is_file())

    def test_admin_panel_payload_maps_school_note_and_notice(self):
        note = base_draft("school-notes", title="Laws of Motion", summary="Summary", body="Body text")
        bundle = studio.build_admin_panel_payload(note)
        self.assertEqual(bundle["payload"]["contentType"], "note")
        self.assertEqual(bundle["payload"]["destinationType"], "chapter")
        self.assertEqual(bundle["payload"]["destinationId"], "g12-phy-c01")
        self.assertEqual(bundle["payload"]["status"], "draft")
        instructions = studio.build_admin_import_instructions(bundle)
        self.assertIn("SchoolContentManager", instructions)
        self.assertIn("g12-phy-c01", instructions)

        notice = base_draft("notice", title="Exam Routine", body="Starts Sunday", context={"programme": "platform"})
        notice_bundle = studio.build_admin_panel_payload(notice)
        self.assertEqual(notice_bundle["payload"]["contentType"], "notice")
        self.assertEqual(notice_bundle["payload"]["destinationType"], "notices")
        self.assertEqual(notice_bundle["payload"]["destinationId"], "notice-board")

    def test_starter_templates_present(self):
        self.assertTrue(studio.TEMPLATES_DIR.is_dir())
        self.assertGreaterEqual(len(list(studio.TEMPLATES_DIR.glob("*.md"))), 20)


class BulkQAPublishPreflightTests(unittest.TestCase):
    def build_items(self):
        context = {
            "programme": "school",
            "grade": "12",
            "stream": "science",
            "subjectId": "g12-sci-physics",
            "subjectName": "Physics",
            "chapterId": "g12-phy-c25",
            "chapterTitle": "Periodic Motion",
            "label": "Grade 12 · Physics · Periodic Motion",
        }
        return studio.build_school_qa_drafts(
            [
                {"number": "1", "question": "Define amplitude.", "answer": "Maximum displacement."},
                {"number": "2", "question": "Define time period.", "answer": "Time for one oscillation."},
            ],
            context,
            content_label="Long answer question",
            content_type="school-question",
            base_fields={"type": "la", "marks": 5},
        )

    def test_mixed_chapter_batch_is_refused_before_github_auth(self):
        drafts = self.build_items()
        drafts[1]["context"] = dict(drafts[1]["context"], chapterId="g12-phy-c24")
        with mock.patch.object(studio, "get_github_token") as auth:
            with self.assertRaisesRegex(ValueError, "exactly the same"):
                studio.publish_drafts_batch(drafts, Path(tempfile.gettempdir()))
        auth.assert_not_called()

    def test_mcq_batch_is_refused_before_github_auth(self):
        draft = self.build_items()[0]
        draft["contentType"] = "school-mcq-draft"
        with mock.patch.object(studio, "get_github_token") as auth:
            with self.assertRaisesRegex(ValueError, "MCQs use the separate MCQ manager"):
                studio.publish_drafts_batch([draft], Path(tempfile.gettempdir()))
        auth.assert_not_called()

    def test_batch_requires_unique_studio_qa_ids(self):
        drafts = self.build_items()
        drafts[1]["id"] = drafts[0]["id"]
        with mock.patch.object(studio, "get_github_token") as auth:
            with self.assertRaisesRegex(ValueError, "invalid or duplicated"):
                studio.publish_drafts_batch(drafts, Path(tempfile.gettempdir()))
        auth.assert_not_called()


if __name__ == "__main__":
    unittest.main(verbosity=2)


class VisualContentOrderRoundTripTests(unittest.TestCase):
    """Opening the visual tab alone must not rewrite authored Markdown."""

    class FakeText:
        def __init__(self, value):
            self.value=value
        def get(self, *_args):
            return self.value
        def delete(self, *_args):
            self.value=""
        def insert(self, _index, value):
            self.value=value

    class FakeBlockEditor:
        def __init__(self):
            self.blocks=[]
        def load_from_markdown(self, markdown):
            self.blocks=[{"type":"paragraph","text":markdown}]
        def _commit_current_detail(self, silent=False):
            return None
        def to_markdown(self):
            return "edited Markdown from visual blocks"

    def build_fake(self, original):
        blocks_tab=object()
        source_tab=object()
        state={"selected":blocks_tab}
        tabs=types.SimpleNamespace(
            select=lambda: state["selected"],
            nametowidget=lambda _selected: state["selected"],
        )
        fake=types.SimpleNamespace(
            _syncing_editor=False,
            editor_tabs=tabs,
            blocks_tab=blocks_tab,
            source_tab=source_tab,
            block_editor=self.FakeBlockEditor(),
            body=self.FakeText(original),
        )
        return fake,state,source_tab

    def test_opening_and_closing_visual_tab_preserves_exact_markdown(self):
        original="# Chapter 25\\n\\n25.1 Earthquake\\n\\nA sentence with $v=f\\lambda$.\\n"
        fake,state,source_tab=self.build_fake(original)
        studio.ContentStudio._on_editor_tab_changed(fake)
        state["selected"]=source_tab
        studio.ContentStudio._on_editor_tab_changed(fake)
        self.assertEqual(fake.body.value,original)

    def test_actual_visual_block_edits_are_serialized_back_to_markdown(self):
        fake,state,source_tab=self.build_fake("# Original heading\\n\\nOriginal text")
        studio.ContentStudio._on_editor_tab_changed(fake)
        fake.block_editor.blocks.append({"type":"heading","text":"Added section","level":2})
        state["selected"]=source_tab
        studio.ContentStudio._on_editor_tab_changed(fake)
        self.assertEqual(fake.body.value,"edited Markdown from visual blocks")

