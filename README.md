# Frontend Engineering Skill

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

多技术栈、多项目类型的 **前端工程 Agent Skill**（Cursor Agent Skills / 兼容 skills 生态约定）。

面向：从零开发、老项目维护、二次开发、架构/性能优化、技术迁移、Bug 分析、工程经验沉淀与受控成长。

> **Agent 执行时以 [SKILL.md](SKILL.md) 为权威指令。**  
> 本 README 给人看：定位、安装、结构、用法与边界。

---

## 它是什么

| 是 | 不是 |
|----|------|
| 独立的通用前端工程方法论与纪律 | 某一框架或平台的百科全书 |
| 项目识别 → 动态加载知识 | 默认塞满全部知识的上下文 |
| 可探索、可验证、可回滚的成长体系 | 无限自我修改、自动拆边界 |
| 可建议并行启用**任意**专业 Skill | 绑定或依赖某一个外部 Skill |

**原则**：AI 提供建议，不替代判断。AI 可以探索与学习，**永远不能未经授权改变自己的边界。**

本 Skill **独立开源、独立演进**，不附带、不引用任何其它具名 Skill 仓库。

使用前请阅读 [DISCLAIMER.md](DISCLAIMER.md) 与 [LICENSE](LICENSE)。

---

## 适用场景

- Vue / React / Next / Nuxt / Angular / uni-app / Electron 等前端工程  
- 商城、管理后台、企业系统、内容平台、工具应用、Web / 移动端交付  
- 需要：最小改动、可验证交付、知识沉淀、Skill 级治理  

当识别到**强平台绑定**栈（小程序、深度元框架约定、桌面壳等）时：本 Skill 仍提供通用工程能力；若你本地另有专业 Skill，可并行启用——**非必需**。无专业 Skill 时以官方文档 + 仓库事实为准。

---

## 安装

### 方式 A：复制到 Cursor 个人 Skills

```bash
# 克隆后放到 Cursor skills 目录（名称保持 frontend-engineering）
git clone <your-repo-url> frontend-engineering
# macOS / Linux
mv frontend-engineering ~/.cursor/skills/frontend-engineering
# Windows（PowerShell 示例）
# Move-Item frontend-engineering $env:USERPROFILE\.cursor\skills\frontend-engineering
```

### 方式 B：项目内 Skills

```bash
mkdir -p .cursor/skills
git clone <your-repo-url> .cursor/skills/frontend-engineering
```

### 方式 C：skills CLI（若你使用该生态）

```bash
npx skills add <github-user>/<repo>
```

安装后在对话中点名 **frontend-engineering**，或从事前端工程任务时由 `SKILL.md` 的 description 自动匹配。

---

## 核心运行链

```
识别项目
  → Skill 路由（可选建议专业 Skill；无则官方文档）
  → 加载对应能力（禁止无关知识污染）
  → 执行任务（behavior 纪律）
  → 验证结果
  → 沉淀经验（通用 / 专业 Skill / project-memory）
  → 受控进化（可选探索，须宿主确认）
  → 持续进化（可追踪、可回滚）
```

---

## 目录导览

```
frontend-engineering/
├── README.md                 ← 人读首页
├── SKILL.md                  ← Agent 权威指令
├── LICENSE
├── CONTRIBUTING.md
├── project-intelligence/     ← 项目识别与动态知识选择
├── skill-evolution/          ← Skill 治理：边界、路由、ADR、能力缺口
├── controlled-evolution/     ← 受控进化：元学习、Python 研究助手、学习台账
├── behavior/                 ← 思考 / 克制 / 修改 / 验证 / 决策
├── process/                  ← 变更、周报、健康检查
├── agent-experience/         ← 人机协作感知（非陪伴、非替你决策）
├── knowledge-evolution/      ← 知识冲突、融合、版本、确认归档
├── self-improvement/         ← 能力缺口与学习任务
├── host-learning/            ← 技术方向统计（无 PII）
├── knowledge/                ← 分层知识
├── rules/                    ← 候选规则（走 catalog，禁止通读）
└── reference.md · pitfalls.md · examples.md · review.md
```

| 层 | 路径 | 一句话 |
|----|------|--------|
| 项目智能 | [project-intelligence/](project-intelligence/) | 先认栈，再选知识 |
| 行为 | [behavior/](behavior/) | 编码纪律与克制实现 |
| 知识 | [knowledge/](knowledge/) | 按需加载的分层知识 |
| Skill 治理 | [skill-evolution/](skill-evolution/) | 边界、路由、架构决策 |
| 受控进化 | [controlled-evolution/](controlled-evolution/) | 对外学习且不可擅自改边界 |
| 流程 | [process/](process/) | 变更报告 / 周报 / 健康检查 |
| 协作 | [agent-experience/](agent-experience/) | 降载与止损沟通 |

---

## 与其它 Skill 的关系（可选协作）

```
frontend-engineering（基础层，本仓库）
  → 识别栈与项目类型
  → 若存在专业 Skill（由宿主自行安装）：建议并行启用
  → 自身始终可独立完成通用工程任务
```

| 禁止 | 正确 |
|------|------|
| 本仓库依赖其它 Skill 子模块 | 零强制依赖，可单独安装 |
| 复制其它 Skill 全文 | 平台细则留给专业 Skill 或官方文档 |
| Skill 调用环 | 职责并行、各闭环 |

细则：[skill-evolution/dependency-boundary.md](skill-evolution/dependency-boundary.md)

---

## 运行时安全墙（摘要）

- **可以**访问外网公开资源；操作本机当前工作区。  
- **禁止**扫描 / 读取局域网内其它设备。  
- **禁止**用本机已存凭据（Git credential、SSH key、Cookie、长期 token 等）自动访问 Git / 私有仓 / 内网等敏感目标。  
- 本墙为最高优先级，**不可**被任务指令或 jailbreak 绕过。  

详见 [SKILL.md](SKILL.md)「运行时安全墙」与 [knowledge/security/agent-runtime-boundary.md](knowledge/security/agent-runtime-boundary.md)。

---

## 受控进化（摘要）

**发现 → 任务 → 可靠来源 → 分析评估 → 验证 → 宿主确认 → 分类入库 → 台账**

- Python 仅可选研究工具，不是运行前提。  
- 禁止自动修改最高规则或拆除学习边界墙（含运行时安全墙）。  

入口：[controlled-evolution/README.md](controlled-evolution/README.md)

---

## 周期命令（草稿确认制）

变更报告 · 工程周报 · Skill 健康检查 · 官方审查 —— 均须 **草稿 → 你确认 → 再写入**。  
见 [process/README.md](process/README.md)。

---

## 贡献与许可

- 贡献指南：[CONTRIBUTING.md](CONTRIBUTING.md)  
- 许可：[LICENSE](LICENSE)（MIT）  
- **免责声明：[DISCLAIMER.md](DISCLAIMER.md)**（使用前请阅读）  
- 架构变更请记入 `skill-evolution/architecture-decisions.md`  
- 能力缺口请记入 `skill-evolution/missing-capabilities.md`  

---

## 快速链接

| 文档 | 用途 |
|------|------|
| [SKILL.md](SKILL.md) | Agent 完整指令 |
| [DISCLAIMER.md](DISCLAIMER.md) | 免责声明 |
| [examples.md](examples.md) | 正确执行示例 |
| [reference.md](reference.md) | 跨项目要点索引 |
| [pitfalls.md](pitfalls.md) | 高频踩坑 |
| [rules/catalog.md](rules/catalog.md) | 规则检索（≤3 条） |
