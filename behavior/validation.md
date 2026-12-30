# Validation requirements (validation)

Before claiming any change is done, you must go through validation thinking. Depth varies with task type.

## General checks (every time)

- Did it solve the original problem / meet the success criteria?
- Does it affect existing features (adjacent paths, callers of shared components)?
- Does it need tests or a manual regression checklist?
- Are there compatibility issues (browser, Node, old data, old routes, build target)?
- Does it affect performance (re-renders, bundle size, long lists, uncleared subscriptions)?

If the change touches layout or UI, run `node scripts/alignment-check.mjs <url>` and report findings by rule number (A1–A4; the script prints `NOT CHECKED` for the rules it cannot judge). Rule definitions live in `design/alignment.md` — do not restate them in the report.

## By task type

### Bug fix

```
Reproduce the problem → write the verification method → fix → confirm it passes via the verification method
```

Without reproduction evidence, you must not claim "fixed".

### New feature

```
Confirm requirement → implement → verify the feature (including empty state / failure state, unless the user only wants the happy path)
```

### Refactor / migration

```
Observable baseline before change → change → equivalent verification after change
```

No baseline is treated as high risk; confirm before acting.

### Performance optimization

```
Bottleneck hypothesis → change one place → verify with observable metrics or phenomena → then decide the next place
```

Forbidden: evidence-free "optimize everything".

## Forbidden

- Changing without verifying.
- Using "should be fine" in place of a validation conclusion.
- Writing unproven paths into "verified".
