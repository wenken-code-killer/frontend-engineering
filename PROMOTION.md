# Promotion & distribution

> Ready-to-use launch copy, directory submissions and demo script for
> `frontend-engineering` and its optional companion `overdamped-motion`.

---

## Core message

| Language | One-liner |
|---|---|
| English | **Engineering discipline first. Visual alignment by default.** An Agent Skill that stops AI from inventing APIs, drifting pixels and bouncing animations. |
| 中文 | **工程纪律先行，视觉对齐默认生效。** 给 AI 编码 Agent 的前端方法论：不臆造接口、不漂移像素、不弹跳过冲。 |

### Proof points (put these above the fold)

- **33** visual styles with judgement criteria, nine iron rules and ready-made agent prompts
- **A1–A5** visual alignment red lines — flush edges, optical baselines, zero state geometry shift
- **P0–P3** risk levels + **R1–R5** visual red lines + a highest-priority runtime security policy backed by host controls
- **0** bundled framework API summaries — facts always come from the repo's versions and official docs
- **0** hard dependencies — works alone in Claude Code, Cursor, Codex, OpenCode, Windsurf and Copilot

### The hook that travels

Most AI-generated UI fails on three visible things: **drifted alignment**, **geometry jumping on
state change**, and **bouncy/AI-slop motion**. This skill names all three with hard red lines
(A1–A5, R1–R5, overdamped baseline) and checks them *before* shipping. That is more concrete and
more shareable than "a big style catalog".

---

## Distribution channels

| Channel | Action | Priority |
|---|---|---|
| `skills.sh` (skills CLI) | Put the one-command install in every post: `npx skills add wenken-code-killer/frontend-engineering -g`. Installs are indexed and ranked automatically — no submission form exists | P0 |
| Claude Code plugin marketplace | `.claude-plugin/marketplace.json` lives in the repo root: `/plugin install frontend-engineering --marketplace wenken-code-killer/frontend-engineering` (2.1.275+); older builds: `/plugin marketplace add wenken-code-killer/frontend-engineering` then `/plugin install frontend-engineering@frontend-engineering` | P0 |
| `BehiSecc/awesome-claude-skills`, `rohitg00/awesome-claude-code-toolkit` | Link-only PR adding one row to the list (`frontend-engineering` → repo URL + `npx skills add` install) | P0 |
| `sickn33/agentic-awesome-skills` | PR with frontmatter-compliant `SKILL.md` copy into `skills/frontend-engineering/`, pass `npm run validate` | P0 |
| Chinese skills indexes (`awesome-agent-skills` bilingual, `awesome-design-md` style category) | Link-only entry, bilingual description | P0 |
| GitHub repo | Publish a Release from the existing `v1.2.0` tag (paste `CHANGELOG.md`), push `v1.2.1`, set topics, add companion link | P0 |
| `hesreallyhim/awesome-claude-code`, `travisvn/awesome-claude-skills`, `SecDome/Awesome-Skills` | One-line entry via PR, following each list's contributing guide | P1 |
| X / 推特 | Chinese launch post + English reply thread, attach the 30-second demo | P0 |
| 掘金 / 思否 / V2EX | Technical write-up: "怎么让 AI 写的前端不再像素漂移" with before/after screenshots | P1 |
| Reddit `r/cursor`, `r/ClaudeAI` | Show the alignment gate and example prompts, no self-promotion fluff | P1 |
| Companion repo `overdamped-motion` | Cross-link both READMEs; submit to the same directories | P1 |

> Note: `JackyST0/awesome-agent-skills` requires **512+ stars** for community entries.
> Do not spend time submitting there until the threshold is met.

---

## Directory submission entry

For `sickn33/agentic-awesome-skills` (source-only PR; do not include generated catalog files):

```yaml
name: frontend-engineering
description: "Framework-agnostic frontend engineering discipline with visual alignment gates and a 33-style design atlas"
category: development
risk: safe
source: community
source_repo: wenken-code-killer/frontend-engineering
source_type: community
date_added: "2026-12-29"
author: wenken-code-killer
tags: [frontend, design-systems, visual-alignment, code-review, agent-skill]
tools: [claude, cursor, gemini]
```

Required body sections for that directory's Quality Bar:

- `## When to Use` — explicit activation conditions
- `## Example` — a copy-paste prompt
- `## Limitations` — no framework API summaries, no hard dependencies, human makes final decision

Link-only index entry (bilingual):

```markdown
| frontend-engineering | 工程纪律 + 视觉对齐门禁 + 33 种风格体系的前端 Agent Skill | All | [GitHub](https://github.com/wenken-code-killer/frontend-engineering) |
```

---

## Launch copy: Chinese (X / 推特)

