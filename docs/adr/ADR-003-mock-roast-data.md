# ADR-003 — Mock Roast Data for v1.0 Launch

**Date:** 2025-03-21  
**Status:** Accepted  
**Deciders:** Product & Engineering

---

## Context

The core value proposition of Torched requires calling a large language model
(Anthropic Claude) to analyse resume text and return roast feedback. At v1.0
launch this integration is **not live**. Two options were considered:

1. **Wire up the real Anthropic API** before launch
2. **Ship mock data** and validate the UX / funnel before incurring API costs

---

## Decision

Ship v1.0 with **hardcoded `MOCK_ROAST` and `SCORE_BREAKDOWN` data** from
`src/constants.js`. The UX flow (paste → roasting animation → result reveal →
sign-up gate) is fully functional; only the AI analysis is simulated.

This is explicitly a **build-measure-learn** decision: validate that the try-
before-signup funnel drives sign-ups before investing engineering time in the
real API integration.

---

## Consequences

### Positive
- Launch-ready today with zero API key management, no rate-limit handling,
  no prompt engineering cycle
- UX flow is fully testable and demoable
- Users experience the intended journey; conversion data is meaningful
- No cost until real traffic is validated

### Negative
- Users receive identical feedback regardless of their resume content — this
  will be obvious to anyone who submits twice or shares their result. The
  mock copy is generic enough to feel plausible for most resumes, but it is
  a deception that must be resolved before any paid tier
- Cannot A/B test roast quality or tone without real generations
- Early sign-ups may have inflated expectations of AI quality

### Mitigations
- The mock copy is written to be plausible for any resume ("team player",
  employment gaps, buzzword skills are near-universal)
- Sign-up confirmation email will set expectations: "Your personalised AI
  roast is being prepared"
- v1.1 real API integration is the top engineering priority post-launch

---

## Revisit Trigger

Replace mock data with live Anthropic API call in **v1.1**, gated behind
account creation to control costs. Implement server-side proxy (Vercel Edge
Function) to keep the API key out of the client bundle.
