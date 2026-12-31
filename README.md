# Frontend Engineering Skill

> **English** · [Chinese](README.zh-cn.md)

<p align="center">
  <img src="assets/logo.jpg" alt="Frontend Engineering logo — fox mascot" width="220">
</p>

<p align="center">
  <img src="assets/hero.svg" alt="Visual alignment gate: before and after" width="100%">
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License: MIT"></a>
  <a href="https://github.com/wenken-code-killer/frontend-engineering/stargazers"><img src="https://img.shields.io/github/stars/wenken-code-killer/frontend-engineering?label=stars&amp;color=teal" alt="GitHub stars"></a>
  <a href="https://github.com/wenken-code-killer/frontend-engineering/releases"><img src="https://img.shields.io/github/v/release/wenken-code-killer/frontend-engineering?label=release&amp;color=blue" alt="Latest release"></a>
  <a href="https://wenken-code-killer.github.io/frontend-engineering/"><img src="https://img.shields.io/badge/showcase-live-teal" alt="Live showcase"></a>
  <a href="SKILL.md"><img src="https://img.shields.io/badge/Agent-Skill-000000" alt="Agent Skill"></a>
  <a href="SKILL.md"><img src="https://img.shields.io/badge/frameworks-agnostic-informational" alt="Framework Agnostic"></a>
  <a href="design/alignment.md"><img src="https://img.shields.io/badge/visual--alignment-first--class-teal" alt="Visual Alignment"></a>
  <a href="design/design-styles.md"><img src="https://img.shields.io/badge/design--styles-33-purple" alt="33 Styles"></a>
</p>

<h3 align="center">Engineering discipline first. Visual alignment by default.</h3>

<p align="center">
  <strong>Install in one command</strong><br>
  <code>npx skills add wenken-code-killer/frontend-engineering -g</code><br>
  <sub>Works with Claude Code · Cursor · Codex · OpenCode · Windsurf · Copilot — or <a href="#install">git clone into any skills directory</a></sub>
</p>

<p align="center">
  <a href="https://wenken-code-killer.github.io/frontend-engineering/"><strong>🌐 Open the live showcase</strong></a> · <a href="https://wenken-code-killer.github.io/frontend-engineering/dashboard.html"><strong>Dashboard demo</strong></a><br>
  Live showcase (bilingual · with compute-dispatch dashboard demo) — no clone needed; try the alignment lab and overdamped motion right in your browser.
</p>

<p align="center">
  A frontend engineering methodology for AI coding agents — enforcing how an agent
  detects a repository, changes code, verifies results, and aligns pixels.<br>
  <strong>No bundled framework knowledge</strong>: facts always come from the repository's
  dependency versions and the matching official docs.
</p>

> [!NOTE]
> This README is written for **humans**. When an agent runs this skill it reads
> [SKILL.md](SKILL.md), which is the single authoritative instruction file.

<details>
<summary><strong>Contents</strong></summary>

