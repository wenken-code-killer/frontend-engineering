# Task routing (task-routing)

Based on the detection results, determine the **task type, routing, and files to read**. This Skill does not build in framework knowledge, so here we do not pick
"knowledge files", only the combination of **discipline + design knowledge + repo facts + official docs**.

## Algorithm

1. Read the [Project detection] card (language / framework / build / type / state / task mode).
2. Determine the task type → look up the table below for "must read" and "read on demand".
3. Determine routing: generic task → base Skill only; platform-locked → output [Skill routing] (suggest enabling a specialized skill only when the host supports multiple parallel skills).
4. A single task usually opens **6–8** files (behavior + rule anchors + design, excluding repo source); hard caps: at most **2** design files and **3** rules.
5. No match → keep only behavior + repo facts; for framework details consult official docs, **do not fabricate**, **do not copy** external Skills.

## Task type routing table

| Task type | Must read | Read on demand | Routing |
|----------|------|--------|------|
| Local bug / style tweak | modification | adjacent pitfalls entries | Base Skill only |
| New page / component / feature | thinking → implementation-strategy → modification | engineering-principles | Base Skill only |
| UI / visual / design system / poster single page | thinking | `design/design-styles.md` §10.0 (mode gate) + §1–§9; UI entry discipline in `behavior/implementation-strategy.md` | Base Skill only |
| Style naming / selection / writing a design prompt | thinking | `design-styles.md` §10.0 → §10 → the matching **single** family file in `design/styles/` | Base Skill only |
| Data charts / visualisations | thinking | `design/charts.md` (**replaces** `design-styles.md` §1–§9, never stacked) + `design/alignment.md` | Base Skill only |
| Architecture change / technology migration | thinking → decision-making → implementation-strategy | existing repo conventions; target stack official migration docs | Depends on stack |
| Performance optimization | thinking → implementation-strategy → validation | first capture observable metrics, then consult target stack official performance docs | Depends on stack |
| Security review | thinking → code-review | P0 forbidden items + hard constraints 6 | Base Skill only |
| Platform-locked stack (mini program / deep meta-framework etc.) | modification | **generic engineering discipline only**; platform details via official docs | Suggest parallel specialized skill (when host supports) |
| Cross-stack / technology selection consulting | decision-making | engineering-principles | Depends on stack |

## Where framework knowledge comes from

| What is needed | Source (by priority) |
|----------|------------------|
| Framework version currently in use | `package.json` dependencies / lock file (**fact**) |
| API, config options, lifecycle | official docs of the corresponding version (**sole authority**) |
| Existing project conventions | nearby implementations in the repo (**takes priority over any general advice**) |
| Generic engineering discipline | behavior / rules / pitfalls of this Skill |

**Forbidden**: writing framework API from memory; applying A-framework experience to a B-framework repo without stating it; substituting blogs for official docs to draw conclusions.

## Conflict priority

```
repo facts
  > target stack official docs (matching current dependency versions)
  > design/ (visual decisions, with existing repo visual conventions taking priority)
  > behavior / rules / pitfalls (discipline and experience)
```

## Forbidden

- Assuming a certain `knowledge/` file exists in this Skill — it has been removed.
- Writing unconfirmed framework details as facts.
- Creating summary files inside this Skill to fill in framework knowledge.
- Forming a skill-call loop (base → specialized → base).
- Opening all `design/styles/` family files at once for "style selection"; cross-family comparison at most 2 and must be explained in [Task analysis].

## Output

Write in [Task analysis]:

```
[Skill routing]: base Skill only / suggest enabling in parallel … (when host supports multiple skills)
Task type:
Files to read:
- behavior/…
- design/… (if visual is involved)
- Official docs: (framework + version)
Deliberately excluded: …
```
