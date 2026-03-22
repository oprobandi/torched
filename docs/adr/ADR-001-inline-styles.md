# ADR-001 — Inline Styles over Tailwind / CSS Modules

**Date:** 2025-03-20  
**Status:** Accepted  
**Deciders:** Design lead

---

## Context

Torched started as a rapid-iteration prototype where the primary constraint was
**creative velocity** — committing to a visual direction quickly and being able
to change any detail without hunting through class names or stylesheet files.

Three styling approaches were considered:

1. **Tailwind CSS** — utility-first, excellent for teams with shared conventions,
   but requires a compiler step and constrains values to a configured scale.
2. **CSS Modules** — scoped styles, good DX in larger apps, adds file-per-component
   overhead and indirection that slows single-developer iteration.
3. **Inline styles with CSS custom properties** — zero build step overhead,
   values live exactly where they are used, full design system is expressed
   through `:root` variables in `index.css`.

---

## Decision

Use **React inline styles** for all component-level styling, and **`index.css`**
for:
- CSS custom properties (`--serif`, `--mono`, `--y`, `--bg`, etc.)
- Global resets and `body` defaults
- `@keyframes` definitions (which cannot be expressed inline)
- Pseudo-class hover/focus overrides that require a stylesheet (kept minimal;
  most hover states use `onMouseEnter`/`onMouseLeave` handlers)

---

## Consequences

### Positive
- Zero configuration — works out of the box with Vite + React
- Every value is co-located with its component; no context-switching to find
  where a style is defined
- Trivial to apply per-instance overrides without specificity battles
- No purge configuration, no `content` array, no PostCSS pipeline to maintain
- CSS variables give a design-token layer without any tooling

### Negative
- Pseudo-selectors (`:hover`, `:focus`, `::placeholder`) require either
  `onMouse*` handlers or a stylesheet entry — slightly verbose
- Media queries for responsive breakpoints need either JS (`window.innerWidth`)
  or `@media` blocks in `index.css` — responsive pass is deferred to v1.1
- Inline style objects are re-created on every render; for deeply nested lists
  this is a micro-optimisation concern (negligible at current scale)
- No design-token linting or Storybook integration without additional tooling

### Neutral
- Team onboarding requires developers to know CSS-in-JS idioms; Tailwind
  knowledge does not transfer directly. Documented in `README.md`.

---

## Revisit Trigger

If the team grows beyond 3 developers, or if a design system / Storybook
integration is required, migrate to **Tailwind CSS** or **CSS Modules**.
See ADR-002 for related build toolchain context.
