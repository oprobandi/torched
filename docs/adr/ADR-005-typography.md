# ADR-005 — Playfair Display + Space Mono Type Pairing

**Date:** 2025-03-20  
**Status:** Accepted  
**Deciders:** Design lead

---

## Context

Typography is the primary carrier of brand personality for Torched. The product
sits at the intersection of **brutal honesty** and **editorial authority** — it
needs to feel like a publication that isn't afraid to tell you you're wrong,
not a friendly SaaS tool.

Several pairings were explored:

| Display             | Body/Mono       | Verdict                                       |
|---------------------|-----------------|-----------------------------------------------|
| Playfair Display    | Space Mono      | ✅ Chosen — editorial serif + terminal mono   |
| Editorial New       | Söhne Mono      | Too expensive (Klim licence)                  |
| GT Sectra           | JetBrains Mono  | Strong but GT Sectra requires licence         |
| Cormorant Garamond  | DM Mono         | Too delicate; loses punch at large sizes      |
| Anton               | Space Mono      | Too aggressive; loses editorial credibility   |

---

## Decision

**Playfair Display** (700, 900, italic variants) as the display / heading
typeface, paired with **Space Mono** (400, 700) for all UI text, labels,
body copy, and code-adjacent contexts.

Both fonts are served from Google Fonts (preconnect headers in `index.html`).

---

## Rationale

**Playfair Display** — A high-contrast serif with strong vertical strokes and
elegant italic forms. Used in italic-heavy headlines it evokes magazine covers
and opinion journalism. The 900 weight in italic at large sizes is the defining
visual of the brand.

**Space Mono** — A fixed-width typeface designed for UI use. Avoids the
clinical coldness of JetBrains Mono while retaining the functional, terminal
aesthetic. The monospace rhythm reinforces Torched's "diagnostic system" framing
(burn counts, scores, stage indicators).

The contrast between the two faces — warm editorial serif vs. cold terminal
mono — mirrors the product's core tension: honest feedback delivered with flair.

---

## Consequences

### Positive
- Both fonts are free and served from Google's CDN with zero licensing risk
- Playfair italic 900 is visually distinctive at hero scale; not a common
  SaaS choice — strongly differentiates the brand
- Space Mono's fixed-width grid reinforces the "system output" language used
  throughout the roast result UI

### Negative
- Google Fonts adds a render-blocking request on first load; mitigated by
  `<link rel="preconnect">` and `display=swap` in the URL
- Space Mono has limited language support; non-Latin characters fall back to
  system monospace. Internationalisation is deferred to a future milestone.
- No variable font available for either face; four separate font files are
  loaded (PF 700, PF 900, PF italic variants, SM 400, SM 700)

---

## Revisit Trigger

If performance audits show font loading as a Core Web Vitals bottleneck,
self-host both fonts via `/public/fonts/` and update `@font-face` declarations
in `index.css`. This would also remove the Google Fonts external dependency.
