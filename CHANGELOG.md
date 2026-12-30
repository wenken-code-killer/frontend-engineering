# Changelog

Notable changes to **frontend-engineering**. Versions follow [SemVer](https://semver.org/):
`major` = structural rule change, `minor` = new layer or asset, `patch` = wording, links, examples.

## v1.2.1 — 2026-12-30

Launch-readiness pass. No change to skill rules.

### Added

- One-command install via the skills CLI: `npx skills add wenken-code-killer/frontend-engineering -g`
  (README, both languages, plus the top-of-page install block)
- `scripts/README.md` documenting `validate.mjs` and `alignment-check.mjs`, a
  "Verification scripts" section in the README, and a `scripts/` row in the asset table
- `package.json` so `npm run validate` works as referenced in `PROMOTION.md`
- Issue templates: bug report / install issue, feature request
- A one-line star ask at the end of the README

### Changed

- `SKILL.md` frontmatter `description` tightened for trigger matching: framework names added,
  runtime-wall text and internal file paths removed from the description (the runtime wall
  stays as the top section of the `SKILL.md` body); `license: MIT` added to the frontmatter
- `PROMOTION.md` install snippets updated to the one-command install

## v1.2.0 — 2026-12-29

### Added

- Visual alignment as a first-class gate: `design/alignment.md` (A1–A5)
- Overdamped motion baseline: `design/motion.md`
- Evaluation protocol (`EVALUATION.md`) and first recorded result (`BENCHMARK.md`): 42 runs, +9.2%
- `ROADMAP.md`, `PROMOTION.md`, bilingual showcase site under `site/`
- Static validator (`scripts/validate.mjs`) and browser-driven alignment check
  (`scripts/alignment-check.mjs`)

### Changed

- Bilingual README rewritten: alignment-first first screen, multi-agent install table,
  example prompts, before/after table, companion-skill link

## v1.0.0 — 2026-07-31

### Added

- Behavior layer (8 documents), project-intelligence layer (5 documents), rules catalog
- 33-style design atlas, 6 family files, closed value list
- Runtime security policy, P0–P3 risk levels, R1–R5 visual red lines
- Bilingual README, `CONTRIBUTING.md`, `DISCLAIMER.md`, MIT license