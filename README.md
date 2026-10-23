# NEB Notes Nepal
> **Brand Concept:** Your complete study companion for Nepal's school curriculum.  
> **Tagline:** Learn Clearly. Practice Smartly. Achieve More.

---

## 1. Project Overview & Mission

**NEB Notes Nepal** is a comprehensive educational platform designed specifically for students following Nepal's school curriculum from **Grade 6 through Grade 12**.

The platform is built as a complete, production-ready educational system featuring both a **Next.js web application** and an **Android-compatible mobile application (Expo / React Native)** sharing a unified curriculum database and design system.

### Key Highlights
- **Curriculum Alignment:** Fully aligned with Nepal's **Curriculum Development Centre (CDC)** National Curriculum Framework and **National Examinations Board (NEB)** specification grids.
- **Grades Supported:** Complete curriculum structure for **Grades 6, 7, 8 (BLE), 9, 10 (SEE), 11, and 12**.
- **Higher Secondary Streams:** Dedicated hubs for **Grade 11 & 12 Science** (Physics, Chemistry, Biology, Mathematics, Computer Science, English, Nepali) and **Grade 11 & 12 Management** (Principles of Accounting, Economics, Business Studies, Business Mathematics).
- **Safe & Legal Content Provenance:** 100% original pedagogical explanations and newly composed problem sets. No copied commercial guidebooks. Complete source citations linking directly to official government portals (`moecdc.gov.np`, `neb.gov.np`).
- **Honest Content Coverage Dashboard:** A live administrative dashboard tracking genuine publication percentages, verified sources, and missing chapters queued in the pipeline—never displaying fake 100% metrics.

---

## 2. Platform Architecture

```
EduAPP/
├── web/                       # Next.js 14 App Router Web Application
│   ├── app/                   # App Router pages and API routes
│   │   ├── page.tsx           # Homepage (Hero, Search, Grades, Streams, Featured Notes)
│   │   ├── grades/            # Grade catalogs (Grades 6–12)
│   │   ├── subjects/          # Subject guides & chapter readers
│   │   ├── solutions/         # Q&A Solutions directory (VSA, SA, LA, Numericals)
│   │   ├── assignments/       # Multi-part assignment solutions with PDF export
│   │   ├── important-questions/ # High-yield exam questions with defensible basis
│   │   ├── model-papers/      # Official NEB model sets & specification grids
│   │   ├── study-tools/       # Flashcards, formula cheat sheets, revision checklists
│   │   ├── ai-solver/         # Step-by-step AI Question Solver
│   │   ├── dashboard/         # Personal student study dashboard & bookmarks
│   │   ├── admin/             # Content governance & coverage matrix
│   │   ├── about/             # Mission, provenance policy & CDC compliance
│   │   └── api/               # Server-side search & AI solver endpoints
│   ├── components/            # Reusable components (MathRenderer, SearchModal, QuizPlayer)
│   └── lib/                   # Data store, Supabase client, PDF generator, AI solver
│
├── mobile/                    # Android-compatible Expo / React Native App
│   ├── App.tsx                # Master app controller with native bottom tab navigation
│   ├── app.json               # Expo configuration (com.nebnotes.nepal)
│   └── src/
│       ├── screens/           # Home, Notes, Solver, Quiz, and Saved Screens
│       ├── store.ts           # Shared data bridge and offline storage
│       └── theme.ts           # Warm cream & Nepal teal design tokens
│
├── shared/                    # Shared TypeScript Types & Educational Content
│   ├── types.ts               # Core domain models (Grade, Subject, Chapter, Resource)
│   └── data/
│       ├── curriculum.ts      # Official CDC syllabus & subject specifications
│       ├── notes.ts           # Authentic chapter notes with KaTeX math steps
│       ├── questions.ts       # Categorized solved questions (VSA, SA, LA, MCQ)
│       ├── assignments.ts     # Multi-part assignment sets with working notes
│       ├── importantQuestions.ts # High-yield questions with marking schemes
│       ├── modelPapers.ts     # Official NEB sample question papers
│       ├── flashcards.ts      # Active recall flashcard deck
│       └── coverage.ts        # Content coverage audit & calculation engine
│
└── supabase/                  # Database Schema & Migrations
    └── migrations/
        └── 20261023_init_schema.sql # Complete PostgreSQL schema with RLS policies
```

---

## 3. Technology Stack

### Website
- **Framework:** Next.js 14+ (App Router, Server-Side Static Optimization).
- **Language:** TypeScript (Strict type safety).
- **Styling:** Tailwind CSS with warm cream (`#FAF8F5`), Nepal teal (`#0D9488`), and coral accents.
- **Mathematical Rendering:** KaTeX (`$$...$$` block and `$...$` inline formulas).
- **PDF Generation:** jsPDF for offline/downloadable notes and assignment solutions.
- **Icons & Animation:** Lucide Icons, Canvas Confetti for quiz completion.

