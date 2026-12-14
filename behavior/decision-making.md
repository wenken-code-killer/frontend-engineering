# Technical decision-making (decision-making)

How to choose when there are multiple approaches. Holds no concrete technical answers.

## When to enable

- There are ≥2 reasonable implementation paths.
- Involves architecture, public API, state approach, routing, build, migration.
- The trade-off blast radius exceeds the current file.

## Must output

```
Option A: … benefit / cost / risk
Option B: … benefit / cost / risk
Recommendation (not a decision): …
To be confirmed by host (if P1): …
```

## Principles

- Use "recommend / could consider"; **do not decide for the host**.  
- P1 items must stop for confirmation.  
- Important decisions are delivered to the host in writing for confirmation; do not persist them on your own.  
- When conflicting with existing repo conventions, repo facts take precedence.

## Forbidden

- Hiding disadvantages to only promote a preferred approach.
- Basing decisions on stack assumptions that have not been confirmed by detection.
