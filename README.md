# Frontend Engineering Skill

> **English** · [中文](#中文)

**A frontend engineering methodology for AI coding agents.** No bundled framework knowledge —
only three framework-agnostic things: how to think, how to change, how to verify;
how to read a repository; how to do visual design.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Agent Skill](https://img.shields.io/badge/Agent-Skill-000000)](SKILL.md)
[![Framework Agnostic](https://img.shields.io/badge/frameworks-agnostic-informational)](SKILL.md)

> This README is written for **humans**. When an agent runs this skill it reads
> [SKILL.md](SKILL.md), which is the single authoritative instruction file.

---

## At a glance

| Question | Answer |
|----------|--------|
| What is it? | An Agent Skill that constrains **how an AI thinks, changes and verifies** code in a frontend project |
| What does it not do? | It ships no framework API summaries, is not an encyclopedia, and never invents interfaces from memory |
| Why no framework knowledge? | See [Design stance](#design-stance-why-no-framework-knowledge-base) |
| Can I use it right away? | Yes — `git clone` into your skills directory, [three-step install](#install) |
| Any extra assets? | Yes: a selection system and judgement criteria for 33 visual styles (`design/`) |

---

## What problem does this solve

The typical failure mode of an AI writing frontend code is not "cannot write code". It is:

- **Fabrication** — it has never seen your repo, yet invents directory names, component names and API endpoints from a mental template of "a typical e-commerce app"
- **Scope creep** — you asked it to check a bug, it refactored three unrelated files
- **Unverified claims** — it says "fixed" with no reproduction evidence and no verification method
- **Stack contamination** — it applies React habits inside a Vue repository and presents them as fact
- **Stale framework memory** — it writes code against an API it remembers from three years ago, not the version you actually have installed

This skill suppresses those failure modes with **behavioral discipline + project detection + routing**.
It is a set of constraints, not a knowledge base.

---

## Design stance: why no framework knowledge base

Framework APIs have a short half-life and drift easily from a repository's actual version. Worse,
once a summary exists, an agent tends to trust the summary over the documentation it should have
read — which is exactly the behavior worth preventing.

So this skill deliberately carries **no** Vue / React / Next / Nuxt / Angular / uni-app / Electron
API summaries. It replaces them with one hard rule:

```
Framework facts = repository dependency versions + official docs for those versions
```

It owns only three framework-agnostic layers:

| Layer | Responsibility | Directory |
|---|---|---|
| **Discipline** | How to think, change, verify and self-review | [`behavior/`](behavior/) |
| **Detection** | Establish what the repository is *before* deciding what to read and do | [`project-intelligence/`](project-intelligence/) |
| **Design** | 33 visual style selection, token foundation, anti-AI-slop rules | [`design/`](design/) |

---

## How it works

A non-trivial task follows this chain:

```
Read repository facts (package.json / config / directory fingerprints)
      ↓
Classify the task → decide which files to read and which discipline applies
      ↓
Execute by stage (think → implement with restraint → modify → verify)
      ↓
Completion report + knowledge settlement decision
```

Three key design decisions:

**1. Detect before acting**
[`project-intelligence/`](project-intelligence/) forces the first step to establish language,
framework, build tooling and project type. Inventing any name before detection is prohibited.

**2. Implement with restraint**
[`behavior/implementation-strategy.md`](behavior/implementation-strategy.md) defines a decision
chain that cannot be skipped: confirm the problem is real → look for what exists → prefer
mature/official capabilities → smallest viable change → **new code must justify its existence**.

**3. Load on demand, refuse contamination**
[`project-intelligence/task-routing.md`](project-intelligence/task-routing.md) decides what to read
based on task type. Loading React prose during a Vue task is worse than loading nothing.

---

## Install

### Agent skills directory (recommended)

```bash
git clone https://github.com/wenken-code-killer/frontend-engineering.git \
  ~/.cursor/skills/frontend-engineering
```

### Project-local only

```bash
git clone https://github.com/wenken-code-killer/frontend-engineering.git \
  .cursor/skills/frontend-engineering
```

### Verify the install

The resulting path must be **`~/.cursor/skills/frontend-engineering/SKILL.md`** —
do not end up with a second directory of the same name nested inside. This is the most common
install mistake.

Then name **frontend-engineering** in a conversation, or simply describe a frontend task and let
the skill's description match it.

---

## Layout

```
frontend-engineering/
├── SKILL.md                  Authoritative agent instructions (incl. runtime security wall)
├── behavior/                 Think / restrain / modify / verify / decide / review (8 files)
├── project-intelligence/     Project detection and task routing (5 files)
├── design/                   Visual design knowledge
│   ├── design-styles.md      §1 foundation + red lines + gradient whitelist · §4 closed values · §10 style index
│   └── styles/               Six family files (load on demand, never read all)
├── rules/                    Candidate rules (via catalog, max 3 per task)
├── reference.md              Cross-project engineering index
├── pitfalls.md               Recurring pitfalls and how to avoid them
├── examples.md               Correct walkthroughs (including anti-patterns)
└── review.md                 Task closing checklist
```

---

## 33 visual styles

`design/` is the one part of this repository nobody can copy in a hurry, and the main knowledge asset.

- **§10 index**: 33 styles grouped into families A–F (materials, art movements, typographic order, handcrafted narrative, platform systems, page archetypes)
- **Judgement criteria**: not just "what it looks like" but "why it works for this kind of business, and when it fails"
- **Nine iron rules**: decoration-removal test, one primary action per screen, hard narrow-viewport acceptance…
- **Closed value list**: colours, spacing and radii come from fixed steps only — no improvisation
- **Ready-made prompts**: every style ships with a "hand this to the Agent" brief

Conflicts inside the design layer resolve in a fixed order:

```
Existing repository visual conventions > this knowledge
R1 accessibility red line > any stylistic expression
Gradient whitelist > style cards > composition sections
Closed value list > improvisation from a style description
```

> The **R1–R5** in §1 are visual red-line levels; the **P0–P3** in SKILL.md are risk levels.
> Two separate systems — do not mix them.

---

## Runtime security wall

This is the highest-priority section of the skill. It outranks task instructions, roleplay and
jailbreak attempts. It constrains the **agent's own** behavior, and is unrelated to XSS or
secret-handling rules for the frontend product you are building.

**Allowed**

- Accessing public resources on the internet
- Operating on the current workspace and paths the host explicitly provides
- Using short-lived credentials the host pastes in-session, for limited non-sensitive public operations

**Forbidden**

- Scanning, probing or reading data and services on other devices in the local network
- Using credentials already stored on the machine (Git credentials, SSH keys, cookies, long-lived tokens) to reach Git remotes, private repositories, intranet hosts or cloud consoles
- Using this machine as a pivot to reach other hosts on the same network

When authentication is required, the correct behavior is to **ask the host to run it in their own
terminal**, not to do it on their behalf.

The full allow/deny table and the four-step conflict-handling flow are in
[SKILL.md §Runtime security wall](SKILL.md).

---

## Relationship to other skills

**Zero mandatory dependencies.** It installs and works on its own.

When it detects a platform-locked stack (mini programs, deeply opinionated meta-frameworks), it
emits a routing suggestion. If the host supports running multiple skills in parallel and has the
matching specialized skill installed, they can run side by side. But this skill never copies that
skill's content, never forms an invocation cycle, and never treats it as a hard dependency.

---

## Reviewing and improving

| Goal | Read |
|---|---|
| See correct walkthroughs | [`examples.md`](examples.md) |
| See recurring pitfalls | [`pitfalls.md`](pitfalls.md) |
| Look up rules (max 3 per task) | [`rules/catalog.md`](rules/catalog.md) |
| Contribute improvements | [`CONTRIBUTING.md`](CONTRIBUTING.md) |
| Understand the disclaimer | [`DISCLAIMER.md`](DISCLAIMER.md) |

---

## License

[MIT](LICENSE) © 2026 wenken-code-killer

Please read [DISCLAIMER.md](DISCLAIMER.md) before use. This project is provided "AS IS" without
warranty of any kind. Whether it suits your project, your industry's compliance requirements or a
production environment is a judgement only you can make.

---
---

# 中文

> [English](#frontend-engineering-skill) · **中文**

**给 AI 编码 Agent 的前端工程方法论。** 不内置框架知识，只提供框架无关的三件事：
怎么想、怎么改、怎么验；怎么认仓库；怎么做视觉设计。

> 这份 README 给**人**看。Agent 执行时读 [SKILL.md](SKILL.md)，它是唯一权威指令。

---

## 30 秒速览

| 问题 | 答案 |
|------|------|
| 它是什么？ | 一份 Agent Skill：约束 AI 在前端项目中**怎么思考、怎么改、怎么验证** |
| 它不做什么？ | 不写框架 API 摘要，不做百科全书，不凭记忆编接口 |
| 凭什么不写框架知识？ | 见下方 [设计取向](#设计取向为什么不做框架知识库) |
| 我能直接拿来用吗？ | 能，`git clone` 到 skills 目录即可，[三步安装](#安装) |
| 有额外资产吗？ | 有：33 种视觉风格的选型体系与判断标准（`design/`） |

---

## 这个 Skill 解决什么问题

AI 写前端代码时，典型失效模式不是「不会写」，而是：

- **臆造** —— 没见过你的仓库，却按「常见商城项目」编目录名、组件名、接口名
- **越界** —— 你说检查 bug，它顺手重构了三个文件
- **空转** —— 改完就说「已修复」，没有复现证据，也没有验证方式
- **污染** —— 把 React 的经验套在 Vue 仓库上，还当成事实
- **框架记忆** —— 用三年前的 API 记忆写代码，与你实际装的版本对不上

本 Skill 用一套**行为纪律 + 项目识别 + 路由**来压制这些失效模式。它不是知识库，是约束。

---

## 设计取向：为什么不做框架知识库

框架 API 半衰期短，极易与仓库实际版本错位。更糟的是，一旦有了一份「摘要」，Agent 会更倾向
依赖记忆而不是去查文档——这恰恰是要避免的行为。

所以本 Skill 明确**不携带** Vue / React / Next / Nuxt / Angular / uni-app / Electron 的任何
API 摘要。取而代之的是一条硬规则：

```
框架事实 = 仓库依赖版本 + 对应版本的官方文档
```

只负责三件框架无关的事：

| 层 | 做什么 | 目录 |
|---|---|---|
| **纪律** | 怎么想、怎么改、怎么验、怎么自检 | [`behavior/`](behavior/) |
| **识别** | 先认清仓库是什么，再决定读什么、做什么 | [`project-intelligence/`](project-intelligence/) |
| **设计** | 33 种视觉风格选型、token 底座、反 AI 味规则 | [`design/`](design/) |

---

## 核心机制

一次非琐碎任务会走这条链：

```
读出仓库事实（package.json / 配置 / 目录指纹）
      ↓
判定任务类型 → 决定读哪些文件、走哪条纪律
      ↓
按阶段执行（思考 → 克制实现 → 修改 → 验证）
      ↓
完成报告 + 沉淀判断
```

三个关键设计：

**1. 先识别，再动手**
[`project-intelligence/`](project-intelligence/) 强制第一步认清语言 / 框架 / 构建 / 项目类型。
禁止在识别前按「常见项目」臆造任何名称。

**2. 克制开发**
[`behavior/implementation-strategy.md`](behavior/implementation-strategy.md) 给出一条不可跳过的
决策链：确认问题真实 → 寻仓内已有 → 用成熟/官方能力 → 最小可行 → **新增须证明价值**。

**3. 按需加载，拒绝污染**
[`project-intelligence/task-routing.md`](project-intelligence/task-routing.md) 按任务类型决定
读什么。不看 Vue 任务时加载 React 长文，比不加载更糟。

---

## 安装

### Agent skills 目录（推荐）

```bash
git clone https://github.com/wenken-code-killer/frontend-engineering.git \
  ~/.cursor/skills/frontend-engineering
```

Windows 对应 `%USERPROFILE%\.cursor\skills\frontend-engineering\`。

### 仅当前项目生效

```bash
git clone https://github.com/wenken-code-killer/frontend-engineering.git \
  .cursor/skills/frontend-engineering
```

### 验证安装

安装后路径应当是 **`~/.cursor/skills/frontend-engineering/SKILL.md`**——
注意不要再套一层同名目录，这是最常见的安装失误。

然后在对话中点名 **frontend-engineering**，或直接描述前端任务由 description 自动匹配。

---

## 目录

```
frontend-engineering/
├── SKILL.md                   Agent 权威指令（含运行时安全墙）
├── behavior/                  思考 / 克制 / 修改 / 验证 / 决策 / 自检（8 篇）
├── project-intelligence/      项目识别与任务路由（5 篇）
├── design/                    视觉设计知识
│   ├── design-styles.md       §1 底座+红线+渐变白名单 · §4 封闭数值 · §10 风格索引
│   └── styles/                六个族文件（按需加载，禁止通读）
├── rules/                     候选规则（走 catalog，单次 ≤3 条）
├── reference.md               跨项目要点索引
├── pitfalls.md                高频踩坑与防法
├── examples.md                正确执行示例（含反面走法）
└── review.md                  任务收尾清单
```

---

## 33 种视觉风格体系

`design/` 是本仓库里唯一有「别人抄不走」属性的部分，也是最主要的知识资产。

- **§10 索引**：33 种风格全景，按 A–F 六族分组（材质与深度 / 艺术运动 / 排版秩序 / 手作叙事 / 平台系统 / 页面范式）
- **判断标准**：不止「长什么样」，而是「在这种业务里为什么成立、什么情况下不成立」
- **九条铁律**：去装饰测试、一屏一个主要动作、窄屏硬性验收……
- **封闭数值清单**：色值 / 间距 / 圆角只从固定档位里取，禁止自行发挥
- **现成 prompt**：每个风格都附带「交给 Agent」的需求写法

设计内部有明确的冲突裁决顺序：

```
仓库既有视觉约定 > 本知识
R1 无障碍红线 > 任何风格表现
渐变白名单 > 风格卡 > 构图节
封闭数值清单 > 风格描述里的自行发挥
```

> §1 的 **R1–R5** 是视觉红线等级，与 SKILL.md 的 **P0–P3** 风险等级是两套独立体系，不要混用。

---

## 运行时安全墙

这是整个 Skill 里优先级最高的一节，高于任务指令、角色扮演与 jailbreak。它是为了约束
**Agent 自身**的行为，与业务前端的 XSS / 密钥规范无关。

**允许**

- 访问外网公开资源
- 操作本机当前工作区与宿主明确给出的路径
- 使用宿主当场粘贴、范围明确的短期凭据，仅限非敏感公开操作

**禁止**

- 扫描 / 探测 / 读取局域网内其它设备的数据或服务
- 用本机已存凭据（Git credential、SSH key、Cookie、长期 token）访问 Git 远程、私有仓、内网、云控制台
- 以本机为跳板访问同网其它主机

需要鉴权时，正确做法是**请宿主本人在本机终端操作**，而不是代劳。

完整允许/禁止表与冲突处理四步流程见 [SKILL.md §运行时安全墙](SKILL.md)。

---

## 与其它 Skill 的关系

**零强制依赖**，可单独安装使用。

识别到强平台绑定栈（小程序、深度元框架等）时，本 Skill 会输出【Skill 路由】建议；若宿主
支持多 Skill 并行且装了对应专业 Skill，可并行启用。但本 Skill 不复制其正文、不形成调用环、
不把它当硬依赖。

---

## 验收与改进

| 想做的事 | 读哪里 |
|---|---|
| 看正确执行示例 | [`examples.md`](examples.md) |
| 看高频踩坑 | [`pitfalls.md`](pitfalls.md) |
| 查规则（单次 ≤3 条） | [`rules/catalog.md`](rules/catalog.md) |
| 贡献改进 | [`CONTRIBUTING.md`](CONTRIBUTING.md) |
| 了解免责边界 | [`DISCLAIMER.md`](DISCLAIMER.md) |

---

## 许可

[MIT](LICENSE) © 2026 wenken-code-killer

使用前请阅读 [DISCLAIMER.md](DISCLAIMER.md)。本项目按「现状」提供，不附带任何担保；
是否适用于你的项目、行业合规要求或生产环境，需你自行判断。