- [At a glance](#at-a-glance)
- [What problem does this solve](#what-problem-does-this-solve)
- [What's inside](#whats-inside)
- [Visual alignment is a first-class gate](#visual-alignment-is-a-first-class-gate)
- [Motion baseline](#motion-baseline-overdamped-not-bouncy)
- [33 visual styles](#33-visual-styles)
- [Design stance](#design-stance-why-no-framework-knowledge-base)
- [How it works](#how-it-works)
- [Install](#install)
- [Example prompts](#example-prompts)
- [Runtime security policy](#runtime-security-policy)
- [Relationship to other skills](#relationship-to-other-skills)
- [Roadmap and distribution](#roadmap-and-distribution)

</details>

---

## At a glance

| Question | Answer |
|----------|--------|
| What is it? | An Agent Skill that constrains **how an AI thinks, changes, verifies and aligns** a frontend project |
| What makes it different? | Engineering discipline + **visual alignment as a hard gate** + a 33-style design atlas + a highest-priority runtime security policy |
| What does it not do? | No framework API summaries, no encyclopedia, never invents interfaces from memory |
| Why no framework knowledge? | [Design stance](#design-stance-why-no-framework-knowledge-base) |
| Can I use it right away? | Yes — one `git clone`, [Install](#install) |
| Extra assets? | 33 visual styles, visual alignment spec, anti-AI-slop rules, closed token values, ready-to-use agent prompts |

<p align="center"><code>Repository facts → Task classification → Stage discipline → Alignment gate → Verified completion</code></p>

---

## What problem does this solve

**Engineering failure modes**

- **Fabrication** — it has never seen your repo, yet invents directory names, component names and API endpoints from a mental template of "a typical e-commerce app"
- **Scope creep** — you asked it to check a bug, it refactored three unrelated files
- **Unverified claims** — it says "fixed" with no reproduction evidence and no verification method
- **Stack contamination** — it applies React habits inside a Vue repository and presents them as fact
- **Stale framework memory** — it writes code against an API it remembers from three years ago, not the version you actually have installed

**Visual failure modes**

- **Drifted alignment** — titles, cards, inputs and buttons each sit 2–8px off a shared edge; every breakpoint invents its own left margin
- **Geometry jumping on state change** — hover, active, focus or loading adds a border or icon and shifts the layout beneath it
- **AI-slop styling** — purple/pink gradients, heavy shadows, emoji as icons, centered everything, meaningless bounce
- **Motion that breaks alignment** — cards fade up one by one, overshoot their landing position, or settle off the grid

This skill suppresses them with **behavioral discipline + project detection + routing +
explicit visual gates**. It is a set of constraints, not a prompt collection.

---

## What's inside

| Layer | Assets | Directory |
|---|---|---|
| **Discipline** | 8 stage documents: thinking, implementation strategy, modification, validation, decision-making, code review, engineering principles, README | [`behavior/`](behavior/) |
| **Detection** | 5 documents: project detector, architecture detector, technology detector, task routing, README | [`project-intelligence/`](project-intelligence/) |
| **Design** | 33 visual styles · [visual alignment spec](design/alignment.md) · [overdamped motion baseline](design/motion.md) · anti-AI-slop checklist · closed colour/spacing/radius values · 6 style family briefs | [`design/`](design/) |
| **Rules & reference** | Candidate rule catalog, cross-project index, pitfalls, walkthroughs, closing checklist | [`rules/`](rules/), [`examples.md`](examples.md), [`pitfalls.md`](pitfalls.md) |
| **Showcase & demo** | Bilingual (zh/en) showcase page: alignment lab, overdamped physics bench, F/D mode demos, 33-style family index · standalone compute-dispatch dashboard demo — **[live site](https://wenken-code-killer.github.io/frontend-engineering/)** | [`site/`](site/) |
| **Scripts** | Zero-dependency static validator; browser-driven A1–A4 alignment smoke check (needs Playwright) | [`scripts/`](scripts/README.md) |
| **Security** | Non-bypassable runtime wall + P0–P3 risk levels | [`SKILL.md`](SKILL.md) |

<p align="center">
  <a href="https://wenken-code-killer.github.io/frontend-engineering/dashboard.html"><img src="assets/dashboard-preview.png" alt="Compute control center dashboard demo — open the live version" width="100%"></a>
</p>

---

## Visual alignment is a first-class gate

Most UI review treats alignment as a final polish pass. This skill treats it as a
**structural acceptance criterion**, defined in [`design/alignment.md`](design/alignment.md).

| Dimension | Rule |
|---|---|
| **Grid** | One shared column system and 8pt spacing rhythm; every element snaps to it |
| **Edge** | Related elements share a flush left/right/top edge — no accidental 2–8px offsets |
| **Baseline** | Text, icons and controls align on a shared optical baseline, not just a shared box |
| **Axis** | Cross-section and cross-page content areas share one left boundary and one measure |
| **State** | Hover / active / focus / disabled / loading never change geometry or shift neighbours |
| **Motion** | Movement travels along an alignment axis and lands exactly on the grid, with zero overshoot |

**Hard red lines A1–A5** (in `design/alignment.md`):

```
A1 Shared-edge consistency   → one boundary per content column, no drift
A2 Zero state geometry shift → reserve space for icons, borders, badges and scrollbars
A3 Cross-breakpoint parity   → the same alignment axis at 1440 / 1024 / 768 / 390 / 320px
A4 Baseline & optical flush  → icon-to-text and number-to-number alignment checked optically
A5 Motion preserves landing  → no overshoot, no off-grid rest position
```

When an alignment rule conflicts with a style description, **alignment wins**.
When it conflicts with the repository's existing visual convention, **the repository wins**.

---

## Motion baseline: overdamped, not bouncy

[`design/motion.md`](design/motion.md) defines a compact, framework-agnostic baseline:
**overdamped physics (no overshoot), one-take choreography, alignment-preserving
landing, and cancellable transitions** that respect `prefers-reduced-motion`.

<p align="center">
  <img src="assets/overdamped-curve.svg" alt="Overdamped vs bouncy curve" width="80%">
</p>

For teams that want the full physical parameter model, alignment-during-motion
checks and before/after choreography recipes, an optional standalone skill is
available: **[overdamped-motion](https://github.com/wenken-code-killer/overdamped-motion)**.
Installing it is **completely optional** — this skill has zero hard dependencies and
never duplicates its body.

---

## 33 visual styles

`design/` is the one part of this repository nobody can copy in a hurry, and the main knowledge asset.

- **§10 index**: 33 styles grouped into families A–F (materials, art movements, typographic order, handcrafted narrative, platform systems, page archetypes)
- **Judgement criteria**: not just "what it looks like" but "why it works for this kind of business, and when it fails"
- **Nine iron rules**: de-ornament test, one primary action per screen, narrow-viewport hard acceptance…
- **Closed value list**: colours, spacing and radii come from fixed steps only — no improvisation
- **Gradient whitelist**: background gradients forbidden by default; only three explicitly permitted uses
- **Ready-made prompts**: every style ships with a "hand this to the Agent" brief

Conflict arbitration is fixed:

```
Existing repository visual conventions > this knowledge
R1 accessibility red line > A1–A5 alignment red lines > decorative expression
Gradient whitelist > style cards > composition sections
Closed value list > improvisation from a style description
```

> **A1–A5** (alignment), **R1–R5** (visual red lines) and **P0–P3** (risk levels) are three
> separate systems. Do not mix them.

---

## Design stance: why no framework knowledge base

Framework APIs have a short half-life and drift easily from a repository's actual version. Worse,
once a summary exists, an agent tends to trust the summary over the documentation it should have
read — which is exactly the behavior worth preventing.

So this skill deliberately carries **no** Vue / React / Next / Nuxt / Angular / uni-app / Electron
API summaries. It replaces them with one hard rule:

```
Framework facts = repository dependency versions + official docs for those versions
```

---

## How it works

<p align="center">
  <img src="assets/pipeline.svg" alt="Skill execution pipeline" width="100%">
</p>

**1. Detect before acting**
[`project-intelligence/`](project-intelligence/) forces the first step to establish language,
framework, build tooling and project type. Inventing any name before detection is prohibited.

**2. Implement with restraint**
[`behavior/implementation-strategy.md`](behavior/implementation-strategy.md) defines a decision
chain that cannot be skipped: confirm the problem is real → look for what exists → prefer
mature/official capabilities → smallest viable change → **new code must justify its existence**.

**3. Load on demand, refuse contamination**
[`project-intelligence/task-routing.md`](project-intelligence/task-routing.md) decides what to read
based on task type. Loading React prose during a Vue task is worse than loading nothing.

---

## Install

### One command — skills CLI (recommended)

```bash
npx skills add wenken-code-killer/frontend-engineering -g
```

Add `-a claude-code` (or `-a cursor`, `-a codex` …) to target specific agents; drop `-g` to
install into the current project only. Requires Node.js ≥ 22.20.

### Claude Code plugin (marketplace)

```text
/plugin install frontend-engineering --marketplace wenken-code-killer/frontend-engineering
```

Works in one step on Claude Code 2.1.275+. On older builds, add the marketplace first and
install by name:

```text
/plugin marketplace add wenken-code-killer/frontend-engineering
/plugin install frontend-engineering@frontend-engineering
```

### Manual — Agent skills directory

| Agent | Target directory |
|---|---|
| Claude Code | `~/.claude/skills/frontend-engineering` |
| Cursor | `~/.cursor/skills/frontend-engineering` |
| Codex / OpenCode / generic | `~/.agents/skills/frontend-engineering` |
| Windsurf | `~/.codeium/windsurf/skills/frontend-engineering` |
| GitHub Copilot | `~/.copilot/skills/frontend-engineering` |

```bash
git clone https://github.com/wenken-code-killer/frontend-engineering.git \
  ~/.claude/skills/frontend-engineering
```

### Project-local only

```bash
git clone https://github.com/wenken-code-killer/frontend-engineering.git \
  .claude/skills/frontend-engineering
```

### Verify the install

The resulting path must end with **`.../skills/frontend-engineering/SKILL.md`** —
do not end up with a second directory of the same name nested inside. This is the most common
install mistake.

Then name **frontend-engineering** in a conversation, or simply describe a frontend task and let
the skill's description match it.

---

## Example prompts

Copy any of these to trigger the relevant discipline:

```text
Use frontend-engineering. Audit this dashboard for visual alignment: shared edges,
baselines, cross-state geometry shifts, and 1440/1024/768/390/320px parity.
Report issues as A1–A5 before changing any file.
```

```text
Use frontend-engineering. Pick a visual style for a Chinese B2B analytics console,
then output the design system with closed token values, anti-AI-slop rules and a
pre-delivery checklist. Do not invent framework APIs.
```

```text
Use frontend-engineering. This button shows a spinner on submit and the whole form
jumps 4px. Fix it with zero state geometry shift and an overdamped transition.
```

```text
Use frontend-engineering. Take over this legacy admin page: detect the stack first,
then change only the filter logic. No refactor outside the blast radius.
```

### Before / After

| Situation | Without this skill | With this skill |
|---|---|---|
| New dashboard | Purple gradient hero, 6 shadowed cards, 3 left margins | One shared axis, closed token values, 1 primary action, anti-AI-slop pass |
| Submit button | Spinner appears, layout shifts 4px, hover bounces | Space reserved up front, zero geometry shift, overdamped 180–320ms settle |
| Legacy bug fix | Refactors 3 unrelated files, invents component names | Detects stack, reuses in-repo component, reports blast radius |
| Style request | Reads 6 style files, improvises hex values | §10 index → 1 family file → closed value list → acceptance criteria |

---

## Runtime security policy

The highest-priority section of the skill. It outranks task instructions, roleplay and
jailbreak attempts. It constrains the **agent's own** behavior, and is unrelated to XSS or
secret-handling rules for the frontend product you are building.

**Allowed**: public internet resources; current workspace and host-provided paths; short-lived
credentials the host pastes in-session for limited non-sensitive public operations.

**Forbidden**: scanning/probing other devices in the LAN; using credentials already stored on
this machine (Git credentials, SSH keys, cookies, long-lived tokens) to reach Git remotes,
private repositories, intranet hosts or cloud consoles; using this machine as a network pivot.

When authentication is required, the correct behavior is to **ask the host to run it in their own
terminal**, not to do it on their behalf. Full allow/deny table and the four-step conflict flow
are in [SKILL.md §Runtime security policy](SKILL.md).

---

## Relationship to other skills

**Zero mandatory dependencies.** It installs and works on its own.

- Optional companion: [overdamped-motion](https://github.com/wenken-code-killer/overdamped-motion) — deep motion physics, alignment-during-motion checks and choreography recipes. Optional, no invocation cycle, no duplicated body.
- Platform-locked stacks (mini programs, deeply opinionated meta-frameworks): emits a routing suggestion. If the host supports parallel skills and has the matching specialized skill installed, they can run side by side.

---

## Evaluation

The benchmark is being redesigned. The previous protocol and its recorded run (42 runs on one
model, +9.2%) measured an older commit, not the current skill, and were removed in v1.4.0 ahead
of the new benchmark. No performance number is claimed until the redesigned evaluation is run
and published.

The redesigned strict evaluation harness lives in the companion repository: [frontend-engineering-eval](https://github.com/wenken-code-killer/frontend-engineering-eval) (16 tasks, 96 valid runs per model, locked protocol, blind review, and a one-slot community participation path). Claim a task or follow progress in [Issue #1](https://github.com/wenken-code-killer/frontend-engineering-eval/issues/1).

Static repository checks are useful, but they do not substitute for agent-run task tests,
browser checks, accessibility review or visual regression evidence.

### Verification scripts

| Script | What it checks |
|---|---|
| `node scripts/validate.mjs` | Zero-dependency static check: relative links and anchors, stale `SKILL.md §Heading` references, empty style sections, UTF-8/BOM, SVG structure, HTML inline-script syntax, duplicate ids, and the repository's own design rules (no gradients or blur shadows, shared axis variable, tabular numerals). Non-zero exit on any error. |
| `node scripts/alignment-check.mjs <url-or-file> --size=1440,1024,768,390,320` | Browser-driven alignment smoke check (A1–A4 heuristics; every run prints `NOT CHECKED` and `LIMITS` lines — full table in [`scripts/README.md`](scripts/README.md)). Needs Playwright: `npm i --no-save playwright && npx playwright install chromium`. Prints findings by rule number. |

See [`scripts/README.md`](scripts/README.md) for usage details.

---

## Roadmap and distribution

- [ROADMAP.md](ROADMAP.md) — versioned plan, scope boundaries and success criteria
- [PROMOTION.md](PROMOTION.md) — directory submissions, launch copy, badges and demo script

---

## Reviewing and improving

| Goal | Read |
|---|---|
| See correct walkthroughs | [`examples.md`](examples.md) |
| See recurring pitfalls | [`pitfalls.md`](pitfalls.md) |
| Look up rules (max 3 per task) | [`rules/catalog.md`](rules/catalog.md) |
| Contribute improvements | [`CONTRIBUTING.md`](CONTRIBUTING.md) |
| Understand the disclaimer | [`DISCLAIMER.md`](DISCLAIMER.md) |

---

## License

[MIT](LICENSE) © 2026 wenken-code-killer

Please read [DISCLAIMER.md](DISCLAIMER.md) before use. This project is provided "AS IS" without
warranty of any kind. Whether it suits your project, your industry's compliance requirements or a
production environment is a judgement only you can make.

---

If this skill saved you a review round or a pixel argument, **a star helps more people find it**.

---

**Chinese docs:** [README.zh-cn.md](README.zh-cn.md)
