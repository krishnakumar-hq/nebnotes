"""Regression checks for the shared lesson layout used by Python Studio preview.

The Studio previews the website itself. These assertions protect the shared CSS
contract so content publishing cannot silently regress to narrow tables or
non-centred inline lesson images.
"""
from pathlib import Path
import unittest


REPOSITORY_ROOT = Path(__file__).resolve().parents[3]
GLOBAL_STYLES = REPOSITORY_ROOT / "web" / "app" / "globals.css"


class LessonPreviewLayoutContractTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.styles = GLOBAL_STYLES.read_text(encoding="utf-8")

    def test_academic_reader_uses_available_width(self):
        self.assertIn(
            ".academic-reading :is(.math-content, .prose, .lesson-content) { width: 100%; max-width: none; }",
            self.styles,
        )
        self.assertIn(
            ".academic-reading .math-content :is(p, li, h1, h2, h3, h4, h5, h6, blockquote, pre, ul, ol) { max-width: 92ch; }",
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

    def test_markdown_images_are_centred_and_responsive(self):
        self.assertIn(
            ".academic-reading .math-content img { display: block; height: auto; max-width: 100%; margin-inline: auto; object-fit: contain; }",
            self.styles,
        )


if __name__ == "__main__":
    unittest.main()
