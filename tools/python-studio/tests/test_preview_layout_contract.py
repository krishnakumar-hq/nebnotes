"""Regression checks for the shared full-width lesson layout.

Python Studio previews the real website. These tests guard the shared CSS
contract for paragraphs, equations, code, figures, images, diagrams and tables
so future published course content keeps the same responsive reading width.
"""
from pathlib import Path
import unittest


REPOSITORY_ROOT = Path(__file__).resolve().parents[3]
GLOBAL_STYLES = REPOSITORY_ROOT / "web" / "app" / "globals.css"


class LessonPreviewLayoutContractTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.styles = GLOBAL_STYLES.read_text(encoding="utf-8")

    def test_academic_reader_shell_and_nested_containers_are_fluid(self):
        self.assertIn(
            ".academic-reading > div {\n  width: 100%;\n  max-width: none;",
            self.styles,
        )
        self.assertIn(
            ".academic-reading :is(.max-w-md, .max-w-lg, .max-w-xl, .max-w-2xl, .max-w-3xl, .max-w-4xl, .max-w-5xl, .max-w-6xl, .max-w-7xl) {",
            self.styles,
        )
        self.assertNotIn(".academic-reading > div { width: 100%; max-width: 88rem;", self.styles)
        self.assertNotIn(".academic-reading .math-content :is(p, li, h1, h2, h3, h4, h5, h6, blockquote, pre, ul, ol) { max-width: 92ch; }", self.styles)

    def test_paragraphs_headings_lists_and_callouts_use_full_width(self):
        self.assertIn(
            ".academic-reading :is(p, li, h1, h2, h3, h4, h5, h6, blockquote, ul, ol) {\n  width: 100%;\n  max-width: none;",
            self.styles,
        )
        self.assertIn(
            ".academic-reading .math-content :is(p, li, h1, h2, h3, h4, h5, h6, blockquote, pre, ul, ol, .lesson-paragraph, .lesson-heading) {",
            self.styles,
        )

    def test_equations_code_figures_images_and_diagrams_use_full_width(self):
        self.assertIn(
            ".academic-reading :is(table, pre, figure, img, video, iframe, svg:not([class*=\"lucide\"]), .overflow-x-auto, .lesson-code-block, .lesson-table-wrap, .katex-display, .math-display-wrapper) {",
            self.styles,
        )
        self.assertIn(".academic-reading svg:not([class*=\"lucide\"]) {", self.styles)
        self.assertIn(
            ".academic-reading .grid {\n  grid-template-columns: minmax(0, 1fr);\n  min-width: 0;",
            self.styles,
        )
        self.assertIn(".academic-reading .grid > * { min-width: 0; width: 100%; max-width: 100%; }", self.styles)
        self.assertIn(".academic-reading .flex:has(> * svg:not([class*=\"lucide\"])) {", self.styles)
        self.assertIn('.academic-reading [class*="max-w-["] {', self.styles)
        self.assertIn(".academic-reading video {", self.styles)
        self.assertIn("grid-template-columns: minmax(0, 1fr);", self.styles)
        self.assertIn("max-height: none;", self.styles)
        self.assertIn(".academic-reading :is(pre, .lesson-code-block, .overflow-x-auto) {", self.styles)
        self.assertIn(".academic-reading .katex-display { width: 100%; max-width: 100%; }", self.styles)

    def test_bachelor_resource_articles_are_not_narrowed(self):
        self.assertIn(
            ".academic-reading article[id^=\"resource-\"] { width: 100%; max-width: none; min-width: 0; }",
            self.styles,
        )
        self.assertIn(
            ".academic-reading article[id^=\"resource-\"] :is(figure, img, video, iframe, svg[role=\"img\"], table, pre, .overflow-x-auto) {",
            self.styles,
        )

    def test_markdown_tables_do_not_keep_a_wide_minimum(self):
        self.assertIn(
            ".math-content .lesson-table { width: 100%; min-width: 0; border-collapse: collapse; }",
            self.styles,
        )
        self.assertNotIn("min-width: 26rem", self.styles)

    def test_phone_tables_use_wrapping_fixed_columns(self):
        self.assertIn("@media (max-width: 640px)", self.styles)
        self.assertIn(".academic-reading .math-content .lesson-table {", self.styles)
        self.assertIn("table-layout: fixed;", self.styles)
        self.assertIn("overflow-wrap: anywhere;", self.styles)

    def test_markdown_images_are_full_width_and_responsive(self):
        self.assertIn(
            ".academic-reading :is(figure img, img) {\n  display: block;\n  width: 100%;",
            self.styles,
        )


if __name__ == "__main__":
    unittest.main()
