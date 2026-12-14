# Design (visual design domain knowledge)

The only built-in domain knowledge layer of this Skill. Framework-agnostic, it applies to visual decisions for Web UI / admin dashboards / landing pages / single-page posters.

## Contents

| Location | Content |
|------|------|
| `design-styles.md` §1 | Shared token foundation · red lines R1–R5 · **gradient whitelist** |
| `design-styles.md` §2 | Four-style distillation cards (Minimalism / Swiss / Editorial / Glassmorphism) |
| `design-styles.md` §3 | Anti-AI-slop checklist |
| `design-styles.md` §4 | Design system generation flow + **closed value list** (color values / spacing / border radius are taken only from here) |
| `design-styles.md` §5–§7 | Landing page conversion skeleton · poster composition decision tree · UI polish command vocabulary |
| `design-styles.md` §8–§9 | Style entry field skeleton · anti-pattern quick reference |
| `design-styles.md` §10 | Panoramic index of 33 styles (nine iron rules · six-family matrix · easily-confused groups · Agent prompt formula) |
| `styles/*.md` | Six family files: selection criteria / common misuse / ready-made prompts for the Agent |

## Loading discipline (mandatory)

1. **Read the `design-styles.md` §10 index first** to locate the matching slug and family file.
2. **Open only the one** `styles/` family file that matches; cross-family comparison is limited to 2 files at most, and must be explained in **Task Analysis**.
3. A single task may use at most 2 design files (`design-styles.md` + 1 family file). Do not read all six.
4. When the task only involves UI polish / tokens / anti-AI-slop, reading §1–§9 is enough; do not open family files.

## Conflict arbitration

```
Existing repository visual conventions  >  this knowledge
§1 R1 accessibility red lines  >  any style expression
§1 gradient whitelist          >  §2 style cards / §5 composition section
§4 closed value list           >  free improvisation inside style descriptions
```

> Note: **R1–R5 in §1 are visual red line levels**, which is a separate system from the **P0–P3 risk levels** in `SKILL.md`.

## Sources

Distilled from multi-repository research (anthropics/skills, elayadesign/ai-design-skills, ui-ux-pro-max-skill,
impeccable, awesome-design-skills, poster-generator-skill + open-source UI libraries / admin product trend research),
cross-verified. §10 and `styles/` additionally come from a complete distillation of the public SPICYTATER "design styles" catalog
(2026-11-12, 33/33 entries, 132 sections).
