# Changelog

All notable changes to **Torched** are documented here.  
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).  
Versioning follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [Unreleased]

### Fixed
- `deploy` script changed from `vite build && vercel --prod` to `vercel --prod` only.
  Local Vite builds crash in Termux due to the workbox/terser incompatibility
  (same root cause as shaka-zulu v1.1.0). Vercel CI builds cleanly — no local
  build step needed for deployment. `npm run dev` still works locally.
- Added `--host` flag to `dev` script so the local server is accessible from
  Android Chrome on the same device (`http://localhost:5173`).
- Added `.gitignore` (was missing from initial zip).
- Added `setup.sh` one-shot Termux bootstrap script.

### Planned
- Cover letter roasting mode (v1.1)
- Real Anthropic API integration replacing mock roast
- User dashboard with roast history
- PDF export via `@react-pdf/renderer`
- Shareable roast card (OG image generation via Vercel OG)
- LinkedIn resume import via OAuth
- Mobile-responsive layout pass
- Dark/light theme toggle
- Roast streak / gamification layer

---

## [1.0.0] — 2025-03-22

### Added
- **Landing page** — full single-page marketing site with hero, stats,
  demo, examples, how-it-works, features, testimonials, FAQ, CTA, and footer
- **Try-before-signup demo** — guests can paste resume text and receive a
  mock roast (3 burns + 3 fixes) with no account required
- **ScoreBreakdown** — animated category bar chart (Clarity, Impact,
  Keywords, Formatting, Originality) rendered on roast result
- **Roasting progress UI** — 5-stage progress indicator with `ShieldCheck`
  tick animation and linear progress bar
- **SignUpModal** — two-panel modal (perks left / form right) with
  name + email fields, Google / LinkedIn SSO stubs, and success step
- **Toast notifications** — bottom-centre toast with animated progress bar
  and auto-dismiss after 2.4 s
- **Ticker** — fixed yellow marquee strip with social-proof copy
- **FAQ accordion** — animated max-height expand/collapse, 5 entries
- **Testimonials** — three before/after cards with score badge and avatar
- **Footer** — four-column link grid, brand tagline, version stamp
- **Nav** — scroll-reactive glassmorphism with sign-up CTA
- **`constants.js`** — all static data extracted to a single source of truth
- **`index.css`** — CSS custom properties, global resets, and all keyframes
- **`vercel.json`** — SPA rewrite rule + asset cache headers
- **Vite** build toolchain configured (`@vitejs/plugin-react`)
- **Favicon** — SVG flame-on-yellow icon

### Design decisions
- Inline styles throughout (zero Tailwind / CSS Modules) — see ADR-001
- React + Vite (no Next.js) — see ADR-002
- Mock roast data (no live API) — see ADR-003
- Space Mono + Playfair Display type pairing — see ADR-005

---

## [0.2.0] — 2025-03-21  *(internal design iteration)*

### Added
- Merged v1 (inline styles) and v2 (Lucide icons + stronger copy) builds
- Adopted `cursor: crosshair` on archive example rows
- `ping` ring animation on Flame icon during roasting phase
- `zoomIn` entrance on roast result panel
- Lucide `ShieldCheck` ticks on completed roasting stages
- Two-column Examples section (editorial left / list right)
- Red pill tags on example rows replacing plain emoji tags
- Stronger CTA copy: "Ignite My Career Now", "Evidence of Failed Careers"
- FAANG / Y Combinator trust-marker strip in CTA

### Changed
- Logo updated from text + emoji to Flame icon in yellow box
- Score display changed to large italic red serif `3.2/10`
- Stats card `9.8/10 Brutality Score` added (replaced generic `🔥 Vibes`)

---

## [0.1.0] — 2025-03-20  *(initial prototype)*

### Added
- First working prototype: hero, basic textarea demo, mock result,
  minimal sign-up modal
- Acid yellow (`#d4f53c`) on near-black (`#080808`) colour system
- Playfair Display + DM Mono initial type pairing
- Roast stage progress (emoji-only, no icons)
- Basic sticky nav
