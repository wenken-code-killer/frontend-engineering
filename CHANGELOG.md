# Changelog

Notable changes to **frontend-engineering**. Versions follow [SemVer](https://semver.org/):
`major` = structural rule change, `minor` = new layer or asset, `patch` = wording, links, examples.

## v1.4.0 — 2026-12-30

### Removed

- `BENCHMARK.md` and `EVALUATION.md`: the old evaluation protocol and its recorded 42-run result
  measured commit `015f76f`, not the current skill. Removed ahead of the redesigned benchmark;
  no performance number is claimed until the new evaluation is run
- `assets/eval-poster.svg`: poster summarizing the removed run
- `assets/social-preview.html`: development source for the social card; the PNG was re-rendered
  first without the old `+9.2% / 42 runs` stat (now `8 stages · behavioral discipline pipeline`)
- `.claude-plugin/icon.jpg`: byte-identical duplicate of `assets/logo.jpg`; `plugin.json` `icon`
  now points to `./assets/logo.jpg`

### Changed

- `README.md` (English + Chinese), `site/index.html`, `ROADMAP.md`, `PROMOTION.md` and
  `.github/workflows/pages.yml`: removed the benchmark banner, poster, showcase section, stat
  panel, `EVALUATION.md`/`BENCHMARK.md` links and the two Pages rewrite rules; the Evaluation
  section now states the benchmark is being redesigned
- version 1.4.0

## v1.3.4 — 2026-12-30

### Fixed

- `validate.mjs` stale-`SKILL.md §Heading` check was over-eager: any `§` on a line that mentioned
  `SKILL.md` was treated as a SKILL.md reference, so it false-positived on other files'
  references on the same line (e.g. `design-styles.md §10.0` in BENCHMARK.md §6). It now checks
  only when the closest `.md` mention before the `§` is `SKILL.md`

## v1.3.3 — 2026-12-30

### Added

- `BENCHMARK.md` §6 "Evaluated version and what changed since": evaluated commit `015f76f` vs
  current v1.3.3, a delta table stating whether each change touches the scored rules, and an
  explicit "not re-run" statement plus the planned minimal rerun (E07, E08, H5-DB × 2 conditions
  × 3 runs)

### Changed

- `EVALUATION.md` recorded-result row now points to the version delta instead of reading as if
  `015f76f` were the current commit

## v1.3.2 — 2026-12-30

Internal-consistency pass: one precedence contradiction and several wording conflicts fixed.
No change to skill rules.

### Fixed

- Precedence contradiction: `design-styles.md` §10.0 said `A1–A5 > R1`, while `alignment.md` §2
  and the family-file headers say R1 accessibility overrides alignment. All now agree on
  `repo conventions > R1 accessibility > A1–A5 > decorative expression`
  (`SKILL.md`, `design-styles.md`, `design/README.md`, README en + zh arbitration blocks)
- `examples.md`: removed the stale "P1 accessibility rule in §10" reference → R1 accessibility
  red line / iron rule 7
- `design/motion.md`: hover feedback row said `180–300ms (never < 200ms for hover)` — now
  `200–300ms` (hover colour never < 200ms), matching §3's prohibition
- README zh benchmark banner: "用与不用 skill 各跑 42 次" → "共 42 次运行（各 21 次）"
  (42 = 2 conditions × 21 runs, per BENCHMARK.md)
- `scripts/README.md` and README scripts rows: no longer imply the alignment check is
  zero-dependency (only `validate.mjs` is)
- `project-intelligence/task-routing.md`: "6–8 files" restated as a typical range with the hard
  caps (≤2 design files, ≤3 rules)

## v1.3.1 — 2026-12-30

Documentation and verification-tooling cleanup. No change to skill rules.

### Fixed

- Six stale `SKILL.md §Heading` references after the SKILL.md rename: `pitfalls.md`,
  `examples.md`, `reference.md`, `rules/categories/skill-gov.md` (×3, plus one casing fix)
- `scripts/alignment-check.mjs` install instructions: Playwright needs the npm package
  (`npm i --no-save playwright`) **and** the browser (`npx playwright install chromium`); the
  error message now prints both steps instead of repeating the command that just failed
- Two empty `① Typical use cases` sections left by the style-file trim in `b81cf90`
  (`frutiger-aero`, `minimalism`) — new use cases added; section numbering in the six family
  files renumbered from `③/④` to `①/②` (and the two `design-styles.md` references updated)
- `ROADMAP.md`: completed items ticked (v1.2.0 push, design cross-references, companion repo
  published and cross-linked)

### Changed

- `alignment-check.mjs`:
  - A1 now also scans every HTML container (not just `main/section/ul/...`), ignores SVG
    internals, inline text spans and absolutely positioned boxes, and adds a second heuristic —
    equal-size siblings in one row must keep even gaps
  - A2 now measures the hovered element itself and its siblings (document coordinates, tagged
    by DOM order) instead of its parent box; runs with `prefers-reduced-motion: reduce`
  - every run prints a `LIMITS` line; `scripts/README.md` gains a "what is automated, and how
    far it reaches" table
- `validate.mjs`: new checks for stale `SKILL.md §Heading` text references and empty sections
  in `design/styles/*.md`; `scripts/fixtures/` is exempt from the repository design rules
- `scripts/README.md`: two-step Playwright install, `npm run check:alignment`, fixture usage
- `package.json`: added `check:alignment` script

### Added

- `scripts/fixtures/broken-alignment.html` — negative fixture; `alignment-check.mjs` must
  report A1, A2, A3 and A4 on it

## v1.3.0 — 2026-12-30

Distribution pass: Claude Code plugin marketplace + README conversion polish. No change to skill rules.

### Added

- Claude Code plugin manifests: `.claude-plugin/marketplace.json`, `.claude-plugin/plugin.json`
  and `.claude-plugin/icon.jpg`, so Claude Code 2.1.275+ installs in one step:
  `/plugin install frontend-engineering --marketplace wenken-code-killer/frontend-engineering`
  (older builds: `/plugin marketplace add wenken-code-killer/frontend-engineering`, then
  `/plugin install frontend-engineering@frontend-engineering`)
- README install sections (both languages): a "Claude Code plugin (marketplace)" option
- README badges: GitHub stars and latest release
- `assets/dashboard-preview.png` — screenshot of the compute control center demo, linked from
  the asset table in both languages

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