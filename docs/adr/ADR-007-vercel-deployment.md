# ADR-007 — Vercel as Deployment Target

**Date:** 2025-03-21  
**Status:** Accepted  
**Deciders:** Engineering lead

---

## Context

The project needs a hosting platform for v1.0 launch. Candidates evaluated:

| Platform       | Pros                                          | Cons                                      |
|----------------|-----------------------------------------------|-------------------------------------------|
| **Vercel**     | Zero-config Vite support, global CDN, preview URLs, Edge Functions for v1.1 API | Vendor lock-in on serverless functions |
| Netlify        | Similar feature set, good DX                  | Slightly less native Vite integration     |
| Cloudflare Pages | Fastest CDN, Workers for API              | More manual config, Pages is less mature  |
| AWS S3 + CloudFront | Full control, cheapest at scale        | Significant DevOps overhead for a v1.0    |
| GitHub Pages   | Free, trivial                                 | No serverless functions, no preview URLs  |

---

## Decision

Deploy to **Vercel** with the following configuration:

```json
// vercel.json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }],
  "headers": [
    {
      "source": "/assets/(.*)",
      "headers": [{ "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }]
    }
  ]
}
```

- The **rewrite rule** ensures client-side routes (`/dashboard`, etc.) are
  handled by React Router (when added) rather than returning 404
- The **cache header** on hashed assets enables immutable caching — Vite
  content-hashes all JS/CSS filenames on build

---

## Deployment Steps

```bash
# 1. Install Vercel CLI
npm i -g vercel

# 2. Link project (one-time)
vercel link

# 3. Deploy to production
vercel --prod

# Or connect GitHub repo for automatic deploys on push to main
```

---

## Consequences

### Positive
- `vercel --prod` from a cloned repo deploys in under 60 seconds
- Every pull request gets a unique preview URL — enables stakeholder review
  without branch deployments
- Vercel Edge Functions (v1.1) will proxy the Anthropic API call without
  exposing the key client-side
- Analytics, Web Vitals, and deployment logs available in the Vercel dashboard
  at no additional cost on the Hobby plan

### Negative
- Vercel's free tier has a 100GB bandwidth / month limit; a viral launch
  could exceed this. Upgrade to Pro ($20/mo) if traffic spikes
- Serverless functions (v1.1 API proxy) have a 10 s timeout on Hobby —
  Anthropic calls may need streaming to stay within this budget
- Long-term vendor dependency: migrating away from Vercel requires replacing
  `vercel.json` configuration and any Edge Function code

---

## Environment Variables

For v1.1, add the following in the Vercel dashboard under Project → Settings → Environment Variables:

| Key                    | Environment  | Description                    |
|------------------------|--------------|--------------------------------|
| `ANTHROPIC_API_KEY`    | Production   | Anthropic API key (server-only)|
| `VITE_APP_VERSION`     | All          | Injected build version string  |

Never prefix server-only secrets with `VITE_` — Vite inlines `VITE_*` vars
into the client bundle at build time.
