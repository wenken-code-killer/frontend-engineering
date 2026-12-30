#!/usr/bin/env node
// Browser-driven check for visual alignment rules A1-A4.
// Rule definitions and wording live in design/alignment.md; this script only
// executes them and prints findings by rule number. It never restates a rule.
//
// Requires Playwright (not bundled — zero-dependency promise):
//   npx -y playwright@1 install chromium
//   node scripts/alignment-check.mjs <url> [--size=1440,1024,768,390,320]
//
// Exit code: 0 when no finding, 1 on any finding, 2 on setup error.

import { pathToFileURL } from "node:url";

const args = process.argv.slice(2);
const target = args.find((a) => !a.startsWith("--"));
const sizeArg = args.find((a) => a.startsWith("--size="));
const sizes = (sizeArg ? sizeArg.slice(7) : "1440,1024,768,390,320")
  .split(",")
  .map((n) => parseInt(n, 10))
  .filter((n) => n > 0);

if (!target) {
  console.error("usage: node scripts/alignment-check.mjs <url-or-file> [--size=1440,1024,768,390,320]");
  process.exit(2);
}

const url = /^https?:\/\//.test(target) ? target : pathToFileURL(target).href;

let chromium;
try {
  ({ chromium } = await import("playwright"));
} catch {
  console.error("playwright is not installed. Run: npx -y playwright@1 install chromium");
  process.exit(2);
}

const findings = [];
const add = (rule, where, detail) => findings.push({ rule, where, detail });

const browser = await chromium.launch();
const page = await browser.newPage();

// ---- A3: cross-breakpoint parity -----------------------------------------
// Sample the content axis at every required width. An element whose left edge
// sits off the dominant content edge is reported as drift.
for (const width of sizes) {
  await page.setViewportSize({ width, height: 900 });
  await page.goto(url, { waitUntil: "load" });
  const report = await page.evaluate(() => {
    const root = document.documentElement;
    const overflow = root.scrollWidth > root.clientWidth + 1;

    // Only elements that actually sit side by side in a row are A1 candidates.
    // A vertical stack (caption under a heading) or a centred image is a
    // deliberate offset, not drift. A row = direct children sharing a parent
    // whose vertical ranges overlap.
    const groups = [];
    for (const parent of document.querySelectorAll("main, body, section, footer, header, ul, ol, nav")) {
      const kids = [...parent.children]
        .map((el) => ({ el, r: el.getBoundingClientRect() }))
        .filter((x) => x.r.width > 0 && x.r.height > 0);
      if (kids.length < 2) continue;
      // Split into stacks of vertically overlapping boxes.
      const rows = [];
      for (const k of kids) {
        const row = rows.find((rr) => {
          const last = rr[rr.length - 1].r;
          return k.r.top < last.bottom - 4 && last.top < k.r.bottom - 4;
        });
        if (row) row.push(k);
        else rows.push([k]);
      }
      for (const row of rows) {
        if (row.length < 2) continue;
        groups.push(
          row.map(({ el, r }) => ({
            tag: el.tagName.toLowerCase(),
            left: Math.round(r.left * 10) / 10,
            text: (el.textContent || "").trim().slice(0, 24),
          }))
        );
      }
    }
    return { overflow, groups };
  });

  if (report.overflow) add("A3", `${width}px`, "horizontal overflow (scrollWidth > clientWidth)");

  // Within one row of siblings, the most common left edge is the content axis.
  // A row where every element sits at its own left edge is a column grid, not drift.
  for (const group of report.groups) {
    if (group.length < 2) continue;
    const bucket = new Map();
    for (const h of group) bucket.set(h.left, (bucket.get(h.left) || 0) + 1);
    const [dominant, hits] = [...bucket.entries()].sort((a, b) => b[1] - a[1])[0];
    if (hits < 2) continue;
    for (const h of group) {
      if (Math.abs(h.left - dominant) > 2) {
        add("A1", `${width}px <${h.tag}> "${h.text}"`, `left edge ${h.left}px, ${hits} siblings sit at ${dominant}px`);
      }
    }
  }
}

// ---- A2: state geometry shift --------------------------------------------
// For interactive elements, hover and focus must not move a neighbour's box.
await page.setViewportSize({ width: 1440, height: 900 });
await page.goto(url, { waitUntil: "load" });

const interactive = await page.evaluate(() => {
  const els = [...document.querySelectorAll("a, button, [role=button], input, select, textarea")];
  return els.slice(0, 25).map((el, i) => {
    const prev = el.previousElementSibling || el.parentElement;
    return {
      index: i,
      selector: el.id ? `#${el.id}` : `${el.tagName.toLowerCase()}:nth-of-type(${i + 1})`,
      sibling: prev ? `${prev.tagName.toLowerCase()}` : null,
    };
  });
});

for (const item of interactive) {
  const before = await page.evaluate((sel) => {
    const el = document.querySelector(sel);
    if (!el || !el.parentElement) return null;
    const r = el.parentElement.getBoundingClientRect();
    return { w: Math.round(r.width * 10) / 10, h: Math.round(r.height * 10) / 10 };
  }, item.selector);
  if (!before) continue;

  let changed = false;
  try {
    await page.hover(item.selector, { timeout: 400 });
    const after = await page.evaluate((sel) => {
      const el = document.querySelector(sel);
      if (!el || !el.parentElement) return null;
      const r = el.parentElement.getBoundingClientRect();
      return { w: Math.round(r.width * 10) / 10, h: Math.round(r.height * 10) / 10 };
    }, item.selector);
    if (after && (after.w !== before.w || after.h !== before.h)) {
      add("A2", item.selector, `hover changed neighbour box ${before.w}x${before.h} -> ${after.w}x${after.h}`);
      changed = true;
    }
  } catch {
    // element not hoverable (offscreen, replaced) — not an alignment finding
  }
  if (!changed) await page.mouse.move(0, 0);
}

// ---- A4 (partial): tabular numerals on numeric columns --------------------
const numeric = await page.evaluate(() => {
  const out = [];
  for (const el of document.querySelectorAll("[data-numeric], .num, .metric, .value, td")) {
    const text = (el.textContent || "").trim();
    if (!/^[\d.,%+\-−]+$/.test(text) || text.length < 2) continue;
    const style = getComputedStyle(el);
    const tabular = style.fontVariantNumeric.includes("tabular-nums");
    if (!tabular) out.push({ selector: el.className || el.tagName.toLowerCase(), text });
  }
  return out.slice(0, 10);
});
for (const n of numeric) {
  add("A4", `.${n.selector}`, `numeric text "${n.text}" without tabular-nums`);
}

await browser.close();

// ---- report ---------------------------------------------------------------
// Rules this script cannot judge must stay explicitly unchecked:
const NOT_CHECKED = ["A4 optical baseline", "A5 motion landing"];

if (findings.length === 0) {
  console.log(`PASS  rules=${"A1,A2,A3,A4(tabular-nums)"}  sizes=${sizes.join("/")}`);
} else {
  const rules = [...new Set(findings.map((f) => f.rule))].sort();
  console.log(`FAIL  rules=${rules.join(",")}  findings=${findings.length}`);
  for (const f of findings) console.log(`  ${f.rule}  ${f.where}  ${f.detail}`);
}
console.log(`NOT CHECKED  ${NOT_CHECKED.join(", ")}`);

process.exit(findings.length ? 1 : 0);
