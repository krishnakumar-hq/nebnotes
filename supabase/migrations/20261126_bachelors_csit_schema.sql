-- ==============================================================================
-- NEB Notes Nepal — Bachelor's Academic Platform Schema Extension
-- Modular undergraduate architecture supporting B.Sc. CSIT (8 Semesters)
-- and future degree programmes without mixing curriculum profiles.
-- ==============================================================================

CREATE TABLE IF NOT EXISTS public.bachelor_programmes (
  id VARCHAR(32) PRIMARY KEY,
  slug VARCHAR(64) NOT NULL UNIQUE,
  title VARCHAR(255) NOT NULL,
  short_title VARCHAR(64) NOT NULL,
  formal_degree_name VARCHAR(255) NOT NULL,
  duration_years INT NOT NULL CHECK (duration_years BETWEEN 3 AND 6),
  total_semesters INT NOT NULL CHECK (total_semesters BETWEEN 6 AND 12),
  total_credits INT NOT NULL,
  total_marks INT NOT NULL,
  description TEXT NOT NULL,
  is_implemented BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.curriculum_profiles (
  id VARCHAR(64) PRIMARY KEY,
  programme_id VARCHAR(32) NOT NULL REFERENCES public.bachelor_programmes(id) ON DELETE CASCADE,
  display_label VARCHAR(128) NOT NULL,
  curriculum_version VARCHAR(128) NOT NULL,
  effective_year VARCHAR(64) NOT NULL,
  total_credits INT NOT NULL,
  total_marks INT NOT NULL,
  source_document TEXT NOT NULL,
  source_url TEXT,
  verification_date DATE NOT NULL,
  institution_reference TEXT, -- Internal audit provenance only
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.bachelor_semesters (
  id VARCHAR(64) PRIMARY KEY,
  curriculum_profile_id VARCHAR(64) NOT NULL REFERENCES public.curriculum_profiles(id) ON DELETE CASCADE,
  programme_id VARCHAR(32) NOT NULL REFERENCES public.bachelor_programmes(id) ON DELETE CASCADE,
  semester_number INT NOT NULL CHECK (semester_number BETWEEN 1 AND 12),
  slug VARCHAR(32) NOT NULL,
  title VARCHAR(64) NOT NULL,
  academic_year INT NOT NULL CHECK (academic_year BETWEEN 1 AND 6),
  total_credits INT NOT NULL,
  total_full_marks INT NOT NULL,
  elective_groups JSONB NOT NULL DEFAULT '[]'::jsonb,
  UNIQUE(curriculum_profile_id, semester_number)
);

CREATE TABLE IF NOT EXISTS public.bachelor_courses (
  id VARCHAR(64) PRIMARY KEY,
  slug VARCHAR(128) NOT NULL,
  programme_id VARCHAR(32) NOT NULL REFERENCES public.bachelor_programmes(id) ON DELETE CASCADE,
  curriculum_profile_id VARCHAR(64) NOT NULL REFERENCES public.curriculum_profiles(id) ON DELETE CASCADE,
  semester_number INT NOT NULL CHECK (semester_number BETWEEN 1 AND 12),
  course_code VARCHAR(32) NOT NULL,
  alternate_course_codes JSONB NOT NULL DEFAULT '[]'::jsonb,
  title VARCHAR(255) NOT NULL,
  credit_hours INT NOT NULL,
  full_marks INT NOT NULL,
  marks_breakdown JSONB NOT NULL DEFAULT '{}'::jsonb,
  pass_marks_raw VARCHAR(64),
  nature VARCHAR(32) NOT NULL CHECK (nature IN ('Theory + Lab', 'Theory', 'Project', 'Internship')),
  category VARCHAR(32) NOT NULL CHECK (category IN ('compulsory', 'elective')),
  elective_group VARCHAR(64),
  prerequisites TEXT,
  description TEXT NOT NULL,
  objectives JSONB NOT NULL DEFAULT '[]'::jsonb,
  laboratory_work TEXT,
  text_books JSONB NOT NULL DEFAULT '[]'::jsonb,
  reference_books JSONB NOT NULL DEFAULT '[]'::jsonb,
  syllabus_status VARCHAR(32) NOT NULL DEFAULT 'verified_complete',
  UNIQUE(curriculum_profile_id, course_code)
);

CREATE TABLE IF NOT EXISTS public.bachelor_units (
  id VARCHAR(96) PRIMARY KEY,
  course_id VARCHAR(64) NOT NULL REFERENCES public.bachelor_courses(id) ON DELETE CASCADE,
  unit_number INT NOT NULL,
  slug VARCHAR(32) NOT NULL,
  title VARCHAR(255) NOT NULL,
  lecture_hours NUMERIC(5,2),
  topics JSONB NOT NULL DEFAULT '[]'::jsonb,
  topics_raw TEXT NOT NULL,
  UNIQUE(course_id, unit_number)
);

CREATE TABLE IF NOT EXISTS public.bachelor_resources (
  id VARCHAR(96) PRIMARY KEY,
  programme_id VARCHAR(32) NOT NULL REFERENCES public.bachelor_programmes(id) ON DELETE CASCADE,
  curriculum_profile_id VARCHAR(64) NOT NULL REFERENCES public.curriculum_profiles(id) ON DELETE CASCADE,
  semester_number INT NOT NULL,
  course_id VARCHAR(64) NOT NULL REFERENCES public.bachelor_courses(id) ON DELETE CASCADE,
  unit_id VARCHAR(96) REFERENCES public.bachelor_units(id) ON DELETE SET NULL,
  unit_number INT,
  resource_type VARCHAR(32) NOT NULL CHECK (resource_type IN (
    'notes', 'textbook_questions', 'solved_questions', 'practical_lab',
    'assignments', 'mcqs', 'important_questions', 'past_questions', 'resources'
  )),
  title VARCHAR(255) NOT NULL,
  summary TEXT,
  content TEXT NOT NULL,
  questions JSONB DEFAULT '[]'::jsonb,
  attachments JSONB DEFAULT '[]'::jsonb,
  status resource_status NOT NULL DEFAULT 'draft',
  author_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  author_name VARCHAR(128) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.bachelor_student_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  programme_id VARCHAR(32) NOT NULL REFERENCES public.bachelor_programmes(id) ON DELETE CASCADE,
  curriculum_profile_id VARCHAR(64) NOT NULL REFERENCES public.curriculum_profiles(id) ON DELETE CASCADE,
  current_semester INT NOT NULL DEFAULT 1 CHECK (current_semester BETWEEN 1 AND 12),
  saved_course_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  saved_resource_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  completed_unit_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  recent_course_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id, programme_id, curriculum_profile_id)
);

CREATE INDEX IF NOT EXISTS idx_bachelor_courses_profile_sem ON public.bachelor_courses(curriculum_profile_id, semester_number);
CREATE INDEX IF NOT EXISTS idx_bachelor_units_course ON public.bachelor_units(course_id, unit_number);
CREATE INDEX IF NOT EXISTS idx_bachelor_resources_course ON public.bachelor_resources(course_id, resource_type, status);

ALTER TABLE public.bachelor_programmes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.curriculum_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bachelor_semesters ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bachelor_courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bachelor_units ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bachelor_resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bachelor_student_progress ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read bachelor programmes" ON public.bachelor_programmes FOR SELECT USING (true);
CREATE POLICY "Public read curriculum profiles" ON public.curriculum_profiles FOR SELECT USING (true);
CREATE POLICY "Public read bachelor semesters" ON public.bachelor_semesters FOR SELECT USING (true);
CREATE POLICY "Public read bachelor courses" ON public.bachelor_courses FOR SELECT USING (true);
CREATE POLICY "Public read bachelor units" ON public.bachelor_units FOR SELECT USING (true);
CREATE POLICY "Public read published bachelor resources" ON public.bachelor_resources
  FOR SELECT USING (status IN ('verified', 'published'));
CREATE POLICY "Admin manage bachelor resources" ON public.bachelor_resources
  FOR ALL USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
  );
CREATE POLICY "Student own bachelor progress" ON public.bachelor_student_progress
  FOR ALL USING (auth.uid() = user_id);
