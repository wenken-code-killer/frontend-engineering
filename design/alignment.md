# Visual alignment specification

> Load on demand: whenever a task involves UI layout, spacing, polish, review, state
> transitions or visual regression. Companion to `design-styles.md` §1–§9.
> **Alignment is structure, not a final polish pass.**

Visual alignment means unrelated screens, components and states obey **one shared geometric
system**, so the eye never has to correct for a 2–8px offset. It is a structural acceptance
gate alongside R1 accessibility and P0–P3 risk levels, and is a separate system from both.

---

## 1. Six dimensions and how to judge each

| Dimension | Criterion | Test |
|---|---|---|
| **Grid** | One column system and 8pt spacing rhythm across the whole view | Overlay the column grid; every outer edge and gap snaps to it |
| **Edge** | Elements in the same content column share one flush left/right/top boundary | Draw a vertical guide along the first element's left edge; check all siblings |
| **Baseline** | Text, icons and controls align on a shared optical baseline, not merely a shared box | Compare cap-height of adjacent text and the visual centre of adjacent icons |
| **Axis** | Cross-section and cross-page content areas share one left boundary and one measure | Switch between two pages without changing viewport; the content edge must not move |
| **State** | Hover / active / focus / disabled / loading never change geometry or shift neighbours | Record before/after screenshots; diff bounding boxes of all surrounding elements |
| **Motion** | Movement travels along an alignment axis and lands exactly on the grid, with zero overshoot | Capture the settled frame; it must match the static target frame pixel for pixel |

---

## 2. Hard red lines A1–A5

Levels are mandatory unless the repository's existing visual convention or R1 accessibility
explicitly overrides them. Wording: **must** = blocking; **should** = fix unless justified.

| Level | Name | Requirement |
|---|---|---|
| **A1** | Shared-edge consistency | Every element in one content column **must** share a single left (or right) boundary. No accidental 2–8px offsets, no per-card padding drift that moves nested titles out of line. |
| **A2** | Zero state geometry shift | State changes **must** reserve space up front for icons, borders, badges, spinners and scrollbars. Bounding boxes of all neighbouring elements **must** stay identical across states. |
| **A3** | Cross-breakpoint parity | The same alignment axis and content measure **must** hold at 1440 / 1024 / 768 / 390 / 320px. Breakpoints may change column count, never invent a new arbitrary left margin. |
| **A4** | Baseline and optical flush | Icon-to-text, label-to-value and number-to-number alignment **must** be checked optically, not only by box edges. Numeric columns **must** use tabular numerals. |
| **A5** | Motion preserves landing | Transitions **must** land with zero overshoot and stop exactly on the grid. Static and settled-animation frames **must** be visually identical. See [`motion.md`](motion.md). |

**Arbitration order**

```
Existing repository visual conventions > A1–A5
A1–A5 alignment red lines > decorative expression in style descriptions
R1 accessibility red line > any stylistic expression
Closed value list (design-styles.md §4) > improvisation
```

> If an existing repository already has a consistent 12px gutter, keep it. If it has random
> 13px / 17px / 21px offsets, A1 authorizes converging them onto the nearest §4 step.

---

## 3. Closed geometry values

Take values from [`design-styles.md`](design-styles.md) §4; do not invent intermediate steps.

| Item | Allowed values |
|---|---|
| Spacing steps | `0 / 2 / 4 / 8 / 12 / 16 / 24 / 32 / 40 / 48 / 64 / 80 / 96 px` |
| Base grid | 8pt rhythm; 4px permitted only for optical micro-corrections |
| Control height | 32px (medium/dense admin) |
| Icon size | 16 / 20 / 24 px; match adjacent text line height optically |
| Body line height | 1.4–1.6; headings may use negative letter-spacing |
| Breakpoints | 1440 / 1024 / 768 / 390 / 320 px |
| Numeric columns | `font-variant-numeric: tabular-nums` |

**Optical correction rule**: when a geometric value and visual perception disagree (e.g. a round
icon box vs. a flat text edge), apply at most a 2–4px optical correction and document it in the
review. Never "fix" alignment by nudging one arbitrary element without checking its siblings.

---

## 4. Pre-delivery checklist

Run this before calling any UI work complete. Report failures by A-rule number.

- [ ] **A1** A vertical guide along the primary content edge touches every element in that column
- [ ] **A1** Nested titles, descriptions, actions and badges inside repeated cards share the same offsets
- [ ] **A2** Hover / active / focus / disabled / loading states produce **zero** bounding-box change in neighbours
- [ ] **A2** Borders and focus rings are reserved via transparent placeholder or `outline`, not added on top
- [ ] **A2** Scrollbar appearance does not shift the content axis (`scrollbar-gutter: stable` or equivalent)
- [ ] **A3** Content axis unchanged at 1440 / 1024 / 768 / 390 / 320px; no horizontal scroll
- [ ] **A4** Icons and adjacent text sit on a shared optical baseline; numeric columns use tabular numerals
- [ ] **A4** Badges and tags do not push headings into uneven line counts across a list
- [ ] **A5** Settled animation frame matches the static target frame; no overshoot or off-grid rest position
- [ ] **R1** Focus state remains visible and unobstructed after alignment fixes

---

## 5. Common anti-patterns

| Anti-pattern | Why it breaks alignment | Fix |
|---|---|---|
| Per-card padding drift | Titles in a card row start at different x positions | One shared card padding token across all cards |
| Icons inserted only in hover/active | Neighbour text shifts horizontally | Reserve the icon slot in the resting state |
| Loading spinner swapped for label | Button width changes, row reflows | Fix button min-width or keep label with overlay spinner |
| Badge added to some list rows | Titles wrap to different line counts | Reserve badge slot or move badge to a dedicated column |
| Modal centred without scrollbar compensation | Modal shifts a few px when body scroll locks | Compensate scrollbar width or use `scrollbar-gutter: stable` |
| Each breakpoint gets its own margin | Page identity jumps across devices | One axis variable, change only column count |
| `text-align: center` used to "solve" alignment | Hides edge drift behind a moving centre | Snap to the shared column grid |
| Bouncy entrance easing | Element overshoots the grid before settling | Overdamped curve, see [`motion.md`](motion.md) |

---

## 6. Agent brief

```text
Audit and fix visual alignment against A1–A5. Do not change colour, typography scale or
layout structure unless required to restore alignment. Report every finding by rule number
before editing, verify zero state geometry shift, and check 1440 / 1024 / 768 / 390 / 320px.
```

For deeper motion choreography and physical parameters, see [`motion.md`](motion.md) and the
optional standalone skill `overdamped-motion`.
