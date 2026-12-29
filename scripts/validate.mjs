#!/usr/bin/env node
// Zero-dependency static validator for this skill repository.
// Usage: node scripts/validate.mjs [repo-root]

import fs from "node:fs";
import path from "node:path";

const root = path.resolve(process.argv[2] || ".");
const files = [];

function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name === ".git" || e.name === "node_modules") continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (/\.(md|svg|html)$/.test(e.name)) files.push(p);
  }
}
walk(root);

const errs = [];
let links = 0, anchors = 0;

for (const f of files) {
  const rel = path.relative(root, f).replace(/\\/g, "/");
  const buf = fs.readFileSync(f);
  const s = buf.toString("utf8");
  if (buf[0] === 0xEF && buf[1] === 0xBB && buf[2] === 0xBF) errs.push(`${rel}: BOM`);
  if (Buffer.from(s, "utf8").compare(buf) !== 0) errs.push(`${rel}: invalid UTF-8`);
  const noUrls = s.replace(/https?:\/\//g, "");
  if (/(?:^|[^a-z])[A-Za-z]:[\\/]/.test(noUrls)) errs.push(`${rel}: absolute host path`);
  if (s.includes("{{")) errs.push(`${rel}: unresolved placeholder`);

  if (f.endsWith(".svg")) {
    if (!/<svg[\s\S]*viewBox=/.test(s) || !/<\/svg>\s*$/.test(s)) errs.push(`${rel}: SVG structure`);
  }

  const ids = [...s.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
  const dup = ids.filter((x, i) => ids.indexOf(x) !== i);
  if (dup.length) errs.push(`${rel}: duplicate ids ${dup.join(",")}`);

  if (f.endsWith(".html")) {
    if (s.includes("@media (prefers-color-scheme")) errs.push(`${rel}: leaked SVG theme media query`);
    if (!s.includes("--axis-x")) errs.push(`${rel}: missing shared axis variable`);
    if (!s.includes("tabular-nums")) errs.push(`${rel}: missing tabular numerals`);
    if (/box-shadow\s*:\s*(?!inset)[^;]*\d+px\s+\d+px\s+\d+px/.test(s)) errs.push(`${rel}: blur shadow present`);
    if (/\b(linear|radial)-gradient\s*\(/.test(s)) errs.push(`${rel}: gradient present`);
  }

  if (f.endsWith(".md")) {
    const dir = path.dirname(f);
    const headings = new Set();
    for (const line of s.split(/\r?\n/)) {
      const m = line.match(/^#{1,6}\s+(.+)$/);
      if (m) {
        const a = m[1].trim().toLowerCase().replace(/[`*_~]/g, "")
          .replace(/[^\p{L}\p{N}\s-]/gu, "").replace(/\s/g, "-");
        headings.add(a);
      }
    }
    const re = /(?:\]\(|src=")([^)"\s]+)/g;
    let m;
    while ((m = re.exec(s))) {
      const t = m[1];
      if (/^(https?:|mailto:)/.test(t)) continue;
      if (t.startsWith("#")) {
        anchors++;
        if (!headings.has(t.slice(1).toLowerCase())) errs.push(`${rel}: missing anchor ${t}`);
        continue;
      }
      links++;
      if (!fs.existsSync(path.resolve(dir, t.split("#")[0]))) errs.push(`${rel}: broken link ${t}`);
    }
  }
}

const core = ["design/design-styles.md", "design/alignment.md", "examples.md"];
for (const name of core) {
  const p = path.join(root, name);
  if (!fs.existsSync(p)) continue;
  const s = fs.readFileSync(p, "utf8");
  if (/1440\s*\/\s*720\s*\/\s*390/.test(s) || /375\s*\/\s*768\s*\/\s*1024\s*\/\s*1440/.test(s)) {
    errs.push(`${name}: noncanonical breakpoint list`);
  }
}

console.log(`files=${files.length} links=${links} anchors=${anchors} errors=${errs.length}`);
errs.forEach(e => console.log("  " + e));
process.exit(errs.length ? 1 : 0);
