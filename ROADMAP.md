# Roadmap

> Scope boundaries, versioned milestones and acceptance criteria for
> `frontend-engineering` and its optional companion `overdamped-motion`.

---

## Positioning

**Engineering discipline first. Visual alignment by default.**

One sentence, two audiences:

| Audience | Promise |
|---|---|
| Engineering teams | An agent that detects your repository before changing it, never invents APIs, and reports blast radius |
| UI-conscious builders | An agent that treats visual alignment, anti-AI-slop and overdamped motion as gates, not afterthoughts |

**Do not compete on catalog size.** `ui-ux-pro-max-skill` already ships 194 industry rules,
194 palettes and 74 font pairings. This project wins on a different axis: **discipline +
alignment + security**, with a 33-style atlas that is deliberately curated and closed-value
driven rather than exhaustive.

---

## Three assets nobody can copy quickly

1. **Highest-priority runtime security policy (backed by host controls)** — no LAN scanning, no reuse of stored credentials,
   outranks roleplay and task instructions.
2. **Visual alignment specification (`design/alignment.md`)** — A1–A5 red lines covering grid,
   flush edges, optical baselines, cross-breakpoint parity, zero state geometry shift and
   alignment-preserving motion.
3. **Closed-value 33-style design system** — judgement criteria, nine iron rules, gradient
   whitelist, anti-AI-slop checklist and ready-made agent prompts; no improvised hex values.

---

## Phases

### Phase 0 — Foundation (shipped, v1.0–v1.1)

- [x] Behavior layer (8 files), project intelligence layer (5 files), rules catalog
- [x] 33-style design atlas + 6 family files + closed value list
- [x] Runtime security wall + P0–P3 risk levels + R1–R5 visual red lines
- [x] Bilingual README, CONTRIBUTING, DISCLAIMER, MIT license

### Phase 1 — Alignment & distribution (done, v1.2)

- [x] Promote visual alignment to a first-class gate: `design/alignment.md` (A1–A5)
- [x] Add `design/motion.md` baseline (overdamped, zero overshoot, alignment-preserving)
- [x] Rewrite bilingual README: alignment first screen, multi-agent install table,
      example prompts, before/after table, companion skill link
- [x] Publish `ROADMAP.md` and `PROMOTION.md`
- [x] Add a task-based agent evaluation protocol and strengthen local HTML / script validation (the v1 protocol was removed in v1.4.0, superseded by the redesigned benchmark)
- [x] Update `design/README.md` load discipline and `design/design-styles.md` cross-references
- [x] Push to GitHub and tag `v1.2.0`
- [ ] Submit to `sickn33/agentic-awesome-skills` and one Chinese skills index

**Acceptance**: every new design file obeys the 2-file load ceiling; no broken relative links;
no absolute host paths; all files UTF-8 without BOM.

### Phase 2 — Standalone motion skill (v1.3, companion repo)

- [x] Split deep motion guidance into `overdamped-motion` (independent repo)
- [x] Publish companion repo on GitHub, cross-link from README and `design/motion.md`
- [x] Keep zero hard dependency and zero duplicated instruction bodies
- [ ] Submit companion skill to the same directories

**Acceptance**: both skills install and run independently; removing either does not break the other.

### Phase 3 — Executable design system (v2.0, optional)

Goal: turn `design/` from reference documents into a runnable workflow, without adding a
heavyweight dependency.

- [ ] Machine-readable style × industry × token × motion index (CSV / JSON)
- [ ] Zero-dependency `search.py` — natural language brief → complete design system
- [ ] `--persist` output: `MASTER.md`, `tokens.css`, `tokens.json`, `preview.html`
- [ ] Alignment self-check script: detect shared-edge drift, reserved-space gaps and
      breakpoint parity from rendered DOM geometry (first heuristic version shipped:
      `scripts/alignment-check.mjs`, A1–A4 — see `scripts/README.md` for its limits)

**Acceptance**: zero runtime dependencies (standard library only); deterministic output for
the same brief; CI check passes on the sample briefs.

### Phase 4 — Verification loop (v2.1, evaluate after Phase 3)

- [ ] Pre-delivery checklist as an executable gate (contrast, focus, reduced motion, A1–A5)
- [ ] Before/after screenshot comparison fixtures for the nine iron rules
- [ ] Optional agent-eval harness for style selection consistency

**Decision gate**: start Phase 4 only if Phase 3 shows real adoption or concrete user demand.
Do not build a benchmark for its own sake.

---

## Explicit non-goals

| Not doing | Why |
|---|---|
| Framework API summaries (Vue / React / uni-app / Electron) | Short half-life; poison the "read official docs" discipline |
| Chasing 194 industry rules / 194 palettes | Already owned by larger catalogs; dilutes the positioning |
| Hard dependency on any specialized skill | Breaks the zero-dependency guarantee |
| Bundling a UI component library or CLI installer | Turns a methodology into a product to maintain |
| General-purpose agent memory / task manager | Different problem, saturated category |

---

## Versioning and release cadence

- Semantic versioning: `major` = structural rule change, `minor` = new layer or asset,
  `patch` = wording, links, examples.
- Every release updates `README.md` (English) and `README.zh-cn.md` (Chinese) together.
- Changes to `design/` red lines, the runtime security policy or P0–P3 must state impact in the PR
  (see [CONTRIBUTING.md](CONTRIBUTING.md)).
- Tag after documentation is finalized, never before.

---

## Success criteria (not star count)

1. An agent using only this skill produces a page with one shared alignment axis, closed token
   values and no state geometry shift.
2. An alignment audit reports findings in A1–A5 terms *before* modifying files.
3. A contributor can install the skill in under 30 seconds on any listed agent and verify the
   `SKILL.md` path without a nested duplicate directory.
4. Removing `overdamped-motion` leaves this skill fully functional.
