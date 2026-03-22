# ADR-004 — Component File-Per-Concern Structure

**Date:** 2025-03-21  
**Status:** Accepted  
**Deciders:** Engineering lead

---

## Context

The initial prototype was a single ~500-line `.jsx` file. As the design grew
to include 10+ distinct sections (Nav, Ticker, Hero, Stats, Demo, Examples,
HowItWorks, Features, Testimonials, FAQ, CTA, Footer) plus utility components
(SignUpModal, Toast, ScoreBreakdown, RoastResult), a structure decision was needed.

Options considered:

1. **Single file** — fastest to prototype, increasingly hard to navigate
2. **Feature folders** (`/demo/Demo.jsx`, `/demo/RoastResult.jsx`) — good for
   large teams with multiple features in flight simultaneously
3. **Flat `components/` folder** — one file per component, all in one directory

---

## Decision

Use a **flat `src/components/` directory** with one file per component. Shared
static data lives in `src/constants.js`.

```
src/
  App.jsx              ← root compositor
  main.jsx             ← ReactDOM entry
  index.css            ← global tokens + keyframes
  constants.js         ← all static/mock data
  components/
    Nav.jsx
    Ticker.jsx
    Hero.jsx
    Stats.jsx
    Demo.jsx
    ScoreBreakdown.jsx
    RoastResult.jsx
    Examples.jsx
    HowItWorks.jsx
    Features.jsx
    Testimonials.jsx
    FAQ.jsx
    CTA.jsx
    Footer.jsx
    SignUpModal.jsx
    Toast.jsx
```

---

## Consequences

### Positive
- Every section of the page is independently editable in isolation
- `App.jsx` reads as a clean table-of-contents for the whole page
- No barrel files or index re-exports to maintain at this scale
- `constants.js` as a single data source means copy changes require
  editing exactly one file

### Negative
- As the app grows (dashboard, auth, multi-page), a feature-folder
  structure will be needed. The flat layout will become unwieldy beyond
  ~25 components
- No colocation of component-specific hooks or sub-components; these
  will need to live in the same file or prompt a refactor

---

## Revisit Trigger

Adopt feature folders when the component count exceeds 25 or when any
route beyond `/` is added to the application.
