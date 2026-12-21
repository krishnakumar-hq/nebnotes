# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

The primary users are students in Nepal studying Grades 6–12, including Grade 11–12 stream subjects, and students following TU B.Sc. CSIT. Other users include authorized editorial and administrative staff who maintain educational resources, and explicitly authorized developers who inspect technical health.

## Product Purpose

NEB Notes Nepal helps learners find, understand, practise, and revise curriculum-linked material. Success means a student can move from their actual grade, stream, subject, and chapter (or CSIT semester, course, and unit) to the learning resource they need, while staff can maintain that material through protected workflows.

## Positioning

The product organizes school and CSIT learning around the curriculum structures represented in its shared registries, published resources, and managed content. It connects those structures to notes, questions, solutions, practice tools, examination resources, and academic information without claiming that every listed curriculum item has complete published material.

## Operating Context

Students use the responsive web application on desktop and mobile, often to read long lessons, practise questions, and navigate examination resources. English and Nepali content coexist. The academic calendar supports Bikram Sambat and Gregorian dates and uses Asia/Kathmandu for local time. Some study preferences are stored locally; authenticated account and protected staff workflows use the existing Firebase and Cloudflare services.

## Capabilities and Constraints

- The application uses Next.js, shared TypeScript curriculum and content data, Firebase authentication, Cloudflare Workers, and D1-backed managed content and platform data.
- Existing email/password and Google authentication, Turnstile checks, email verification, role checks, return-URL sanitization, and protected-resource policies must remain intact.
- Public education content stays publicly discoverable where currently intended. Student, administrator, and developer access remains appropriately restricted.
- Existing content, routes, records, publishing workflows, integrations, and animations must be preserved. Database changes must be additive and backward-compatible.
- The AI solver may depend on the existing backend integration and environment configuration; its availability must be reported honestly.
- Do not fabricate curriculum coverage, questions, examination dates, students, progress, analytics, or service availability. Distinguish source-derived and independently prepared material accurately.
- Preview testing must not use production student accounts or write to production student records.

## Brand Commitments

Keep the NEB Notes Nepal name and existing emblem. Retain the useful green identity and trusted blue links, refine them consistently, avoid dominant red and childish or neon colours, and do not render the whole experience as plain white. Use the existing system typography and Nepali script support; do not add a network-dependent English font.

## Evidence on Hand

The repository contains curriculum registries, published lesson and question data, CSIT course structures and resources, notice and result records, static calendar data, and protected D1-backed content and administrative workflows. Their presence does not imply that every resource is complete or published. The current live site and supplied screenshots provide interface references, not authority to invent content or metrics.

## Product Principles

- Make the learner's curriculum path obvious.
- Explain and practise with complete, source-aware educational material.
- Make available coverage and missing resources transparent.
- Give meaningful feedback for real interactions and service states.
- Protect student data and preserve existing authorization boundaries.

## Accessibility & Inclusion

Target WCAG 2.2 AA where applicable. Support keyboard navigation, visible focus, semantic controls, screen-reader status and error feedback, reduced motion, responsive reading layouts, and accessible Nepali and English content.
