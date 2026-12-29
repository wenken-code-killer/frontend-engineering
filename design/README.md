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
| `alignment.md` | Visual alignment specification: six dimensions, hard red lines A1–A5, closed geometry values, pre-delivery checklist |
| `motion.md` | Overdamped motion baseline: M1–M3 principles, closed duration/curve table, prohibited patterns |
| `charts.md` | On-demand chart refinement: bars, lines/areas, heatmaps, tooltips (chart tasks only) |
| `styles/*.md` | Six family files: selection criteria / common misuse / ready-made prompts for the Agent |

## Loading discipline (mandatory)

Route by task type; **a single task may open at most 2 design files**. Never read all six family files.

| Task involves | Read |
|---|---|
| UI polish / tokens / anti-AI-slop / colour and type | `design-styles.md` §1–§9 only |
| Visual alignment / flush edges / baseline / state geometry | `alignment.md` + `design-styles.md` §1–§9 |
| Motion / transitions / one-take choreography | `motion.md` + `design-styles.md` §1–§9 |
| Naming / selecting / comparing / writing a style brief | `design-styles.md` §10.0 mode gate → §10 → **one** matching `styles/` family file |
| Data charts / visualisations | `charts.md` **instead of** `design-styles.md` §1–§9 (never stacked) |

Cross-family comparison allows at most 2 family files and must be explained in **Task Analysis**.

## Conflict arbitration

```
Existing repository visual conventions  >  this knowledge
A1–A5 alignment red lines      >  decorative expression in style descriptions
§1 R1 accessibility red lines  >  any style expression
§1 gradient whitelist          >  §2 style cards / §5 composition section
§4 closed value list           >  free improvisation inside style descriptions
```

> Note: **A1–A5** (alignment), **R1–R5** (visual red lines) and **P0–P3** (risk levels) are three separate systems. Do not mix them.

## Sources

Distilled from multi-repository research (anthropics/skills, elayadesign/ai-design-skills, ui-ux-pro-max-skill,
impeccable, awesome-design-skills, poster-generator-skill + open-source UI libraries / admin product trend research),
cross-verified. §10 and `styles/` additionally come from a complete distillation of the public SPICYTATER "design styles" catalog
(2026-11-12, 33/33 entries, 132 sections).
