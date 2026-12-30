# Motion baseline (overdamped, alignment-preserving)

> Load on demand: whenever a task involves transitions, hover/enter states, page changes,
> loading feedback or animation review. Companion to [`alignment.md`](alignment.md) and
> `design-styles.md` §1–§9.
> This is a **compact baseline**. Full physical parameters, alignment-during-motion checks
> and choreography recipes live in the optional standalone skill `overdamped-motion`.

---

## 1. Three hard principles

| # | Principle | Meaning |
|---|---|---|
| **M1** | **Overdamped, never bouncy** | Motion approaches its target monotonically. No overshoot, no spring bounce, no elastic settle. |
| **M2** | **One-take choreography** | A state change is one continuous movement, not a staggered cascade of per-card fade-ups. Entrance moves as a single composition. |
| **M3** | **Alignment-preserving landing** | Movement travels along an alignment axis and stops exactly on the grid. The settled frame is identical to the static target frame (A5). |

A useful mental model: **mass / stiffness / damping with damping ratio ζ ≥ 1**. Critical
damping (ζ = 1) is the fastest non-overshooting settle; over-damping (ζ > 1) feels heavier and
calmer. Under-damping (ζ < 1) is prohibited in product UI.

---

## 2. Closed parameter baseline

Values are compatible with `design-styles.md` §1 and §4. Use these instead of inventing
per-component durations.

| Usage | Duration | Curve / model |
|---|---|---|
| State colour / hover feedback | 200–300ms (hover colour never < 200ms) | `cubic-bezier(0.22, 1, 0.36, 1)` or equivalent ease-out |
| Small displacement (≤ 16px) | 180–240ms | Overdamped ease-out, zero overshoot |
| Panel / drawer / one-take entrance | 260–500ms | Single choreography; translate along alignment axis |
| Press feedback | 90–140ms | `scale(0.97)` only; no bounce back |
| Loading | Indefinite skeleton | Skeleton screens instead of spinners; no layout shift (A2) |

**Spring option** (when the stack supports physical springs): choose `damping` high enough that
`ζ = damping / (2 * sqrt(stiffness * mass)) ≥ 1`. Prefer ζ in `1.0–1.3` for responsive controls
and `1.3–1.8` for large surfaces. Do not use presets that visibly overshoot.

**Properties**: animate `transform` and `opacity` only. Never animate `width`, `height`, `top`,
`left`, `margin` or `padding` for layout movement — those cause reflow and A2 violations.

---

## 3. Prohibited

- `bounce`, `elastic`, spring presets with ζ < 1, or any curve that passes its target and returns
- Per-card `fade-up` stagger on a list or grid (M2)
- Entrance that moves an element off its alignment axis before landing (M3, A5)
- Duration < 200ms for hover colour changes, or > 500ms for interactive feedback
- Layout-affecting animated properties, or animations that change a neighbour's bounding box (A2)
- Infinite attention-seeking loops on content that is already readable
- Meaningless motion when `prefers-reduced-motion: reduce` is active

---

## 4. Cancellation and reduced motion

- Every transition **must** be cancellable: a rapid second interaction starts from the current
  visual state, never queues or replays the previous animation.
- Under `prefers-reduced-motion: reduce`, remove displacement and replace it with an instant or
  short opacity-only state change. **The complete final state, focus and content must remain.**
- Motion explains state changes; it never gates access to content.

---

## 5. Acceptance checklist

- [ ] **M1** No frame overshoots the target position in a screen recording
- [ ] **M2** A list or grid enters as one composition, not a staggered wave
- [ ] **M3 / A5** Settled frame matches the static target frame pixel for pixel
- [ ] **A2** All neighbouring bounding boxes stay constant throughout the animation
- [ ] Only `transform` / `opacity` are animated
- [ ] Rapid repeated interaction cancellations leave no stuck or inverted state
- [ ] `prefers-reduced-motion: reduce` preserves full content, semantics and focus

---

## 6. Optional companion

For the complete physical model (mass / stiffness / damping derivations, ζ thresholds,
distance-to-duration mapping), alignment-during-motion patterns, and before/after choreography
examples, install the standalone skill:

**[overdamped-motion](https://github.com/wenken-code-killer/overdamped-motion)**

It is optional and has no hard coupling with this repository: `frontend-engineering` works fully
on its own, and neither skill duplicates the other's instruction body.
