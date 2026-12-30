# Scripts

Two verification tools for the repository itself. Neither is required to *use* the skill.
Both are zero-dependency; only `alignment-check.mjs` needs Playwright, installed separately.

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
  (`--axis-x`) or missing `tabular-nums`

Output is one summary line — `files=… links=… anchors=… errors=…` — followed by one line per error.

## `alignment-check.mjs` — browser-driven A1–A4 check

```bash
npx -y playwright@1 install chromium                       # one-time; Playwright is not bundled
node scripts/alignment-check.mjs <url-or-file> \
  [--size=1440,1024,768,390,320]
```

Opens the page at each viewport size and prints findings by rule number (A1–A4). Rule
definitions and wording live in [`../design/alignment.md`](../design/alignment.md); the script
only executes them and never restates a rule.

Exit codes: `0` clean, `1` any finding, `2` setup error.