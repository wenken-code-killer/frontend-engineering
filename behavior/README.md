# Behavior layer (behavior)

Constrains **how the AI thinks and executes**. Holds no technical knowledge.

## Boundaries

| Belongs to behavior | Does NOT belong to behavior (must not be written here) |
|---------------|---------------------------|
| Way of thinking | Technical knowledge / API docs |
| Modification discipline | Project experience / pitfall details |
| Validation requirements | Concrete business rules |
| Engineering principles | Summaries of framework native capabilities |
| Technical decision-making | Code templates and pattern libraries |
| Minimal implementation / restraint | Concrete implementation code or business solution text |

Knowledge lives in: `design/` (visual design) · `reference.md` · `pitfalls.md` · `rules/`.  
Detection lives in: `project-intelligence/`.

Framework API / configuration / lifecycle **is not inside this Skill**: defer to the repo dependency versions + the corresponding official docs.

## Relationship with other layers

```
project-intelligence  → detect environment, determine task type and routing
behavior              → control "how to do it"
design                → provide visual design knowledge
rules                 → candidate experience (≤3 entries, via catalog)
```

## Loading rules (mandatory)

**Before executing any task** you must read this file.

Then load on demand by task stage (do not read all of behavior at once):

| Stage | Read |
|------|------|
| Requirement analysis / unclear task | [thinking.md](thinking.md) |
| **New feature / page / component / architecture / refactor / performance / migration** | **[implementation-strategy.md](implementation-strategy.md)** |
| About to change code | [modification.md](modification.md) |
| Feature done / final validation | [validation.md](validation.md) |
| Architecture or approach choice | [decision-making.md](decision-making.md) |
| Before commit / before completion report | [code-review.md](code-review.md) |
| Need principle calibration | [engineering-principles.md](engineering-principles.md) |

**implementation-strategy** decision chain: confirm the problem is real → look for what already exists in the repo → use mature/official capabilities → minimal viable → any addition must justify its value → simple without lowering quality → understand context before changing.

Trivial tasks may read only this README + key points of modification; still forbidden to add files or abstraction layers without cause.

## Long-term growth (mandatory judgment, no padding)

After finishing, judge:

- Is it **reusable** (still holds across pages/repos)
- Is it **worth settling into** (has reproduction or clear value)
- Does it affect **future development** (shared conventions, patterns, decision boundaries)

If worth it: give the reusable key points in the reply; whether to write into `pitfalls.md` / `rules/` is confirmed by the host.  
A single-repo special case must not be promoted to general experience.

**Forbidden**: recording worthless content just to pad the count.
