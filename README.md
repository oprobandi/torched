# 🔥 Torched — v1.0.0

> AI-powered resume roasting. Brutal honesty. Actionable fixes. Get torched, get hired.

---

## Quick Start

```bash
# Install dependencies
npm install

# Start dev server (http://localhost:5173)
npm run dev

# Production build
npm run build

# Preview production build locally
npm run preview
```

## Deploy to Vercel

```bash
# One-command deploy
npx vercel --prod
```

Or connect your GitHub repo in the [Vercel dashboard](https://vercel.com) for
automatic deploys on every push to `main`.

---

## Project Structure

```
torched-v1.0/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Nav.jsx            ← Scroll-reactive navigation
│   │   ├── Ticker.jsx         ← Fixed marquee strip
│   │   ├── Hero.jsx           ← Landing hero section
│   │   ├── Stats.jsx          ← 4-up stat cards
│   │   ├── Demo.jsx           ← Try-before-signup roaster
│   │   ├── ScoreBreakdown.jsx ← Animated category bar chart
│   │   ├── RoastResult.jsx    ← Burn + Fix reveal list
│   │   ├── Examples.jsx       ← 2-col archive section
│   │   ├── HowItWorks.jsx     ← 3-step process
│   │   ├── Features.jsx       ← 4-up feature grid
│   │   ├── Testimonials.jsx   ← Before/after cards
│   │   ├── FAQ.jsx            ← Animated accordion
│   │   ├── CTA.jsx            ← Final conversion section
│   │   ├── Footer.jsx         ← 4-column footer
│   │   ├── SignUpModal.jsx    ← Two-panel signup modal
│   │   └── Toast.jsx          ← Auto-dismiss notification
│   ├── App.jsx                ← Root compositor
│   ├── constants.js           ← All static / mock data
│   ├── index.css              ← CSS vars, resets, keyframes
│   └── main.jsx               ← ReactDOM entry
├── docs/
│   └── adr/                   ← Architecture Decision Records
├── CHANGELOG.md
├── vercel.json
├── vite.config.js
└── package.json
```

---

## Design System

| Token         | Value                              |
|---------------|------------------------------------|
| `--serif`     | Playfair Display (700, 900, italic)|
| `--mono`      | Space Mono (400, 700)              |
| `--y`         | `#d4f53c` — acid yellow            |
| `--bg`        | `#080808` — near black             |
| `--red`       | `#ef4444` — score red              |
| `--green`     | `#3cf58c` — fix green              |

All colours, fonts, and spacing tokens live in `src/index.css` as CSS custom
properties. Component styles are written as inline React style objects that
reference these variables.

---

## Architecture Decisions

See [`docs/adr/`](./docs/adr/) for the full set of Architecture Decision Records.

Key decisions:
- **Inline styles** over Tailwind/CSS Modules — [ADR-001](./docs/adr/ADR-001-inline-styles.md)
- **Vite SPA** over Next.js — [ADR-002](./docs/adr/ADR-002-vite-vs-nextjs.md)
- **Mock roast data** in v1.0 — [ADR-003](./docs/adr/ADR-003-mock-roast-data.md)

---

## Roadmap

| Version | Milestone                                     |
|---------|-----------------------------------------------|
| v1.0    | ✅ Landing page, try-before-signup, mock roast |
| v1.1    | Live Anthropic API, user dashboard, PDF export |
| v1.2    | Cover letter roasting, shareable roast card   |
| v2.0    | Auth, roast history, LinkedIn import          |

---

## Changelog

See [CHANGELOG.md](./CHANGELOG.md).

---

## License

Proprietary — Torched AI Inc. All rights reserved.
