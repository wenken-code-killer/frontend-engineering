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

This skill **runs independently** and does not hard-depend on any specialized skill. See "Tech Stack Stance" in [SKILL.md](SKILL.md).

## Example 3: Design style selection (full walk through the design layer)

**User request**: "Build a product landing page for an AI writing tool; it should feel premium but not cold."

1. Read `behavior/README.md` → `project-detector` confirms a marketing landing page / no existing visual conventions
2. `task-routing` → task type "style selection" → planned read of `design/design-styles.md` §10
3. §10.2 six-family matrix → hits **C Typography and Color Order** (high information density, needs a scannable order)
4. Open only one family file, `design/styles/03-typography.md`, compare "applicable contexts" → choose `editorial` or `swiss-style`
5. Self-check the nine iron rules in §10.1 one by one; color values / spacing / radii **come only from** the §1 foundation and the §4 closed list
6. If a gradient is used, only one from the §1 gradient whitelist is allowed (Hero headline text)
7. Output four items: why this choice / visual rules / explicit prohibitions / acceptance criteria (1440·720·390·320px)

**Wrong approach**: opening 6 family files at once, inventing color values from the style description, treating the P1 accessibility rule in §10 as "optional".
