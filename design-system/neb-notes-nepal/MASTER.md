# Design System Master File

> **LOGIC:** When building a specific page, first check `design-system/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file.
> If not, strictly follow the rules below.

---

**Project:** NEB Notes Nepal
**Generated:** 2026-12-14 07:28:35
**Category:** Nepal curriculum learning platform — audited against the shipped brand and components
**Token files:** `tokens.json` (W3C Design Tokens Community Group JSON).
**CSS variables:** `tokens.css` (`:root` custom properties).
Token files are master-level only; `--page` overrides do not emit tokens.
**Design Dials:** Variance 3/10 (Centered / Minimal) | Motion 2/10 (Subtle) | Density 4/10 (Standard)

---

## Global Rules

### Color Palette

| Role | Hex | CSS Variable |
|------|-----|--------------|
| Primary | `#2E7D32` | `--color-primary` |
| On Primary | `#FFFFFF` | `--color-on-primary` |
| Secondary | `#005A96` | `--color-secondary` |
| On Secondary | `#FFFFFF` | `--color-on-secondary` |
| Accent/CTA | `#2E7D32` | `--color-accent` |
| On Accent/CTA | `#FFFFFF` | `--color-on-accent` |
| Background | `#F1F5F0` | `--color-background` |
| Foreground | `#172A20` | `--color-foreground` |
| Card | `#FFFFFF` | `--color-card` |
| Card Foreground | `#172A20` | `--color-card-foreground` |
| Muted | `#E7EEE8` | `--color-muted` |
| Muted Foreground | `#51645A` | `--color-muted-foreground` |
| Border | `#D5E0D7` | `--color-border` |
| Destructive | `#B4232D` | `--color-destructive` |
| On Destructive | `#FFFFFF` | `--color-on-destructive` |
| Ring | `#2E7D32` | `--color-ring` |

**Color Notes:** Keep the live NEB Notes Nepal bright white, navy text, and green accent system. Blue is reserved for links and trusted platform actions. Never import the generated indigo/orange palette over the established identity.

### Typography

- **Heading Font:** system sans-serif stack with the bundled Devanagari fallback.
- **Body Font:** same system stack, with local Noto Sans Devanagari UI and Mukta font faces.
- **Mood:** clear, premium, calm, educational, readable.
- **Nepali Fonts:** bundled under `web/public/fonts`; use `--font-nepali` and `--font-nepali-serif`. The learning routes do not request Google Fonts at runtime.

### Spacing Variables

*Density: 4/10 — Standard*

| Token | Value | Usage |
|-------|-------|-------|
| `--space-xs` | `4px` / `0.25rem` | Tight gaps |
| `--space-sm` | `8px` / `0.5rem` | Icon gaps, inline spacing |
| `--space-md` | `16px` / `1rem` | Standard padding |
| `--space-lg` | `24px` / `1.5rem` | Section padding |
| `--space-xl` | `32px` / `2rem` | Large gaps |
| `--space-2xl` | `48px` / `3rem` | Section margins |
| `--space-3xl` | `64px` / `4rem` | Hero padding |

### Shared Component Tokens

Use the same named values across all public grade pages and curriculum directories.

| Token | Value | Usage |
|-------|-------|-------|
| `--radius-sm` | `10px` | Inputs and compact surfaces |
| `--radius-md` | `14px` | Small panels and filter groups |
| `--radius-lg` | `18px` | Standard cards |
| `--radius-xl` | `24px` | Feature panels and hero surfaces |
| `--radius-pill` | `9999px` | Buttons and filters |
| `--card-padding` | `24px` | Standard card padding |
| `--control-height` | `44px` | Buttons and form controls |
| `--filter-gap` | `8px` | Filter pill spacing |

Shared primitives are `.neb-card`, `.neb-button`, `.neb-filter-group`, and `.neb-filter`. All Grade 6–12 detail routes use the same `.neb-grade-page` template and responsive grid. Do not add route-specific copies of these base styles.

### Shadow Depths

| Level | Value | Usage |
|-------|-------|-------|
| `--shadow-sm` | `0 1px 3px rgba(23,42,32,0.06)` | Subtle lift |
| `--shadow-card` | `0 4px 20px rgba(23,42,32,0.06)` | Standard cards |
| `--shadow-hover` | `0 12px 32px rgba(23,42,32,0.10)` | Interactive hover |
| `--shadow-elevated` | `0 20px 40px rgba(0,0,0,0.12)` | Overlays and elevated surfaces |

---

## Theme and Portal Boundaries

- The public learning experience uses the semantic tokens in `tokens.css` with the root `data-theme` attribute. Preserve the user's `nebnotes-theme` preference and the existing light/dark rendering rules.
- The AdminShell uses its isolated `data-admin-theme` scope and the `nebnotes-admin-theme` preference. Standalone `/admin/profile` and `/admin/login` routes must use that same preference and their own scoped surface styles because they do not render inside AdminShell.
- The Developer Console uses an independent `data-developer-theme` scope and `nebnotes-developer-theme` preference. It must not mutate the public theme or the administrator theme.
- Do not force a portal theme by changing the global public `data-theme` attribute. Scope portal overrides to their own root container.
- Theme controls must have accessible names and pressed states, retain focus visibility, preserve status colours, and honour `prefers-reduced-motion`.

## Component Specs

### Buttons

