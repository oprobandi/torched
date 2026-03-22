# ADR-002 — Vite + React SPA over Next.js

**Date:** 2025-03-20  
**Status:** Accepted  
**Deciders:** Engineering lead

---

## Context

Torched v1.0 is a **marketing landing page + interactive demo**. It has no
server-rendered data requirements at launch — all content is static or
mock-generated client-side. Two frameworks were evaluated:

| Concern               | Next.js (App Router)    | Vite + React SPA         |
|-----------------------|-------------------------|--------------------------|
| Bundle size (initial) | Larger (RSC runtime)    | Smaller                  |
| Build complexity      | Higher                  | Minimal                  |
| SSR / SSG             | First-class             | Not needed in v1.0       |
| API routes            | Built-in                | Requires separate service|
| Vercel integration    | Native (zero config)    | Requires `vercel.json`   |
| Cold start on Vercel  | Potential (serverless)  | None (static CDN)        |
| Dev startup time      | 3–8 s                   | < 300 ms (Vite HMR)      |

---

## Decision

Use **Vite 5 + React 18** as a single-page application, deployed as a
fully-static bundle to Vercel's CDN. A `vercel.json` rewrite rule handles
client-side routing.

---

## Consequences

### Positive
- Sub-300 ms hot-module replacement dramatically accelerates UI iteration
- No server-side concerns in v1.0 keeps the mental model simple
- Static bundle is globally cached on Vercel's Edge Network with zero
  cold-start penalty
- Smaller dependency surface — no Next.js-specific conventions to learn

### Negative
- No SEO-friendly SSR out of the box; the page is client-rendered. For a
  marketing landing page this is acceptable at v1.0, but social crawlers
  (Twitter Cards, Slack unfurl) will see an empty `<div id="root">` unless
  we add a static `index.html` meta block (already done) or migrate to SSG.
- API routes (for the real Anthropic call, waitlist submission, etc.) will
  need a separate Vercel serverless function or Edge Function — there is no
  `pages/api` convenience. This is planned for v1.1.
- If the project grows into a multi-page app with auth, a Next.js migration
  will be warranted.

---

## Revisit Trigger

Migrate to **Next.js** when any of the following is true:
- A `/dashboard` authenticated route is required
- SEO performance data shows meaningful organic traffic loss
- The Anthropic API call needs a server-side proxy with secret management
  (the v1.1 real-roast feature will likely trigger this)
