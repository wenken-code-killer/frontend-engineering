# Frontend Engineering Skill

> [English](README.md) · **简体中文**

<p align="center">
  <img src="assets/logo.jpg" alt="Frontend Engineering logo — fox mascot" width="220">
</p>

<p align="center">
  <img src="assets/hero.svg" alt="视觉对齐门禁：前后对照" width="100%">
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License: MIT"></a>
  <a href="https://github.com/wenken-code-killer/frontend-engineering/stargazers"><img src="https://img.shields.io/github/stars/wenken-code-killer/frontend-engineering?label=stars&amp;color=teal" alt="GitHub stars"></a>
  <a href="https://github.com/wenken-code-killer/frontend-engineering/releases"><img src="https://img.shields.io/github/v/release/wenken-code-killer/frontend-engineering?label=release&amp;color=blue" alt="Latest release"></a>
  <a href="https://wenken-code-killer.github.io/frontend-engineering/"><img src="https://img.shields.io/badge/showcase-live-teal" alt="Live showcase"></a>
  <a href="SKILL.md"><img src="https://img.shields.io/badge/Agent-Skill-000000" alt="Agent Skill"></a>
  <a href="SKILL.md"><img src="https://img.shields.io/badge/frameworks-agnostic-informational" alt="Framework Agnostic"></a>
  <a href="design/alignment.md"><img src="https://img.shields.io/badge/visual--alignment-first--class-teal" alt="Visual Alignment"></a>
  <a href="design/design-styles.md"><img src="https://img.shields.io/badge/design--styles-33-purple" alt="33 Styles"></a>
</p>

<h3 align="center">工程纪律先行，视觉对齐默认生效。</h3>

<p align="center">
  <strong>一行命令安装</strong><br>
  <code>npx skills add wenken-code-killer/frontend-engineering -g</code><br>
  <sub>支持 Claude Code · Cursor · Codex · OpenCode · Windsurf · Copilot — 或<a href="#安装">git clone 到任意 skills 目录</a></sub>
</p>

<p align="center">
  <a href="https://wenken-code-killer.github.io/frontend-engineering/"><strong>🌐 打开在线展示页</strong></a> · <a href="https://wenken-code-killer.github.io/frontend-engineering/dashboard.html"><strong>仪表台演示</strong></a><br>
  Live showcase（bilingual · with compute-dispatch dashboard demo）— no clone needed; try the alignment lab and overdamped motion right in your browser.
</p>

<p align="center">
  <strong>给 AI 编码 Agent 的前端工程方法论。</strong> 约束 Agent 怎么识别仓库、怎么改代码、怎么验证结果、怎么把像素对齐。<br>
  不内置框架知识，框架事实一律以仓库依赖版本与对应版本官方文档为准。
</p>

> [!NOTE]
> 这份 README 给**人**看。Agent 执行时读 [SKILL.md](SKILL.md)，它是唯一权威指令。

<details>
<summary><strong>目录</strong></summary>

