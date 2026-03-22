# ADR-006 — No State Management Library in v1.0

**Date:** 2025-03-21  
**Status:** Accepted  
**Deciders:** Engineering lead

---

## Context

As the component count grew, a question arose about whether to introduce a
state management library (Zustand, Jotai, Redux Toolkit). The shared state
in v1.0 is minimal:

| State              | Owner     | Consumers                        |
|--------------------|-----------|----------------------------------|
| `showModal`        | `App`     | `Nav`, `Hero`, `CTA`, `Demo`     |
| `toast`            | `App`     | `Toast`                          |
| `resumeText`       | `Demo`    | local only                       |
| `phase`            | `Demo`    | local only                       |
| `roastProgress`    | `Demo`    | local only                       |
| `step` (modal)     | `SignUp`  | local only                       |
| `open` (FAQ item)  | `FAQ`     | local only                       |

---

## Decision

Use **React's built-in `useState` and prop-passing only**. No Zustand, Jotai,
Context, or Redux in v1.0.

`App.jsx` owns the two pieces of truly shared state (`showModal`, `toast`) and
passes handlers down as props. All other state is local to the component that
owns it.

---

## Consequences

### Positive
- Zero additional dependencies
- State flow is explicit and traceable by reading `App.jsx`
- No boilerplate (stores, providers, selectors)
- New contributors can understand the full state model in under 5 minutes

### Negative
- Prop drilling will become painful if shared state grows beyond 3–4 items
- No devtools for state inspection (Redux DevTools, Zustand devtools)
- If the dashboard (v1.1+) shares roast history, session, and user state
  across multiple pages, this approach will not scale

---

## Revisit Trigger

Introduce **Zustand** (preferred for its minimal API and no-provider pattern)
when any of the following is true:
- More than 5 distinct shared-state values exist in `App.jsx`
- Any state needs to be shared between two sibling subtrees more than
  2 levels deep
- A `/dashboard` route is added requiring persistent session state
