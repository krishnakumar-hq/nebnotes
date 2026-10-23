-- NEB Notes Nepal: Complete PostgreSQL Schema with Supabase Row Level Security (RLS)

-- 1. ENUMS
CREATE TYPE user_role AS ENUM ('student', 'teacher', 'contributor', 'editor', 'admin');
CREATE TYPE resource_status AS ENUM ('draft', 'needs_review', 'verified', 'published', 'rejected', 'needs_correction');
CREATE TYPE question_type AS ENUM ('vsa', 'sa', 'la', 'conceptual', 'numerical', 'derivation', 'mcq', 'definition', 'diagram');
CREATE TYPE license_type AS ENUM ('public_curriculum', 'open_educational', 'permission_granted', 'citation_only');

-- 2. USERS & PROFILES
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  role user_role DEFAULT 'student'::user_role NOT NULL,
  target_grade TEXT DEFAULT '12' NOT NULL,
  target_stream TEXT DEFAULT 'science',
  avatar_url TEXT,
  daily_goal_minutes INT DEFAULT 45,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 3. CURRICULUM HIERARCHY
CREATE TABLE IF NOT EXISTS public.subjects (
  id TEXT PRIMARY KEY,
  code TEXT NOT NULL,
  name TEXT NOT NULL,
  nepali_name TEXT NOT NULL,
  grade TEXT NOT NULL,
  stream TEXT,
  category TEXT NOT NULL,
  description TEXT,
  credit_hours INT DEFAULT 4 NOT NULL,
  icon_name TEXT DEFAULT 'BookOpen',
  color_scheme TEXT DEFAULT 'teal',
  total_chapters INT DEFAULT 15 NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE TABLE IF NOT EXISTS public.chapters (
  id TEXT PRIMARY KEY,
  subject_id TEXT REFERENCES public.subjects(id) ON DELETE CASCADE NOT NULL,
  number INT NOT NULL,
  title TEXT NOT NULL,
  nepali_title TEXT NOT NULL,
  description TEXT,
  topics JSONB DEFAULT '[]'::jsonb NOT NULL,
  key_formulas JSONB DEFAULT '[]'::jsonb,
  estimated_study_time_minutes INT DEFAULT 60 NOT NULL,
  exam_weightage_marks INT DEFAULT 5,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 4. SOURCES & PROVENANCE
CREATE TABLE IF NOT EXISTS public.sources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  url TEXT NOT NULL,
  publisher TEXT,
  license license_type DEFAULT 'public_curriculum'::license_type NOT NULL,
  retrieved_at DATE NOT NULL DEFAULT CURRENT_DATE,
  citation_notes TEXT,
  verified_by TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 5. CHAPTER NOTES & EDUCATIONAL RESOURCES
CREATE TABLE IF NOT EXISTS public.chapter_notes (
  id TEXT PRIMARY KEY,
  chapter_id TEXT REFERENCES public.chapters(id) ON DELETE CASCADE NOT NULL,
  subject_id TEXT REFERENCES public.subjects(id) ON DELETE CASCADE NOT NULL,
  grade TEXT NOT NULL,
  stream TEXT,
  title TEXT NOT NULL,
  summary TEXT NOT NULL,
  introduction TEXT NOT NULL,
  sections JSONB NOT NULL,
  definitions JSONB DEFAULT '[]'::jsonb NOT NULL,
  formulas JSONB DEFAULT '[]'::jsonb NOT NULL,
  step_by_step_examples JSONB DEFAULT '[]'::jsonb NOT NULL,
  quick_revision_points JSONB DEFAULT '[]'::jsonb NOT NULL,
  common_mistakes JSONB DEFAULT '[]'::jsonb NOT NULL,
  key_glossary JSONB DEFAULT '[]'::jsonb NOT NULL,
  status resource_status DEFAULT 'draft'::resource_status NOT NULL,
  version INT DEFAULT 1 NOT NULL,
  author_id UUID REFERENCES public.profiles(id),
  author_name TEXT NOT NULL,
  verified_by TEXT,
  verified_at TIMESTAMPTZ,
  read_time_minutes INT DEFAULT 15 NOT NULL,
  view_count INT DEFAULT 0 NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 6. SOLVED QUESTIONS
CREATE TABLE IF NOT EXISTS public.solved_questions (
  id TEXT PRIMARY KEY,
  chapter_id TEXT REFERENCES public.chapters(id) ON DELETE CASCADE NOT NULL,
  subject_id TEXT REFERENCES public.subjects(id) ON DELETE CASCADE NOT NULL,
  grade TEXT NOT NULL,
  stream TEXT,
  type question_type NOT NULL,
  question_text TEXT NOT NULL,
  marks INT DEFAULT 4 NOT NULL,
  difficulty TEXT DEFAULT 'medium' NOT NULL,
  curriculum_ref TEXT,
  is_model_question BOOLEAN DEFAULT false NOT NULL,
  past_exam_year INT,
  given_data JSONB DEFAULT '[]'::jsonb,
  to_calculate TEXT,
  relevant_formula TEXT,
  intermediate_steps JSONB DEFAULT '[]'::jsonb NOT NULL,
  final_answer TEXT NOT NULL,
  unit TEXT,
  options JSONB,
  correct_option_key TEXT,
  mcq_explanation TEXT,
  conclusion_or_note TEXT,
  status resource_status DEFAULT 'verified'::resource_status NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 7. ASSIGNMENTS
CREATE TABLE IF NOT EXISTS public.assignments (
  id TEXT PRIMARY KEY,
  subject_id TEXT REFERENCES public.subjects(id) ON DELETE CASCADE NOT NULL,
  chapter_id TEXT REFERENCES public.chapters(id) ON DELETE CASCADE NOT NULL,
  grade TEXT NOT NULL,
  stream TEXT,
  assignment_number INT NOT NULL,
  title TEXT NOT NULL,
  instructions TEXT NOT NULL,
  total_marks INT DEFAULT 20 NOT NULL,
  suggested_duration_minutes INT DEFAULT 45 NOT NULL,
  sub_questions JSONB NOT NULL,
  status resource_status DEFAULT 'verified'::resource_status NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 8. IMPORTANT QUESTIONS
CREATE TABLE IF NOT EXISTS public.important_questions (
  id TEXT PRIMARY KEY,
  subject_id TEXT REFERENCES public.subjects(id) ON DELETE CASCADE NOT NULL,
  chapter_id TEXT REFERENCES public.chapters(id) ON DELETE CASCADE NOT NULL,
  grade TEXT NOT NULL,
  stream TEXT,
  category TEXT NOT NULL,
  frequency_label TEXT NOT NULL,
  importance_rating INT DEFAULT 5 NOT NULL,
  defensible_basis TEXT NOT NULL,
  question_text TEXT NOT NULL,
  marks INT DEFAULT 4 NOT NULL,
  solution_summary TEXT NOT NULL,
  full_verified_answer TEXT NOT NULL,
  key_points_needed JSONB DEFAULT '[]'::jsonb NOT NULL,
  status resource_status DEFAULT 'verified'::resource_status NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 9. USER INTERACTION: BOOKMARKS & STUDY PROGRESS
CREATE TABLE IF NOT EXISTS public.bookmarks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  resource_id TEXT NOT NULL,
  resource_type TEXT NOT NULL,
  title TEXT NOT NULL,
  subject_id TEXT NOT NULL,
  chapter_id TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  UNIQUE(user_id, resource_id)
);

CREATE TABLE IF NOT EXISTS public.study_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  chapter_id TEXT REFERENCES public.chapters(id) ON DELETE CASCADE NOT NULL,
  subject_id TEXT REFERENCES public.subjects(id) ON DELETE CASCADE NOT NULL,
  notes_read BOOLEAN DEFAULT false NOT NULL,
  questions_attempted INT DEFAULT 0 NOT NULL,
  flashcards_mastered INT DEFAULT 0 NOT NULL,
  quiz_score_percent INT,
  last_studied_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  UNIQUE(user_id, chapter_id)
);

-- 10. ERROR REPORTS & CONTENT REVIEWS
CREATE TABLE IF NOT EXISTS public.content_reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  resource_id TEXT NOT NULL,
  reviewer_name TEXT NOT NULL,
  previous_status resource_status NOT NULL,
  new_status resource_status NOT NULL,
  feedback_notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE TABLE IF NOT EXISTS public.error_reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  resource_id TEXT NOT NULL,
  resource_type TEXT NOT NULL,
  reported_by UUID REFERENCES public.profiles(id),
  description TEXT NOT NULL,
  suggested_correction TEXT,
  resolved BOOLEAN DEFAULT false NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 11. INDEXES FOR HIGH-SPEED SEARCH & RETRIEVAL
CREATE INDEX IF NOT EXISTS idx_subjects_grade ON public.subjects(grade, stream);
CREATE INDEX IF NOT EXISTS idx_chapters_subject ON public.chapters(subject_id, number);
CREATE INDEX IF NOT EXISTS idx_chapter_notes_chapter ON public.chapter_notes(chapter_id, status);
CREATE INDEX IF NOT EXISTS idx_solved_questions_chapter ON public.solved_questions(chapter_id, type);
CREATE INDEX IF NOT EXISTS idx_bookmarks_user ON public.bookmarks(user_id);
CREATE INDEX IF NOT EXISTS idx_progress_user ON public.study_progress(user_id, subject_id);

-- 12. ROW LEVEL SECURITY (RLS) POLICIES
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subjects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chapters ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chapter_notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.solved_questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.important_questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookmarks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.study_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.content_reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.error_reports ENABLE ROW LEVEL SECURITY;

-- Public can read published educational curriculum
CREATE POLICY "Public read subjects" ON public.subjects FOR SELECT USING (true);
CREATE POLICY "Public read chapters" ON public.chapters FOR SELECT USING (true);
CREATE POLICY "Public read published notes" ON public.chapter_notes FOR SELECT USING (status = 'verified' OR status = 'published');
CREATE POLICY "Public read solved questions" ON public.solved_questions FOR SELECT USING (status = 'verified' OR status = 'published');
CREATE POLICY "Public read assignments" ON public.assignments FOR SELECT USING (status = 'verified' OR status = 'published');
CREATE POLICY "Public read important questions" ON public.important_questions FOR SELECT USING (status = 'verified' OR status = 'published');

-- Users can read and manage their own bookmarks & study progress
CREATE POLICY "User bookmarks select" ON public.bookmarks FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "User bookmarks insert" ON public.bookmarks FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "User bookmarks delete" ON public.bookmarks FOR DELETE USING (auth.uid() = user_id);

CREATE POLICY "User progress select" ON public.study_progress FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "User progress upsert" ON public.study_progress FOR ALL USING (auth.uid() = user_id);

-- Error reporting policy
CREATE POLICY "Anyone insert error report" ON public.error_reports FOR INSERT WITH CHECK (true);
