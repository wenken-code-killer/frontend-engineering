#!/usr/bin/env node
// Zero-dependency static validator for this skill repository.
// Usage: node scripts/validate.mjs [repo-root]

import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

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

// Headings of SKILL.md, used to verify "SKILL.md §Heading" text references
// (those are plain text, so the link/anchor check below cannot see them).
let skillHeadings = [];
const skillPath = path.join(root, "SKILL.md");
if (fs.existsSync(skillPath)) {
  skillHeadings = fs.readFileSync(skillPath, "utf8")
    .split(/\r?\n/)
    .map((l) => l.match(/^#{2,6}\s+(.+)$/))
    .filter(Boolean)
    .map((m) => m[1].trim().toLowerCase());
}
const sectionRefOk = (rest) => {
  const cu = rest.trim().toLowerCase();
  const cuts = [cu];
  for (const ch of ["]", ";", "·", "|"]) {
    const i = cu.indexOf(ch);
    if (i > 0) cuts.push(cu.slice(0, i).trim());
  }
  return cuts.some((c) => c.length >= 3 && skillHeadings.some((h) => h.startsWith(c) || c.startsWith(h)));
};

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
    // scripts/fixtures/ holds deliberately broken pages used to test
    // alignment-check.mjs; the repository's own design rules do not apply there.
    if (!rel.startsWith("scripts/fixtures/")) {
      if (s.includes("@media (prefers-color-scheme")) errs.push(`${rel}: leaked SVG theme media query`);
      if (!s.includes("--axis-x")) errs.push(`${rel}: missing shared axis variable`);
      if (!s.includes("tabular-nums")) errs.push(`${rel}: missing tabular numerals`);
      if (/box-shadow\s*:\s*(?!inset)[^;]*\d+px\s+\d+px\s+\d+px/.test(s)) errs.push(`${rel}: blur shadow present`);
      if (/\b(linear|radial)-gradient\s*\(/.test(s)) errs.push(`${rel}: gradient present`);
    }

    // Check local navigation targets in HTML (Markdown links are checked below).
    const htmlIds = new Set([...s.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]));
    const attrRe = /\b(?:href|src)=["']([^"']+)["']/g;
    let attr;
    while ((attr = attrRe.exec(s))) {
      const target = attr[1];
      if (/^(?:https?:|mailto:|tel:|data:|javascript:)/i.test(target)) continue;
      if (target.startsWith("#")) {
        if (!htmlIds.has(target.slice(1))) errs.push(`${rel}: missing HTML anchor ${target}`);
        continue;
      }
      const pathname = target.split(/[?#]/)[0];
      if (!pathname) continue;
      if (!fs.existsSync(path.resolve(path.dirname(f), pathname))) errs.push(`${rel}: broken local HTML target ${target}`);
    }
    for (const match of s.matchAll(/\baria-labelledby="([^"]+)"/g)) {
      for (const id of match[1].split(/\s+/)) {
        if (id && !htmlIds.has(id)) errs.push(`${rel}: aria-labelledby target missing ${id}`);
      }
    }

    // Parse inline scripts without executing browser code.
    for (const match of s.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)) {
      try { new vm.Script(match[1], { filename: `${rel}:inline-script` }); }
      catch (error) { errs.push(`${rel}: inline script syntax: ${error.message}`); }
    }
  }

  if (f.endsWith(".md")) {
    const lines = s.split(/\r?\n/);

    // "SKILL.md §Heading" text references must name a heading that exists.
    if (skillHeadings.length) {
      lines.forEach((line, i) => {
        if (!line.includes("SKILL.md") || !line.includes("§")) return;
        for (const m of line.matchAll(/§/g)) {
          const before = line.slice(0, m.index);
          // § inside an inline code span is documentation about the pattern, not a reference
          const backticks = (before.match(/`/g) || []).length;
          if (backticks % 2 === 1) continue;
          // owner = closest file.md mention before this §; only check references owned by SKILL.md
          const mentions = [...before.matchAll(/([A-Za-z0-9_\-./]+\.md)\b/g)];
          const owner = mentions.length ? mentions[mentions.length - 1][1].split("/").pop().toLowerCase() : "";
          if (owner !== "skill.md") continue;
          const rest = line.slice(m.index + 1);
          if (!sectionRefOk(rest)) errs.push(`${rel}:${i + 1}: stale SKILL.md section reference "${rest.slice(0, 40).trim()}"`);
        }
      });
    }

    // Style entries must not leave an empty heading behind (e.g. after a trim).
    if (rel.startsWith("design/styles/")) {
      for (let i = 0; i < lines.length; i++) {
        const m = lines[i].match(/^(#{2,6})\s+(.+)$/);
        if (!m) continue;
        let j = i + 1;
        while (j < lines.length && lines[j].trim() === "") j++;
        if (j < lines.length) {
          const next = lines[j].match(/^(#{1,6})\s+/);
          if (next && next[1].length <= m[1].length) errs.push(`${rel}:${i + 1}: empty section "${m[2]}"`);
        }
      }
    }

    const dir = path.dirname(f);
    const headings = new Set();
    for (const line of lines) {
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
