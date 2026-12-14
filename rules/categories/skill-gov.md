# Skill governance rules

## R-SKILL-BOUND-001

**The base skill does not depend on specialized skills**
confidence: high · status: confirmed

Enabling a specialized skill in parallel may be suggested; using the body of a specialized skill as this skill's knowledge source or as a hard dependency is forbidden.
related: SKILL.md §Core Operating Model

## R-SKILL-ROUTE-001

**A dedicated stack must emit routing advice**
confidence: high · status: confirmed

When a dedicated stack such as a platform-locked stack is detected, the task analysis must include **Skill Routing**; fabricating official platform details is forbidden.
related: SKILL.md §Core Operating Model

## R-SKILL-OWN-001

**New knowledge is assigned an owner first**
confidence: high · status: confirmed

General → this skill; platform details → specialized skill; project experience → repository facts. Stuffing everything into the base skill for convenience is forbidden.
related: SKILL.md §Knowledge Layering

## R-SKILL-LOOP-001

**No skill call loops and no duplicated knowledge bodies**
confidence: high · status: confirmed

A→B→A is forbidden; multiple skills maintaining the full text of the same domain knowledge is forbidden.
related: SKILL.md §Hard Constraints
