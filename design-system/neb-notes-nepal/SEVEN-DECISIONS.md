# NEB Notes Nepal — Seven Design Decisions

This document records the implementation decisions for the public learning experience. Canonical values remain in \`tokens.json\`; \`tokens.css\` is the generated website export.

## 1. Lock the design system

Keep the shipped NEB Notes Nepal identity: forest green \`#2E7D32\` for primary actions and emphasis, deep green text, pale sage \`#F1F5F0\` for the page canvas, white for raised reading surfaces, and restrained blue for links or trusted platform actions. Use the bundled system and Devanagari fonts. Do not introduce an unrelated font or palette for a fashionable effect.

## 2. Use an eight-point layout grid

New page-level layout gaps, section spacing, and component padding use the \`--grid-1\` through \`--grid-8\` scale (8px increments). The legacy 4px token remains available for fine optical alignment, borders, and icon offsets; it is not a reason to create arbitrary new layout spacing.

## 3. Keep the type scale deliberate

Use one clear display headline, comfortable body copy, and quieter labels. The scale is exported through the \`--type-*\` aliases and the \`--font-size-*\` tokens. Longer academic material keeps its existing reading font sizes and line-height rules.

## 4. Apply the 60/30/10 color hierarchy

Use the page canvas as the dominant field (about 60%), white work/reading surfaces as support (about 30%), and green as the concentrated action/emphasis color (about 10%). This is a visual hierarchy guideline, not a pixel-counting constraint. Secondary blue is reserved; do not add colors merely to decorate a screen. Preserve the accessible dark theme.

## 5. Give the homepage a real Three.js hero

The homepage alone receives the floating open-book study object. It follows a mouse pointer only on fine-pointer hover devices, uses a lower rendering budget on small screens, pauses outside the viewport or while the tab is hidden, and disposes GPU resources on unmount. WebGL is progressive enhancement: a static SVG remains for unsupported devices and reduced-motion preferences. Do not put this scene on lesson readers, login, student forms, or admin tools.

## 6. Let scroll advance the homepage story

GSAP ScrollTrigger progressively reveals homepage sections and their existing content with small movement and restrained opacity changes. Content is visible without JavaScript, each section animates once, and no page section is pinned. Motion is disabled for \`prefers-reduced-motion: reduce\`.

## 7. Make interactions answer immediately

Keep the existing shared feedback system: visible pressed, hover, focus, selected, loading, success, and error states. Use existing toast and success primitives for state changes. Avoid decorative motion on every element; an interaction should communicate that an action was received or completed, not merely move.

## Boundaries

Preserve routes, educational copy, academic data, authentication, authorization, admin isolation, student records, analytics, and Cloudflare bindings. This is presentation-only: no database migrations, new tracking, permission changes, or production deployment.
