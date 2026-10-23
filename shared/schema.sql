-- ==============================================================================
-- NEB Notes Nepal Database Schema Architecture
-- Conforming to National Curriculum Framework (NCF) 2076 &
-- Secondary Education Curriculum 2078-2083 (CDC / NEB Nepal)
-- Target: PostgreSQL / Supabase
-- ==============================================================================

-- Drop existing tables in reverse dependency order if migrating
-- DROP TABLE IF EXISTS solutions CASCADE;
-- DROP TABLE IF EXISTS questions CASCADE;
-- DROP TABLE IF EXISTS resource_documents CASCADE;
-- DROP TABLE IF EXISTS unit_chapters CASCADE;
-- DROP TABLE IF EXISTS subjects CASCADE;
-- DROP TABLE IF EXISTS streams CASCADE;
-- DROP TABLE IF EXISTS grades CASCADE;

-- 1. GRADES TABLE (Grades 6 to 12)
CREATE TABLE IF NOT EXISTS grades (
    id VARCHAR(32) PRIMARY KEY,
    grade_number INT NOT NULL UNIQUE CHECK (grade_number BETWEEN 6 AND 12),
    level VARCHAR(64) NOT NULL CHECK (level IN ('Basic Level Third Stage', 'Secondary Level Single Track', 'Secondary Level NEB')),
    exam_board VARCHAR(16) CHECK (exam_board IN ('BLE', 'SEE', 'NEB')),
    description TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. STREAMS TABLE
CREATE TABLE IF NOT EXISTS streams (
    id VARCHAR(32) PRIMARY KEY,
    name VARCHAR(64) NOT NULL UNIQUE,
    slug VARCHAR(32) NOT NULL UNIQUE,
    description TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. SUBJECTS TABLE (Official CDC & NEB Curriculum Codes)
CREATE TABLE IF NOT EXISTS subjects (
    id VARCHAR(64) PRIMARY KEY,
    grade_id VARCHAR(32) NOT NULL REFERENCES grades(id) ON DELETE CASCADE,
    stream_id VARCHAR(32) REFERENCES streams(id) ON DELETE SET NULL,
    name VARCHAR(128) NOT NULL,
    nepali_name VARCHAR(128) NOT NULL,
    neb_subject_code VARCHAR(16),     -- e.g. '0011', '0031', '1011', '3011', '2011', '4011', '4271', '1031', '3031', '2151', '4051', '4171', '3071', '4391', '3051'
    cdc_curriculum_code VARCHAR(32),  -- e.g. 'Eng. 003', 'Phy. 101', 'Mat. 401', 'Bmt. 405'
    is_compulsory BOOLEAN NOT NULL DEFAULT true,
    credit_hours INT NOT NULL CHECK (credit_hours IN (2, 3, 4, 5)),
    working_hours INT NOT NULL DEFAULT 160 CHECK (working_hours IN (64, 96, 128, 160)),
    theory_marks INT NOT NULL DEFAULT 75 CHECK (theory_marks IN (40, 50, 75, 100)),
    practical_marks INT NOT NULL DEFAULT 25 CHECK (practical_marks IN (0, 25, 50, 60)),
    description TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. UNIT & CHAPTERS TABLE
CREATE TABLE IF NOT EXISTS unit_chapters (
    id VARCHAR(64) PRIMARY KEY,
    subject_id VARCHAR(64) NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
    unit_number INT NOT NULL,
    chapter_number INT NOT NULL,
    title VARCHAR(255) NOT NULL,
    nepali_title VARCHAR(255),
    working_hours INT DEFAULT 8,
    summary_notes JSONB DEFAULT '{}'::jsonb,  -- Structured AST representation of chapter notes
    formula_sheet JSONB DEFAULT '[]'::jsonb,  -- Array of { name, latex, explanation, units }
    key_definitions JSONB DEFAULT '[]'::jsonb, -- Array of { term, nepaliTerm, definition }
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. RESOURCE DOCUMENTS TABLE (Textbook Exercises, Model Papers, Past Papers)
CREATE TABLE IF NOT EXISTS resource_documents (
    id VARCHAR(64) PRIMARY KEY,
    chapter_id VARCHAR(64) REFERENCES unit_chapters(id) ON DELETE CASCADE,
    subject_id VARCHAR(64) NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    document_type VARCHAR(32) NOT NULL CHECK (document_type IN ('textbook_exercise', 'model_paper', 'past_paper', 'quick_revision', 'lab_manual')),
    year INT CHECK (year >= 2070 AND year <= 2090),
    source_url TEXT,
    is_verified BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. QUESTIONS TABLE (Granular Subquestions with Cognitive Levels)
CREATE TABLE IF NOT EXISTS questions (
    id VARCHAR(64) PRIMARY KEY,
    chapter_id VARCHAR(64) NOT NULL REFERENCES unit_chapters(id) ON DELETE CASCADE,
    resource_document_id VARCHAR(64) REFERENCES resource_documents(id) ON DELETE SET NULL,
    sub_question_label VARCHAR(32), -- e.g. '(a)', '(b)', 'i)', 'ii)'
    question_text TEXT NOT NULL,
    nepali_text TEXT,
    marks INT NOT NULL CHECK (marks > 0),
    question_type VARCHAR(32) NOT NULL CHECK (question_type IN (
        'MCQ', 'VSA', 'SA', 'LA', 'Numerical', 'Proof_Derivation', 
        'Diagram', 'FillInTheBlank', 'TrueFalse', 'AssertionReason'
    )),
    cognitive_level VARCHAR(32) NOT NULL CHECK (cognitive_level IN (
        'Knowledge', 'Understanding', 'Application', 'Higher_Ability'
    )),
    order_index INT NOT NULL DEFAULT 1,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. SOLUTIONS TABLE (Textbook-Quality Structured Solutions)
CREATE TABLE IF NOT EXISTS solutions (
    id VARCHAR(64) PRIMARY KEY,
    question_id VARCHAR(64) NOT NULL UNIQUE REFERENCES questions(id) ON DELETE CASCADE,
    template_type VARCHAR(32) NOT NULL CHECK (template_type IN (
        'standard', 'math_step_by_step', 'physics_numerical', 
        'accounting_journal_ledger', 'science_diagram_labeled', 'nepali_literature_bhavartha'
    )),
    final_answer TEXT NOT NULL,
    steps JSONB NOT NULL DEFAULT '[]'::jsonb,               -- Array of { stepNumber, title, content, mathFormula }
    accounting_tables JSONB DEFAULT '[]'::jsonb,          -- Array of { date, particulars, lf, debit, credit }
    diagram_url TEXT,
    verified_by_teacher BOOLEAN NOT NULL DEFAULT false,
    verified_by_teacher_name VARCHAR(128),
    marking_rubric JSONB DEFAULT '[]'::jsonb,              -- Array of { criterion, marksAllocated }
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- INDEXES FOR HIGH-THROUGHPUT RETRIEVAL
CREATE INDEX IF NOT EXISTS idx_subjects_grade ON subjects(grade_id);
CREATE INDEX IF NOT EXISTS idx_subjects_stream ON subjects(stream_id);
CREATE INDEX IF NOT EXISTS idx_subjects_neb_code ON subjects(neb_subject_code);
CREATE INDEX IF NOT EXISTS idx_unit_chapters_subject ON unit_chapters(subject_id);
CREATE INDEX IF NOT EXISTS idx_resource_docs_chapter ON resource_documents(chapter_id);
CREATE INDEX IF NOT EXISTS idx_resource_docs_subject ON resource_documents(subject_id);
CREATE INDEX IF NOT EXISTS idx_questions_chapter ON questions(chapter_id);
CREATE INDEX IF NOT EXISTS idx_questions_doc ON questions(resource_document_id);
CREATE INDEX IF NOT EXISTS idx_questions_type ON questions(question_type);
CREATE INDEX IF NOT EXISTS idx_questions_cognitive ON questions(cognitive_level);
CREATE INDEX IF NOT EXISTS idx_solutions_question ON solutions(question_id);

-- SEED FOUNDATIONAL GRADES & STREAMS
INSERT INTO grades (id, grade_number, level, exam_board, description) VALUES
('grade-6', 6, 'Basic Level Third Stage', NULL, 'Class 6 Foundation Level (CDC Curriculum)'),
('grade-7', 7, 'Basic Level Third Stage', NULL, 'Class 7 Intermediate Basic Level (CDC Curriculum)'),
('grade-8', 8, 'Basic Level Third Stage', 'BLE', 'Class 8 Basic Level Examination (BLE Board)'),
('grade-9', 9, 'Secondary Level Single Track', NULL, 'Class 9 Secondary Single Track Foundation'),
('grade-10', 10, 'Secondary Level Single Track', 'SEE', 'Class 10 Secondary Education Examination (SEE Board)'),
('grade-11', 11, 'Secondary Level NEB', 'NEB', 'Class 11 Higher Secondary School Leaving Level (NEB)'),
('grade-12', 12, 'Secondary Level NEB', 'NEB', 'Class 12 Higher Secondary Final Graduation Level (NEB)')
ON CONFLICT (id) DO NOTHING;

INSERT INTO streams (id, name, slug, description) VALUES
('stream-general', 'General Compulsory', 'general', 'Core compulsory subjects across basic and secondary levels'),
('stream-science', 'Science', 'science', 'Physics, Chemistry, Biology, Mathematics & Computer Science'),
('stream-management', 'Management', 'management', 'Accountancy, Economics, Business Studies, Business Math & Finance'),
('stream-optional', 'Optional Electives', 'optional', 'Optional Math, Environment Science, Economics for Grades 9-10'),
('stream-technical', 'Technical & Vocational', 'technical', 'Agriculture, Electrical, Civil & Computer Engineering tracks'),
('stream-sanskrit', 'Sanskrit & Traditional', 'sanskrit', 'Traditional Sanskrit, Karmakanda, and Veda study tracks')
ON CONFLICT (id) DO NOTHING;
