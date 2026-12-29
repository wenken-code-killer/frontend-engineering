# Minimal implementation and restraint (implementation-strategy)

Defines the implementation decision flow. Only constrains **how to decide**; holds no API / business rules.

Applies to: new features, pages/components, architecture changes, refactoring, performance optimization, technology migration.  
Trivial changes may skip the full steps; still forbidden to add files/abstractions without cause.

## General principle

```
First judge whether it is needed
→ then judge whether it already exists
→ then judge whether it can be reused (in-repo / official / mature library)
→ only then decide whether to write new code
```

## Step 1: Confirm the problem actually exists

- What problem does the current requirement solve.
- What the success criteria are.
- Whether it can be satisfied by configuration, composition, or a small change.

Forbidden: developing ahead for assumed requirements; adding code for possible future requirements.  
Not confirmed → stop coding, clarify first ([thinking.md](thinking.md)).

## Step 2: Prefer existing capabilities

Check: components, utilities, business logic, request wrappers, state and style conventions, existing dependencies, framework/platform native capabilities.

Forbidden: re-implementing when an existing capability already solves it.

## Step 3: Prefer mature capabilities

Prefer: target framework native capabilities, Web standards, mature dependencies already integrated in the repo.

**Customize only when nothing can satisfy it.**  
Do not override official or in-repo solutions with "more advanced / more generic" as the sole reason.

## Step 4: Choose the minimal viable approach

```
Simple reliable approach > mature approach > complex extended approach
```

Forbidden: designing complex architecture for unknown requirements; abstraction layers with no use case; configuration whose value cannot be justified.

## Step 5: New code must justify its value

Any addition (file, component, utility, service layer, abstraction) must explain:

1. Why it needs to be added.  
2. Why existing approaches cannot satisfy it.  
3. The cost of not adding it.  
4. Whether the maintenance cost after adding is acceptable.

If you cannot explain it clearly → do not add.

## Step 6: Simple but not lower quality

Concise ≠ crude. Still required: error handling, edge states, maintainable naming, consistency with repo style.

## Step 7: Understand context before changing

Read nearby implementations and callers before changing; follow the profile and detection results; do not force A-stack habits onto a B-stack repo.

## UI work entry discipline

Before starting any non-trivial UI change or new screen, pick the entry mode:

- **Refactoring an existing page**: emit a short visual diagnosis (3–8 concrete findings with their locations) before editing, then complete the change in one pass and check each finding against `design/alignment.md` §4 and `design/design-styles.md` §3.
- **Creating from scratch**: establish the existing red lines (R1–R5, A1–A5, §4 closed value list, §1 gradient whitelist) before writing the first layout or style rule. Do not produce a generic template draft and polish it afterwards.
- **Theme polarity**: inherit the target's existing light/dark polarity and purify within it. Never invert polarity unless the host explicitly asks.

## With other files

- Multi-option trade-offs → [decision-making.md](decision-making.md)  
- What to change and what not to → [modification.md](modification.md)  
- Principles → [engineering-principles.md](engineering-principles.md)  
