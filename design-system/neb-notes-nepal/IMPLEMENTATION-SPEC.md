# NEB Notes Nepal redesign specification

## Design direction

Treat the curriculum as the navigation model: help a learner move from grade or programme to the exact subject, lesson, or practice task, with real availability and progress visible at each step. Retain the established NEB Notes Nepal identity, but use layered pale-sage page surfaces, clear white reading and work surfaces, forest-green primary actions, restrained blue links, and slate text. Avoid an all-white canvas, decorative card grids, invented metrics, and unverified educational claims.

Use the existing system font stack and Nepali script fonts. Keep headings and controls compact and familiar in operational interfaces; give long-form lessons comfortable measure and rhythm. Use the existing Lucide icon set, shared spacing and focus rules, restrained state-driven motion, and the reduced-motion preference.

## Information architecture

- **Public learning:** Keep Academics, Student Resources, Notices & Announcements, and More as the primary navigation. Home → Grades 6–12 → available stream → subject → chapter or lesson remains the learning path; search and the light/dark theme control stay available in the shared header.
- **Student workspace:** student sign-in and registration lead into the existing authenticated dashboard and profile. Show only real account, saved-resource, progress, and activity data; link back to the exact learning destinations. Recent chapters come from recorded chapter visits, and recommendations use saved study preferences.
- **Practice:** the question bank filters by curriculum scope, marks, and solution availability. MCQ keys appear only after a recorded attempt. Model-paper practice tracks timed written responses but does not assign automatic scores without machine-gradeable answer data.
- **Academic information:** notices, results information, the academic calendar, community, contact, and policy pages remain public and retain their existing routes and source data.
- **Administration:** `/admin` and its login use an isolated application shell with collapsible, permission-filtered navigation for workspace, academic content, publishing and quality, and governance. Existing specialized panels and server-side authorization remain authoritative.
- **Developer operations:** `/developer` and its login use a distinct isolated shell with runtime, database, schema, and security-summary navigation plus explicit retry/error states for diagnostics. Do not mix developer permissions or diagnostics with student or editorial workflows.

## Interaction and responsive rules

Preserve all existing routes, content, services, and workflows. Interactive controls must expose active, focus, disabled, loading, error, success, empty, and unavailable states where applicable. Use immediate pressed feedback and short state transitions; reserve larger motion for meaningful navigation or confirmed success. At tablet and mobile widths, restructure navigation and controls instead of shrinking desktop layouts; keep lesson text readable, tables scrollable, and primary touch targets comfortable.

## Safety and verification

Use real curriculum, question, event, progress, and administrative data only. Do not claim automatic scoring for free-response items without source-defined scoring rules. Keep public SEO metadata on the configured production origin. Use isolated preview data; never test against production student records or deploy unverified changes.