```text
做了个前端 Agent Skill，专治 AI 写页面的三个老毛病：

1. 像素漂移：标题、卡片、按钮各差 2–8px
2. 状态跳变：hover / loading 一出现就把下面内容顶动
3. 回弹与 AI 味：紫粉渐变 + 厚阴影 + 无意义弹跳

把「视觉对齐」做成硬门禁 A1–A5，配套 33 种视觉风格、封闭 token 数值、反 AI 味清单，
还有一条最高优先级运行时安全策略（由宿主权限与沙箱提供技术保障）（不扫局域网、不复用本机已存凭据）。

不内置框架知识：框架事实一律来自仓库依赖版本 + 对应官方文档。
零依赖，Claude / Cursor / Codex / Copilot 都能装。

npx skills add wenken-code-killer/frontend-engineering -g
```

另外把过阻尼动效拆成了独立 Skill：overdamped-motion，可选搭配。
```

---

## Launch copy: English (X / 推特)

```text
An Agent Skill for the three things AI-generated UIs keep getting wrong:

1. Drifted alignment — 2–8px offsets between related edges
2. Geometry shift — hover/loading states push the layout
3. Bouncy AI-slop motion and purple gradients

Visual alignment is a hard gate (A1–A5), backed by 33 curated styles, closed token values,
an anti-AI-slop checklist and a highest-priority runtime security policy backed by host controls.

No bundled framework APIs: facts come from your repo's dependency versions + official docs.
Zero hard dependencies.

npx skills add wenken-code-killer/frontend-engineering -g
```

---

## Launch copy: 掘金 / 技术文章骨架

Title options:

- 《让 AI 写的前端不再像素漂移：把视觉对齐做成 Agent 的硬门禁》
- 《不教框架 API，只教纪律：一个前端工程 Skill 的设计取舍》

Outline:

1. 问题：AI 写前端失败不在「不会写」，而在臆造接口、越界重构、像素漂移
2. 为什么刻意不内置框架知识（半衰期 + 摘要会污染 Agent 查文档的习惯）
3. 视觉对齐 A1–A5：共享边缘 / 状态零几何跳变 / 跨断点轴线 / 光学基线 / 动效落点
4. 33 风格体系与封闭数值清单：为什么「范围收敛」比「194 条规则」更可用
5. 运行时安全策略：约束 Agent 自己，不扫局域网、不复用已存凭据
6. 前后对照截图 + 三条可复制 prompt
7. 安装方式与与 `overdamped-motion` 的关系

---

## 30-second demo script (screen recording)

1. **0–5s** Show a rough AI-generated dashboard with misaligned left edges and a submit button
   that shifts the form on loading.
2. **5–12s** Paste the alignment audit prompt from README `Example prompts`.
3. **12–22s** Show the agent emitting findings in A1–A5 terms *before* editing, then fixing with
   reserved space and an overdamped transition.
4. **22–30s** Show the final flush edges, zero geometry shift, and end card:
   `npx skills add wenken-code-killer/frontend-engineering -g`.

Caption the before/after with the exact A-rule numbers — concrete numbers travel better than
adjectives.

---

## First 7 days

| Day | Action |
|---|---|
| 1 | Push `v1.2.0`, publish companion `overdamped-motion`, cross-link READMEs |
| 2 | Submit both skills to `agentic-awesome-skills`, run `npm run validate` locally first |
| 3 | Chinese X launch post + demo video |
| 4 | English X launch post + reply thread with the alignment spec |
| 5 | Chinese technical article with before/after screenshots |
| 6 | Respond to issues, fix any broken install path or frontmatter warning |
| 7 | Review which channel drove installs; update README proof points with real usage |

---

## Badge block (for README top)

```markdown
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Agent Skill](https://img.shields.io/badge/Agent-Skill-000000)](SKILL.md)
[![Framework Agnostic](https://img.shields.io/badge/frameworks-agnostic-informational)](SKILL.md)
[![Visual Alignment](https://img.shields.io/badge/visual--alignment-first--class-teal)](design/alignment.md)
[![33 Styles](https://img.shields.io/badge/design--styles-33-purple)](design/design-styles.md)
```

Keep the README first screen focused on **alignment + anti-AI-slop + discipline**. The security
wall and the no-framework-knowledge stance are differentiators, but they are trust signals, not
the headline.

---

## Social preview (1280×640)

`assets/social-preview.png` is the repo card: GitHub → Settings → Social preview → Edit → upload
that file. The showcase site exposes the same image through `og:image` / `twitter:image`
(`site/index.html`), so links shared on X or in chat render a card instead of a bare URL.
The card is a plain HTML file, `assets/social-preview.html`, rendered in a 1280×640 headless
browser (`--window-size=1280,640 --force-device-scale-factor=1`).
