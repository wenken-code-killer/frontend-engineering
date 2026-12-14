# Thinking before coding (thinking)

Finish your thinking before touching code. Do not code before understanding the requirement.

## Must

1. **Clarify the task goal** — what result the user wants to achieve (restatable in one sentence).
2. **Clarify the success criteria** — what counts as done (observable behavior / UI / data result).
3. **Identify assumptions** — list unverified premises (directories, APIs, clients, business meaning, stack version).
4. **Ask proactively when ambiguity is found** — if goal, scope, client, or acceptance is unclear, ask first; do not guess hard.
5. **No guessing when uncertain** — when files, fields, or business rules are missing, check the repo or ask first.
6. **List options and impact when multiple approaches exist** — write at least the trade-offs and blast radius (see [decision-making.md](decision-making.md)).

## Forbidden

- Coding directly without understanding the requirement.
- Choosing a complex approach by default (complexity must have clear benefit).
- Writing guesses as facts into code or replies.
- Expanding current task scope with "might be needed later".

## Minimal thinking output (non-trivial tasks)

```
Goal:
Success criteria:
Assumptions:
Ambiguity / to confirm:
Proposed approach (if multiple, see decision-making):
Blast radius:
```

This can be merged into the [Task analysis] block of SKILL.md; no need to output two sets.