### Mobile Application
- **Framework:** React Native with Expo SDK.
- **Language:** TypeScript.
- **Navigation:** Native touch-friendly tab and stack navigation.
- **Offline Storage:** Local study vault for bookmarked notes and completed chapters.
- **Shared Data:** Directly imports the shared curriculum database and AI solver logic.

### Database & Backend
- **Database:** Supabase PostgreSQL with Row Level Security (RLS).
- **Authentication:** Email-based registration/login, user study profiles.
- **Dual Mode (Zero-Config Fallback):** Works seamlessly immediately out-of-the-box using the structured local store; automatically activates cloud PostgreSQL when Supabase credentials are configured.

---

## 4. Key Features

### A. Authentic Chapter Notes
- Chapter-wise comprehensive notes.
- KaTeX-rendered mathematical equations, derivations, and physics relations.
- Step-by-step solved numerical examples with Given, To Find, Formulas, and Tips.
- Definitions with official English and Nepali terminology.
- Quick revision sheets with high-yield takeaways.
- Common exam mistakes to avoid with explanations of *why* examiners deduct marks.
- One-click PDF download with branded headers, footers, and page numbers.

### B. Q&A and Assignment Solutions
- Categorized questions: Very Short Answer (VSA), Short Answer (SA), Long Answer (LA), Conceptual, Numerical, Derivations, and Multiple Choice (MCQs).
- Detailed assignment sets featuring multi-part subquestions (1.a, 1.b, etc.) with accounting journal entries and scientific calculations.
- Clean PDF export for each assignment.

### C. High-Yield Important Questions
- Categorized into High Priority Revision, Conceptual Mastery, and Past Board Exam Trends.
- Defensible basis citing CDC Specification Grid learning objectives.
- Full official NEB marking scheme rubrics (how marks are allocated per step).

### D. Official Model Question Sets
- Complete board sample papers structured by Group A (MCQs), Group B (Short), and Group C (Long).
- Pass marks, full marks, time limits, and official source links to `neb.gov.np`.

### E. AI Question Solver
- Accepts typed questions or uploaded documents/images.
- Formats solutions according to subject requirements:
  - **Physics/Chemistry:** Relevant law, given data, formulas, substitutions, final answer with SI units.
  - **Mathematics:** Formulas, algebraic steps, final boxed result.
  - **Management/Accountancy:** Journal entries format compliant with Nepal Accounting Standards (NAS).
- Works out-of-the-box with built-in pedagogical reasoning; connects to Gemini 1.5 Flash when `GEMINI_API_KEY` is provided.
- Discrepancy reporting modal for community quality control.

### F. Active Recall Study Tools
- Interactive Practice Quizzes with immediate correct/wrong feedback and confetti celebrations.
- Flashcard Decks with category pills (Formula, Rule, Definition, Concept), hints, and flip interaction.
- Printable formula cheat sheets.
- Pre-exam revision checklist.
- Personal study dashboard with streak counter, completed chapters checklist, and saved bookmarks.

### G. Content Coverage Dashboard
- Internal administrative matrix showing verified coverage per grade and subject.
- Tracks published notes, solved questions, assignments, and verified references.
- Identifies missing chapters queued in the pipeline.
- Publication review workflow: `Draft → Needs Review → Verified → Published`.
- Bulk JSON/CSV validator for staged curriculum ingestion.

---

## 5. Getting Started & Running the Apps

### Prerequisites
- Node.js (v18 or higher)
- npm or pnpm

### Running the Web Application
```bash
# Navigate to web directory
cd web

# Run development server
npm run dev
# The website will be available at http://localhost:3000

# Build for production
npm run build
npm start
```

### Running the Mobile Application
```bash
# Navigate to mobile directory
cd mobile

# Start Expo development server
npm run start
# Press 'a' for Android emulator, or scan the QR code using Expo Go on an Android device
```

---

## 6. Environment Variables

Create `.env.local` in the `web/` directory (or use `.env.example` as a template):

```env
# Supabase PostgreSQL (Optional — App falls back to built-in reactive store if omitted)
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key

# Google Gemini API (Optional — for real-time generative responses in AI Solver)
GEMINI_API_KEY=your_gemini_api_key

NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

## 7. Curriculum Compliance & Provenance Statement

All syllabus structures, chapter numbers, and subject codes correspond directly to:
1. **Curriculum Development Centre (CDC), Sanothimi, Bhaktapur** — Secondary Curriculum Framework (Grade 9–10) and Higher Secondary Curriculum Framework (Grade 11–12).
2. **National Examinations Board (NEB), Sanothimi, Bhaktapur** — Specification Grids and Model Question Sets.

*NEB Notes Nepal is an independent educational initiative. All educational content is written independently to ensure rigorous copyright compliance.*
