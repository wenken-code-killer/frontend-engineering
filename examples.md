# Examples (correct execution examples)

## Example 1: Taking over a Vue3 + Vite admin dashboard to change table filters

1. Read `behavior/README.md`
2. `project-detector` → detect Vue3 / TS / Vite / admin dashboard
3. `task-routing` → task type "new feature" → thinking → implementation-strategy → modification; framework details from the docs matching the Vue 3 version; do not read design
4. thinking: goal / success criteria / assumptions
5. implementation-strategy: reuse the existing in-repo filter component, do not create a new one
6. modification: change only the relevant columns and request parameters
7. validation: filter empty state / error state
8. completion report + settle-in decision

## Example 2: Platform-locked project (skill routing)

```
**Task Analysis**
Detection summary: a platform-locked frontend project (illustrative)
**Skill Routing**
- frontend-engineering: general engineering discipline, modification discipline, project detection, task routing
- If the host supports multiple skills in parallel and the matching specialized skill is installed: suggest enabling it in parallel to obtain platform lifecycle / limits / official APIs
- Otherwise: official docs + repository facts; capability gaps may be recorded
Forbidden: this skill fabricating official details of that platform
```

This skill **runs independently** and does not hard-depend on any specialized skill. See "Stack stance: no bundled framework knowledge" in [SKILL.md](SKILL.md).

## Example 3: Design style selection (full walk through the design layer)

**User request**: "Build a product landing page for an AI writing tool; it should feel premium but not cold."

1. Read `behavior/README.md` → `project-detector` confirms a marketing landing page / no existing visual conventions
2. `task-routing` → task type "style selection" → planned read of `design/design-styles.md` §10
3. §10.2 six-family matrix → hits **C Typography and Color Order** (high information density, needs a scannable order)
4. Open only one family file, `design/styles/03-typography.md`, compare "applicable contexts" → choose `editorial` or `swiss-style`
5. Self-check the nine iron rules in §10.1 one by one; color values / spacing / radii **come only from** the §1 foundation and the §4 closed list
6. If a gradient is used, only one from the §1 gradient whitelist is allowed (Hero headline text)
7. Output four items: why this choice / visual rules / explicit prohibitions / acceptance criteria (1440 / 1024 / 768 / 390 / 320px)

**Wrong approach**: opening 6 family files at once, inventing color values from the style description, treating the R1 accessibility red line (or iron rule 7) as "optional".

## Example 4: Visual alignment audit (A1–A5 before editing)

**User request**: "The dashboard looks off — fix the alignment and the jump when submitting."

1. Read `behavior/README.md` → `project-detector` → confirm stack and existing layout conventions
2. `task-routing` → visual alignment → read `design/alignment.md` + `design/design-styles.md` §1–§9 (2 files, no `styles/` family file)
3. Emit findings **before** editing, by rule number:
   - A1: card titles start 8px/12px/16px from their card edges across a 3-card row
   - A2: submit button swaps label for a spinner, shrinking by 18px and shifting the footer
   - A3: 390px breakpoint uses a 20px margin while 1440px uses 32px
   - A5: panel entrance overshoots the shared axis by 6px before settling
4. Fix only the alignment causes: unify card padding token, reserve button width, set one axis variable, replace entrance curve with the [`design/motion.md`](design/motion.md) overdamped baseline
5. Verify: vertical guide along the shared edge; bounding-box diff across hover/active/loading; 1440 / 1024 / 768 / 390 / 320px parity; settled animation frame equals static target

**Wrong approach**: tweaking individual margins until it "looks right", adding CSS without reporting A-rule findings, or rewriting the whole layout.