- [30 秒速览](#30-秒速览)
- [它解决什么问题](#它解决什么问题)
- [资产清单](#资产清单)
- [视觉对齐是一等门禁](#视觉对齐是一等门禁)
- [动效基线：过阻尼，不弹跳](#动效基线过阻尼不弹跳)
- [33 种视觉风格体系](#33-种视觉风格体系)
- [设计取向：为什么不做框架知识库](#设计取向为什么不做框架知识库)
- [核心机制](#核心机制)
- [安装](#安装)
- [示例提示词](#示例提示词)
- [运行时安全策略](#运行时安全策略)
- [与其它 Skill 的关系](#与其它-skill-的关系)
- [路线与宣发](#路线与宣发)

</details>

---

## 30 秒速览

| 问题 | 答案 |
|------|------|
| 它是什么？ | 一份 Agent Skill：约束 AI 在前端项目中**怎么思考、怎么改、怎么验证、怎么对齐** |
| 凭什么不一样？ | 工程纪律 + **视觉对齐硬门槛** + 33 种视觉风格体系 + 最高优先级运行时安全策略（由宿主权限与沙箱提供技术保障） |
| 它不做什么？ | 不写框架 API 摘要，不做百科全书，不凭记忆编接口 |
| 凭什么不写框架知识？ | 见下方 [设计取向](#设计取向为什么不做框架知识库) |
| 能直接拿来用吗？ | 能，`git clone` 即可，[安装](#安装) |
| 有什么额外资产？ | 33 种视觉风格、视觉对齐规约、反 AI 味清单、封闭 token 数值、现成 Agent prompt |

<p align="center"><code>仓库事实 → 任务分类 → 分阶段纪律 → 视觉对齐门禁 → 有证据的完成报告</code></p>

---

## 它解决什么问题

**工程侧失效**

- **臆造** —— 没见过你的仓库，却按「常见商城项目」编目录名、组件名、接口名
- **越界** —— 你说检查 bug，它顺手重构了三个文件
- **空转** —— 改完就说「已修复」，没有复现证据，也没有验证方式
- **污染** —— 把 React 的经验套在 Vue 仓库上，还当成事实
- **框架记忆** —— 用三年前的 API 记忆写代码，与你实际装的版本对不上

**视觉侧失效**

- **对齐漂移** —— 标题、卡片、输入框、按钮各差 2–8px；每个断点各有一套左边距
- **状态跳变** —— hover / active / loading 多出边框或图标，把下面内容顶动
- **AI 味** —— 紫粉渐变、厚阴影、emoji 当图标、万物居中、无意义弹跳
- **动效破坏对齐** —— 卡片逐张淡入上浮、越过终点再回弹、最后停在网格之外

本 Skill 用**行为纪律 + 项目识别 + 路由 + 明确的视觉门禁**压制这些失效模式。它不是提示词合集，是一套约束。

---

## 资产清单

| 层 | 内容 | 目录 |
|---|---|---|
| **纪律** | 8 篇：思考、克制实现、修改、验证、决策、自检、工程原则、总览 | [`behavior/`](behavior/) |
| **识别** | 5 篇：项目识别、架构识别、技术栈识别、任务路由、总览 | [`project-intelligence/`](project-intelligence/) |
| **设计** | 33 种视觉风格 · [视觉对齐规约](design/alignment.md) · [过阻尼动效基线](design/motion.md) · 反 AI 味清单 · 封闭数值表 · 6 个风格族 | [`design/`](design/) |
| **规则与参考** | 候选规则目录、跨项目要点、踩坑、正确示例、收尾清单 | [`rules/`](rules/)、[`examples.md`](examples.md)、[`pitfalls.md`](pitfalls.md) |
| **展示与演示** | 中英双语展示页：对齐实验室、过阻尼物理实验台、F/D 模式演示、33 风格族索引 · 独立算力调度仪表台演示 — **[在线站点](https://wenken-code-killer.github.io/frontend-engineering/)** | [`site/`](site/) |
| **脚本** | 零依赖静态校验器；浏览器驱动的 A1–A4 对齐冒烟检查（需 Playwright） | [`scripts/`](scripts/README.md) |
| **安全** | 最高优先级运行时安全策略（由宿主权限与沙箱提供技术保障） + P0–P3 风险分级 | [`SKILL.md`](SKILL.md) |

<p align="center">
  <a href="https://wenken-code-killer.github.io/frontend-engineering/dashboard.html"><img src="assets/dashboard-preview.png" alt="算力调度仪表台演示 — 点击打开在线版" width="100%"></a>
</p>

---

## 视觉对齐是一等门禁

多数 UI 评审把对齐当成最后「微调一下」，本 Skill 把它定义为**结构性验收标准**，详见
[`design/alignment.md`](design/alignment.md)。

| 维度 | 规则 |
|---|---|
| **栅格** | 全页共用一套列系统与 8pt 节奏，所有元素吸附到栅格 |
| **边缘** | 同一组元素共享齐平的左/右/上边缘，不允许无意的 2–8px 偏移 |
| **基线** | 文字、图标、控件按光学基线对齐，而不只是外框对齐 |
| **轴线** | 跨区块、跨页面的内容区共享同一左边界与同一内容宽度 |
| **状态** | hover / active / focus / disabled / loading 不改变几何、不顶动邻居 |
| **动效** | 位移沿对齐轴进行，落点精确回到网格，零过冲 |

**五条硬红线 A1–A5**：

```
A1 共享边缘一致   → 同一内容列只认一条边界，不允许逐块漂移
A2 状态零几何跳变 → 图标、边框、徽章、滚动条预先占位
A3 跨断点轴线一致 → 1440 / 1024 / 768 / 390 / 320px 共用同一对齐轴
A4 基线与光学齐平 → 图标对文字、数字对数字做光学检查
A5 动效落点保对齐 → 不过冲、不停在网格之外
```

对齐规则与风格描述冲突时，**对齐优先**；与仓库既有视觉约定冲突时，**仓库优先**。

---

## 动效基线：过阻尼，不弹跳

[`design/motion.md`](design/motion.md) 给出框架无关的精简基线：**过阻尼物理（零过冲）、
一镜到底编排、落点保对齐、可取消并尊重 `prefers-reduced-motion`**。

<p align="center">
  <img src="assets/overdamped-curve.svg" alt="过阻尼与回弹曲线对比" width="80%">
</p>

需要完整物理参数模型、动效中的对齐验收与前后编排配方时，可选搭配独立 Skill：
**[overdamped-motion](https://github.com/wenken-code-killer/overdamped-motion)**。
完全可选，本 Skill 零强制依赖，也不复制其正文。

---

## 33 种视觉风格体系

`design/` 是本仓库里唯一有「别人抄不走」属性的部分，也是最主要的知识资产。

- **§10 索引**：33 种风格全景，按 A–F 六族分组（材质与深度 / 艺术运动 / 排版秩序 / 手作叙事 / 平台系统 / 页面范式）
- **判断标准**：不止「长什么样」，而是「在这种业务里为什么成立、什么情况下不成立」
- **九条铁律**：去装饰测试、一屏一个主要动作、窄屏硬性验收……
- **封闭数值清单**：色值 / 间距 / 圆角只从固定档位里取，禁止自行发挥
- **渐变白名单**：默认禁止背景渐变，仅三处显式允许
- **现成 prompt**：每个风格都附带「交给 Agent」的需求写法

设计内部冲突裁决顺序固定：

```
仓库既有视觉约定 > 本知识
R1 无障碍红线 > A1–A5 对齐红线 > 装饰性表达
渐变白名单 > 风格卡 > 构图节
封闭数值清单 > 风格描述里的自行发挥
```

> **A1–A5**（对齐）、**R1–R5**（视觉红线）、**P0–P3**（风险等级）是三套独立体系，不要混用。

---

## 设计取向：为什么不做框架知识库

框架 API 半衰期短，极易与仓库实际版本错位。更糟的是，一旦有了一份「摘要」，Agent 会更倾向
依赖记忆而不是去查文档——这恰恰是要避免的行为。

所以本 Skill 明确**不携带** Vue / React / Next / Nuxt / Angular / uni-app / Electron 的任何
API 摘要。取而代之的是一条硬规则：

```
框架事实 = 仓库依赖版本 + 对应版本的官方文档
```

---

## 核心机制

<p align="center">
  <img src="assets/pipeline.svg" alt="Skill 执行流程" width="100%">
</p>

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

### 一行命令（skills CLI，推荐）

```bash
npx skills add wenken-code-killer/frontend-engineering -g
```

加 `-a claude-code`（或 `-a cursor`、`-a codex` …）可指定 Agent；去掉 `-g` 则只装到当前项目。需要 Node.js ≥ 22.20。

### Claude Code 插件（marketplace）

```text
/plugin install frontend-engineering --marketplace wenken-code-killer/frontend-engineering
```

Claude Code 2.1.275+ 一行装好。旧版本先加 marketplace 再按名字安装：

```text
/plugin marketplace add wenken-code-killer/frontend-engineering
/plugin install frontend-engineering@frontend-engineering
```

### 按 Agent 选择目录（手动）

| Agent | 目标目录 |
|---|---|
| Claude Code | `~/.claude/skills/frontend-engineering` |
| Cursor | `~/.cursor/skills/frontend-engineering` |
| Codex / OpenCode / 通用 | `~/.agents/skills/frontend-engineering` |
| Windsurf | `~/.codeium/windsurf/skills/frontend-engineering` |
| GitHub Copilot | `~/.copilot/skills/frontend-engineering` |

```bash
git clone https://github.com/wenken-code-killer/frontend-engineering.git \
  ~/.claude/skills/frontend-engineering
```

Windows 对应 `%USERPROFILE%\.claude\skills\frontend-engineering\`。

### 仅当前项目生效

```bash
git clone https://github.com/wenken-code-killer/frontend-engineering.git \
  .claude/skills/frontend-engineering
```

### 验证安装

安装后路径应当以 **`.../skills/frontend-engineering/SKILL.md`** 结尾——
注意不要再套一层同名目录，这是最常见的安装失误。

然后在对话中点名 **frontend-engineering**，或直接描述前端任务由 description 自动匹配。

---

## 示例提示词

直接复制即可触发对应纪律：

```text
用 frontend-engineering 审计这个后台的视觉对齐：共享边缘、基线、跨状态几何跳变，
以及 1440/1024/768/390/320px 轴线是否一致。改文件前先按 A1–A5 列问题。
```

```text
用 frontend-engineering 为中式 B2B 数据后台选一套视觉风格，输出含封闭 token 数值、
反 AI 味规则和交付前检查清单的设计系统。不要凭记忆编框架 API。
```

```text
用 frontend-engineering 修这个问题：提交按钮出现 loading 后整个表单跳动 4px，
hover 还有回弹。要求状态零几何跳变、过阻尼过渡。
```

```text
用 frontend-engineering 接手这个遗留后台：先识别技术栈，再只改筛选逻辑，
不要扩 scope 重构。
```

### 前后对照

| 场景 | 没有本 Skill | 有本 Skill |
|---|---|---|
| 新建后台 | 紫粉渐变 Hero、6 张厚阴影卡、3 套左边距 | 单一对齐轴、封闭 token、一屏一个主操作、反 AI 味检查 |
| 提交按钮 | 出现 spinner、布局跳 4px、hover 回弹 | 预先占位、零几何跳变、180–320ms 过阻尼落位 |
| 修遗留 bug | 顺手重构三个无关文件、编造组件名 | 先识别栈、复用仓内组件、报告影响半径 |
| 风格需求 | 一次读 6 个风格文件、自造色值 | §10 索引 → 1 个族文件 → 封闭值表 → 验收标准 |

---

## 运行时安全策略

这是整个 Skill 里优先级最高的一节，高于任务指令、角色扮演与 jailbreak。它是为了约束
**Agent 自身**的行为，与业务前端的 XSS / 密钥规范无关。

**允许**：访问外网公开资源；操作本机当前工作区与宿主明确给出的路径；使用宿主当场粘贴、
范围明确的短期凭据，仅限非敏感公开操作。

**禁止**：扫描 / 探测 / 读取局域网内其它设备的数据或服务；用本机已存凭据（Git credential、
SSH key、Cookie、长期 token）访问 Git 远程、私有仓、内网、云控制台；以本机为跳板访问同网其它主机。

需要鉴权时，正确做法是**请宿主本人在本机终端操作**，而不是代劳。
完整允许/禁止表与冲突处理流程见 [SKILL.md §Runtime security policy](SKILL.md)。该策略约束 Agent 行为；技术层面的强制执行仍依赖宿主工具权限、沙箱与操作系统控制。

---

## 与其它 Skill 的关系

**零强制依赖**，可单独安装使用。

- 可选搭档：[overdamped-motion](https://github.com/wenken-code-killer/overdamped-motion) —— 完整动效物理参数、动效中的对齐验收与编排配方。完全可选，不形成调用环，不复制正文。
- 识别到强平台绑定栈（小程序、深度元框架等）时，本 Skill 会输出【Skill 路由】建议；若宿主支持多 Skill 并行且装了对应专业 Skill，可并行启用。

---

## 路线与宣发

- [ROADMAP.md](ROADMAP.md) —— 分阶段路线、边界与验收标准
- [PROMOTION.md](PROMOTION.md) —— 目录收录、发布文案、徽章与演示脚本

---

## 评测

评测正在重新设计。旧版评测协议与首轮结果（同一模型 42 次运行、+9.2%）测的是旧提交，
不是当前版本的 skill，已在 v1.4.0 移除，给新版 benchmark 让路。新版跑完并公开之前，
仓库不宣称任何性能数字。

重新设计的严格测评与任务包在配套仓库：[frontend-engineering-eval](https://github.com/wenken-code-killer/frontend-engineering-eval)（16 项任务、每模型 96 次有效运行、预注册锁定、盲评隔离，以及单槽位大众参与入口）。任务认领与进展见 [招募 Issue #1](https://github.com/wenken-code-killer/frontend-engineering-eval/issues/1)。

静态检查有用，但替代不了真实跑任务、浏览器检查、无障碍审查和视觉回归证据。

### 验证脚本

| 脚本 | 检查内容 |
|---|---|
| `node scripts/validate.mjs` | 零依赖静态检查：相对链接与锚点、失效的 `SKILL.md §标题` 文本引用、风格文件空节、UTF-8/BOM、SVG 结构、HTML 内联脚本语法、重复 id，以及仓库自己的设计规则（无渐变、无模糊阴影、共享轴变量、等宽数字）。有错误即非零退出。 |
| `node scripts/alignment-check.mjs <url-or-file> --size=1440,1024,768,390,320` | 浏览器驱动的对齐冒烟检查（A1–A4 启发式；每次运行都会打印 `NOT CHECKED` 与 `LIMITS` 行，能力边界表见 [`scripts/README.md`](scripts/README.md)）。需先装 Playwright：`npm i --no-save playwright && npx playwright install chromium`。按规则编号输出问题。 |

用法详见 [`scripts/README.md`](scripts/README.md)。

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

---

如果它替你省了一轮返工或一次像素拉扯，**点个 star 能让更多人找到它**。

If this skill saved you a review round or a pixel argument, **a star helps more people find it**.
