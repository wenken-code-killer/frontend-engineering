# Scripts

Two verification tools for the repository itself. Neither is required to *use* the skill.
The repository ships no dependencies; only `alignment-check.mjs` needs Playwright, installed separately.

## `validate.mjs` — static repository check

```bash
node scripts/validate.mjs            # from the repo root
node scripts/validate.mjs <root>     # or point at another checkout
npm run validate                     # same, via package.json
```

Walks every `.md` / `.svg` / `.html` file and fails (exit code 1) on:

- relative links or `#anchors` that do not resolve, and broken local `href` / `src` in HTML
- UTF-8 BOM or invalid UTF-8, absolute host paths, unresolved placeholder syntax
- malformed SVG structure, duplicate HTML `id`s, missing `aria-labelledby` targets
- HTML inline `<script>` syntax errors (parsed with `vm.Script`, never executed)
- the repository's own design rules: gradients, blur shadows, a missing shared-axis variable
  (`--axis-x`) or missing `tabular-nums` (skipped for `scripts/fixtures/`)
- **stale section references**: `SKILL.md §Heading` text references whose heading no longer
  exists in `SKILL.md` (plain text, so the link check cannot see them)
- **empty sections** in `design/styles/*.md` (a heading immediately followed by the same or
  a higher-level heading)

Output is one summary line — `files=… links=… anchors=… errors=…` — followed by one line per error.

## `alignment-check.mjs` — browser-driven alignment smoke check

### Install (once)

```bash
npm i --no-save playwright            # the Node package the script imports
npx playwright install chromium       # the browser binary it drives
```

`--no-save` keeps `package.json` untouched. If Playwright is missing, the script exits `2` and
prints both steps.

### Run

```bash
node scripts/alignment-check.mjs <url-or-file> \
  [--size=1440,1024,768,390,320]
npm run check:alignment             # the two bundled site pages
node scripts/alignment-check.mjs scripts/fixtures/broken-alignment.html   # must FAIL with A1-A4
```

Opens the page at each viewport size and prints findings by rule number. Rule definitions and
wording live in [`../design/alignment.md`](../design/alignment.md); the script only executes
what it can measure and never restates a rule.

### What is automated, and how far it reaches

| Rule | Automated check | Limit |
|---|---|---|
| **A1** | ① in a row of sibling boxes, the most common left edge is the content axis; an element more than 2px off it is reported. ② a row of equal-size siblings (same tag, width/height within 2px) must keep even gaps (spread > 2px is reported) | Heuristics, not a grid overlay. A row where every item has its own left edge *and* its own size is treated as a deliberate composition |
| **A2** | Hover the first 40 interactive elements; report when the element's own box or any sibling's box changes by more than 0.5px | Hover only — `focus` / `active` / `disabled` / `loading` states are not simulated. Animations are pinned with `prefers-reduced-motion: reduce` so layout is measured, not animation progress |
| **A3** | Document-level horizontal overflow (`scrollWidth > clientWidth`) at each listed width | Does not compare the content axis across widths element by element |
| **A4** | Numeric text (`[data-numeric]`, `.num`, `.metric`, `.value`, `td`) without `tabular-nums` | **Optical baseline is not checked** (printed as `NOT CHECKED`) |
| **A5** | Not checked | Printed as `NOT CHECKED` |

Every run prints a `LIMITS` line with the same caveats, so a `PASS` is never read as a full
A1–A5 audit. The `scripts/fixtures/broken-alignment.html` page is the regression sample: it must
produce findings for A1, A2, A3 and A4.

Exit codes: `0` clean, `1` any finding, `2` setup error.