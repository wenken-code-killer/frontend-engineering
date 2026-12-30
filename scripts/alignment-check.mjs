#!/usr/bin/env node
// Browser-driven check for visual alignment rules A1-A4.
// Rule definitions and wording live in design/alignment.md; this script only
// executes them and prints findings by rule number. It never restates a rule.
//
// Requires Playwright (not bundled — zero-dependency promise). Install it once:
//   npm i --no-save playwright && npx playwright install chromium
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
  console.error("playwright is not installed. Install it, then re-run:");
  console.error("  npm i --no-save playwright && npx playwright install chromium");
  process.exit(2);
}

const findings = [];
const add = (rule, where, detail) => findings.push({ rule, where, detail });

const browser = await chromium.launch();
// reducedMotion: pin scroll-reveal / entrance animations to their settled frame so
// hover measurements compare layout, not animation progress.
const context = await browser.newContext({ reducedMotion: "reduce" });
const page = await context.newPage();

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
    for (const parent of document.querySelectorAll("body, body *")) {
      // Only HTML layout boxes participate; SVG internals (chart labels, diagram
      // parts) are drawn shapes, not content columns.
      if (!(parent instanceof HTMLElement)) continue;
      const kids = [...parent.children]
        .filter((el) => el instanceof HTMLElement)
        .map((el) => {
          const cs = getComputedStyle(el);
          return { el, r: el.getBoundingClientRect(), cs };
        })
        .filter((x) => x.r.width > 0 && x.r.height > 0 && x.cs.display !== "inline" && x.cs.position !== "absolute" && x.cs.position !== "fixed");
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
            width: Math.round(r.width * 10) / 10,
            height: Math.round(r.height * 10) / 10,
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

  // Second A1 heuristic: a row of equal-size siblings (same tag, same width and
  // height within 2px) must keep even gaps. A stray margin / padding on one card
  // shows up as a gap spread larger than 2px.
  for (const group of report.groups) {
    if (group.length < 3) continue;
    const first = group[0];
    const sameShape = group.every(
      (g) => g.tag === first.tag && Math.abs(g.width - first.width) <= 2 && Math.abs(g.height - first.height) <= 2
    );
    if (!sameShape) continue;
    const sorted = [...group].sort((a, b) => a.left - b.left);
    const gaps = [];
    for (let i = 1; i < sorted.length; i++) {
      gaps.push(Math.round((sorted[i].left - (sorted[i - 1].left + sorted[i - 1].width)) * 10) / 10);
    }
    const spread = Math.max(...gaps) - Math.min(...gaps);
    if (spread > 2) {
      add("A1", `${width}px row of ${group.length} <${first.tag}>`, `uneven gaps between equal-size siblings: ${gaps.join(" / ")}px`);
    }
  }
}

// ---- A2: state geometry shift --------------------------------------------
// For interactive elements, hover must not change the element's own box or the
// box of any sibling (a spacing change that pushes its neighbours around).
await page.setViewportSize({ width: 1440, height: 900 });
await page.goto(url, { waitUntil: "load" });

const interactiveCount = await page.evaluate(() => {
  const els = [...document.querySelectorAll("a, button, [role=button], input, select, textarea")];
  // tag by DOM order so every measurement targets the same element
  els.slice(0, 40).forEach((el, i) => el.setAttribute("data-fe-check", String(i)));
  return Math.min(els.length, 40);
});

const snapshot = (sel) =>
  page.evaluate((sel) => {
    const el = document.querySelector(sel);
    if (!el) return null;
    const els = [el, ...(el.parentElement ? [...el.parentElement.children] : [])];
    return els.map((x, i) => {
      const r = x.getBoundingClientRect();
      return {
        label: i === 0 ? "self" : `sibling <${x.tagName.toLowerCase()}>`,
        x: Math.round((r.x + window.scrollX) * 10) / 10,
        y: Math.round((r.y + window.scrollY) * 10) / 10,
        w: Math.round(r.width * 10) / 10,
        h: Math.round(r.height * 10) / 10,
      };
    });
  }, sel);

const changed = (b, a) => Math.abs(b.x - a.x) > 0.5 || Math.abs(b.y - a.y) > 0.5 || Math.abs(b.w - a.w) > 0.5 || Math.abs(b.h - a.h) > 0.5;

for (let i = 0; i < interactiveCount; i++) {
  const sel = `[data-fe-check="${i}"]`;
  const before = await snapshot(sel);
  if (!before) continue;
  let after = null;
  try {
    await page.hover(sel, { timeout: 400 });
    await page.waitForTimeout(80);
    after = await snapshot(sel);
  } catch {
    // element not hoverable (offscreen, replaced) — not an alignment finding
  }
  await page.mouse.move(0, 0);
  await page.waitForTimeout(20);
  if (!after || after.length !== before.length) continue;
  for (let k = 0; k < before.length; k++) {
    const b = before[k];
    const a = after[k];
    if (b.w === 0 && b.h === 0 && a.w === 0 && a.h === 0) continue; // zero-area box, not a layout shift
    if (changed(b, a)) {
      add("A2", `${sel} ${a.label}`, `hover changed box (${b.x},${b.y} ${b.w}x${b.h}) -> (${a.x},${a.y} ${a.w}x${a.h})`);
    }
  }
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
console.log("LIMITS  A1 = heuristics (dominant edge in a row + even gaps between equal-size siblings), not a grid overlay; A2 = hover on the first 40 interactive elements; A4 = tabular-nums only");

process.exit(findings.length ? 1 : 0);
