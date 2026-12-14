# Frontend Engineering Skill

**给 AI 编码 Agent 的前端工程方法论。** 不内置框架知识，只提供框架无关的三件事：
怎么想、怎么改、怎么验；怎么认仓库；怎么做视觉设计。

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Cursor Skill](https://img.shields.io/badge/Cursor-Agent%20Skill-000000)](SKILL.md)
[![Framework Agnostic](https://img.shields.io/badge/frameworks-agnostic-informational)](SKILL.md)

> ★ 这份 README 给**人**看。Agent 执行时读 [SKILL.md](SKILL.md)，它是唯一权威指令。

---

## 30 秒速览

| 问题 | 答案 |
|------|------|
| 它是什么？ | 一份 Cursor Agent Skill：约束 AI 在前端项目中**怎么思考、怎么改、怎么验证** |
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

### Cursor（个人级，推荐）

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
├── project-intelligence/      项目识别与任务路由（4 篇）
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
