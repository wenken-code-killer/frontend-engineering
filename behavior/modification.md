# Code modification discipline (modification)

Constrains "what to change and what not to". Consistent with the SKILL's minimal modification and P0–P3.

## Must

1. **Only modify code relevant to the current task** — files and diffs should map back to the task goal.
2. **Keep existing code style** — naming, indentation, composition/options style, directory conventions follow the repo.
3. **Prefer reusing existing capabilities** — existing components, utilities, request wrappers, style variables take priority over new parallel implementations.
4. **Analyze modification impact** — public API, global state, routing, build config, callers.
5. **Remove dead code created by this change** — dead imports, deprecated branches, temporary commented-out logic.

## Forbidden

- Optimizing unrelated code along the way.
- Refactoring without reason ("tidy it up while I'm here").
- Adding complex abstraction for future unknown requirements (premature design).
- Modifying modules that currently work and are unrelated to the task.
- Expanding public API / global state / routing without escalating to a confirmation item.

## When scope drifts

Stop immediately: revert unrelated changes, or escalate to P1 to explain the impact to the user before continuing.