```css
/* Primary Button */
.btn-primary {
  background: var(--color-primary); /* #2E7D32 */
  color: var(--color-on-primary);   /* #FFFFFF */
  padding: 12px 24px;
  border-radius: 9999px;
  font-weight: 600;
  transition: background-color 160ms ease, transform 160ms ease;
  cursor: pointer;
}

.btn-primary:hover {
  background: #1B5E20;
  transform: translateY(-1px);
}

/* Secondary Button */
.btn-secondary {
  background: #FFFFFF;
  color: var(--color-foreground);   /* #1D1D1F */
  border: 1px solid #D2D2D7;
  padding: 12px 24px;
  border-radius: 9999px;
  font-weight: 600;
  transition: background-color 160ms ease, border-color 160ms ease;
  cursor: pointer;
}
```

### Cards

```css
.card {
  background: var(--color-card);    /* #FFFFFF */
  border: 1px solid var(--color-border); /* #E5E5EA */
  border-radius: 20px;
  padding: 24px;
  box-shadow: var(--shadow-sm);
  transition: all 200ms ease;
  cursor: pointer;
}

.card:hover {
  box-shadow: var(--shadow-lg);
  transform: translateY(-2px);
}
```

### Inputs

```css
.input {
  padding: 12px 16px;
  border: 1px solid #E2E8F0;
  border-radius: 8px;
  font-size: 16px;
  transition: border-color 200ms ease;
}

.input:focus {
  border-color: #4F46E5;
  outline: none;
  box-shadow: 0 0 0 3px #4F46E520;
}
```

### Modals

```css
.modal-overlay {
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
}

.modal {
  background: white;
  border-radius: 16px;
  padding: 32px;
  box-shadow: var(--shadow-xl);
  max-width: 500px;
  width: 90%;
}
```

---

## Style Guidelines

**Style:** Minimalism & Swiss Style

**Keywords:** Clean, simple, spacious, functional, white space, high contrast, geometric, sans-serif, grid-based, essential

**Best For:** Enterprise apps, dashboards, documentation sites, SaaS platforms, professional tools

**Key Effects:** Subtle hover (200-250ms), smooth transitions, sharp shadows if any, clear type hierarchy, fast loading

### Page Pattern

**Pattern Name:** Feature-Rich Showcase

- **Conversion Strategy:** Clear feature hierarchy. One key message per card. Strong CTA repetition.
- **CTA Placement:** Hero (sticky) + After features + Bottom
- **Section Order:** Hero (value prop) > Feature grid/cards (4-6) > Use cases or benefits > Social proof or logos > CTA

---

## Motion

**Scroll Reveal** (Subtle) — Trigger: scroll (viewport enter) | Duration: 300-400ms | Easing: `power1.out`

```js
gsap.from(el, { opacity: 0, y: 12, duration: 0.35, ease: 'power1.out', scrollTrigger: { trigger: el, start: 'top 90%', toggleActions: 'play none none reverse' } });
```

**Framework notes:** Requires the ScrollTrigger plugin registered once via gsap.registerPlugin(ScrollTrigger); Use matchMedia('(prefers-reduced-motion: reduce)') to skip non-essential motion and render the final state immediately

- ✅ Keep the y offset small (8-16px) so it reads as a fade, not a slide
- ❌ Don't reveal below-the-fold content needed for SEO/crawlers as invisible-by-default without a no-JS fallback
- ⚡ toggleActions 'play none none reverse' avoids re-triggering on every scroll direction change

---

## Anti-Patterns (Do NOT Use)

- ❌ Inaccessible dark palettes or blanket dark-mode overrides that ignore semantic contrast, status meaning, and component states.
- ❌ Complex jargon

### Additional Forbidden Patterns

- ❌ **Emojis as icons** — Use SVG icons (Heroicons, Lucide, Simple Icons)
- ❌ **Missing cursor:pointer** — All clickable elements must have cursor:pointer
- ❌ **Layout-shifting hovers** — Avoid scale transforms that shift layout
- ❌ **Low contrast text** — Maintain 4.5:1 minimum contrast ratio
- ❌ **Instant state changes** — Always use transitions (150-300ms)
- ❌ **Invisible focus states** — Focus states must be visible for a11y

---

## Pre-Delivery Checklist

Before delivering any UI code, verify:

- [ ] No emojis used as icons (use SVG instead)
- [ ] All icons from consistent icon set (Heroicons/Lucide)
- [ ] `cursor-pointer` on all clickable elements
- [ ] Hover states with smooth transitions (150-300ms)
- [ ] Light mode: text contrast 4.5:1 minimum
- [ ] Focus states visible for keyboard navigation
- [ ] `prefers-reduced-motion` respected
- [ ] Responsive: 375px, 768px, 1024px, 1440px
- [ ] No content hidden behind fixed navbars
- [ ] No horizontal scroll on mobile


## P1 Shared Page Composition

Use the existing semantic tokens for page-level composition instead of creating route-specific colour, spacing, or form-control values.

- `.neb-page-shell` is the common responsive page container. Use `--wide`, `--reading`, or `--compact` variants according to the information density and reading task.
- `.neb-page-header`, `.neb-page-title`, and `.neb-page-description` establish the shared heading hierarchy and readable description measure.
- `.neb-filter-panel` is the common surface for search, grade, subject, stream, and category filters. Keep academic filters conditional on the curriculum structure of the selected grade.
- `.neb-state-surface`, `.neb-state-icon`, `.neb-state-accent`, and `.neb-state-success` standardise loading, empty, and success feedback while retaining existing component behaviour.
- Student pages use the same public semantic tokens; the Admin CMS remains isolated under `.admin-portal-root` and its own theme variables.

Keep tables and long labels inside their available width, preserve visible keyboard focus treatment, and respect `prefers-reduced-motion`. Do not replace real academic or account data with placeholder content.
