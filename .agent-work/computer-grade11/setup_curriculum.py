import os
import sys
import pypdf

sys.stdout.reconfigure(encoding='utf-8')

# 1. Update grade11ScienceCurriculum.ts
with open('shared/data/grade11ScienceCurriculum.ts', 'r', encoding='utf-8') as f:
    sci_text = f.read()

if 'CANONICAL_GRADE11_COMPUTER_SUBJECT' not in sci_text:
    import_str = "import { CANONICAL_GRADE11_COMPUTER_SUBJECT, GRADE11_COMPUTER_CHAPTERS } from './grade11ComputerChapters';\n"
    sci_text = import_str + sci_text

    start_subj = sci_text.find("id: 'g11-sci-cs',")
    subj_block_start = sci_text.rfind('{', 0, start_subj)
    subj_block_end = sci_text.find('},', start_subj) + 2
    sci_text = sci_text[:subj_block_start] + 'CANONICAL_GRADE11_COMPUTER_SUBJECT,' + sci_text[subj_block_end:]

    marker = '// COMPUTER SCIENCE (Major Units)'
    idx = sci_text.find(marker)
    next_marker = '// ENVIRONMENT SCIENCE'
    idx2 = sci_text.find(next_marker)
    assert idx != -1 and idx2 != -1, "Markers not found in science curriculum"

    replacement = "// COMPUTER SCIENCE (All 8 Complete Units)\n  ...GRADE11_COMPUTER_CHAPTERS,\n\n  "
    sci_text = sci_text[:idx] + replacement + sci_text[idx2:]

    with open('shared/data/grade11ScienceCurriculum.ts', 'w', encoding='utf-8') as f:
        f.write(sci_text)
    print("Updated grade11ScienceCurriculum.ts successfully.")

# 2. Update grade11ManagementCurriculum.ts
with open('shared/data/grade11ManagementCurriculum.ts', 'r', encoding='utf-8') as f:
    mgmt_text = f.read()

if 'CANONICAL_GRADE11_COMPUTER_SUBJECT' not in mgmt_text:
    import_str = "import { CANONICAL_GRADE11_COMPUTER_SUBJECT } from './grade11ComputerChapters';\n"
    mgmt_text = import_str + mgmt_text

    target = "    totalChapters: 10,\n    availableResourcesCount: 22,\n  },\n];"
    replacement = """    totalChapters: 10,
    availableResourcesCount: 22,
  },
  CANONICAL_GRADE11_COMPUTER_SUBJECT,
];"""
    assert target in mgmt_text, "Target not found in management curriculum"
    mgmt_text = mgmt_text.replace(target, replacement, 1)

    with open('shared/data/grade11ManagementCurriculum.ts', 'w', encoding='utf-8') as f:
        f.write(mgmt_text)
    print("Updated grade11ManagementCurriculum.ts successfully.")

# 3. Update curriculum.ts
with open('shared/data/curriculum.ts', 'r', encoding='utf-8') as f:
    curr_text = f.read()

if 'GRADE11_COMPUTER_CHAPTERS' not in curr_text:
    export_line = "export { CANONICAL_GRADE11_COMPUTER_SUBJECT, GRADE11_COMPUTER_CHAPTERS, GRADE11_COMPUTER_UNITS_META, getGrade11ComputerUnitMeta, getGrade11ComputerChapterId } from './grade11ComputerChapters';\n"
    idx_exp = curr_text.find("export const STREAMS")
    curr_text = curr_text[:idx_exp] + export_line + curr_text[idx_exp:]

    subj_start = curr_text.find("export const SUBJECTS: Subject[] = [")
    subj_end = curr_text.find("];", subj_start) + 2

    subjects_replacement = """const RAW_SUBJECTS: Subject[] = [
  ...GRADE12_SCIENCE_SUBJECTS,
  ...GRADE12_MANAGEMENT_SUBJECTS,
  ...GRADE11_SCIENCE_SUBJECTS,
  ...GRADE11_MANAGEMENT_SUBJECTS,
  ...SEE_GRADE10_SUBJECTS,
  ...BASIC_SECONDARY_SUBJECTS,
];

export const SUBJECTS: Subject[] = RAW_SUBJECTS.filter(
  (s, idx, self) => self.findIndex((item) => item.id === s.id) === idx
);"""

    curr_text = curr_text[:subj_start] + subjects_replacement + curr_text[subj_end:]

    chap_start = curr_text.find("export const CHAPTERS: Chapter[] = [")
    chap_end = curr_text.find("];", chap_start) + 2

    chapters_replacement = """const RAW_CHAPTERS: Chapter[] = [
  ...GRADE12_SCIENCE_CHAPTERS,
  ...GRADE12_MANAGEMENT_CHAPTERS,
  ...GRADE11_SCIENCE_CHAPTERS,
  ...GRADE11_ENGLISH_CHAPTERS,
  ...GRADE12_ENGLISH_CHAPTERS,
  ...GRADE11_NEPALI_CHAPTERS,
  ...GRADE12_NEPALI_CHAPTERS,
  ...GRADE11_MANAGEMENT_CHAPTERS,
  ...SEE_GRADE10_CHAPTERS,
  ...BASIC_SECONDARY_CHAPTERS,
];

export const CHAPTERS: Chapter[] = RAW_CHAPTERS.filter(
  (c, idx, self) => self.findIndex((item) => item.id === c.id && item.subjectId === c.subjectId) === idx
);"""

    curr_text = curr_text[:chap_start] + chapters_replacement + curr_text[chap_end:]

    with open('shared/data/curriculum.ts', 'w', encoding='utf-8') as f:
        f.write(curr_text)
    print("Updated curriculum.ts successfully.")

# 4. Extract PDF text for all units
PDF_PATH = r"C:/Users/thisi/.gemini/antigravity/brain/781bab63-cb45-4e8e-ac60-9ac3f6628a84/.user_uploaded/media_1793443150093_54ee0c94.pdf"
OUT_DIR = r"C:/Krishna/EduAPP/.agent-work/computer-grade11"

UNITS = [
    ("curriculum_cdc", 0, 4),
    ("toc", 5, 7),
    ("unit_01_computer_system", 8, 66),
    ("unit_02_number_system_boolean", 67, 102),
    ("unit_03_software_os", 103, 160),
    ("unit_04_application_package", 161, 249),
    ("unit_05_programming_c", 250, 357),
    ("unit_06_web_technology", 358, 420),
    ("unit_07_multimedia", 421, 429),
    ("unit_08_information_security", 430, 453),
    ("glossary_backmatter", 454, 472),
]

reader = pypdf.PdfReader(PDF_PATH)
os.makedirs(OUT_DIR, exist_ok=True)

for name, start, end in UNITS:
    out_file = os.path.join(OUT_DIR, f"{name}.txt")
    if not os.path.exists(out_file) or os.path.getsize(out_file) == 0:
        print(f"Extracting {name}...")
        with open(out_file, "w", encoding="utf-8") as f:
            for p in range(start, end + 1):
                text = reader.pages[p].extract_text()
                f.write(f"\n--- [PDF PAGE {p} / PRINTED PAGE ~{p-7}] ---\n")
                f.write(text or "")
        print(f"Saved {out_file} ({os.path.getsize(out_file)} bytes)")
    else:
        print(f"Already extracted: {out_file}")

print("Curriculum setup and text extraction complete.")
