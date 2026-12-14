# 行为体系（behavior）

约束 AI **如何思考与执行**，不存放技术知识。

## 边界

| 属于 behavior | 不属于 behavior（禁止写入） |
|---------------|---------------------------|
| 思考方式 | 技术知识 / API 文档 |
| 修改纪律 | 项目经验 / 踩坑细节 |
| 验证要求 | 具体业务规则 |
| 工程原则 | 框架官方能力摘要 |
| 技术决策方式 | 代码模板与模式库 |
| 最小实现 / 克制开发 | 具体实现代码或业务方案正文 |

知识在：`design/`（视觉设计） · `reference.md` · `pitfalls.md` · `rules/`。  
识别在：`project-intelligence/`。

框架 API / 配置 / 生命周期**不在本 Skill 内**：以仓库依赖版本 + 对应官方文档为准。

## 与其他层的关系

```
project-intelligence  → 识别环境、判定任务类型与路由
behavior              → 控制「怎么做」
design                → 提供视觉设计知识
rules                 → 候选经验（≤3 条，走 catalog）
```

## 加载规则（强制）

**执行任务前**必须读取本文件。

再按任务阶段按需加载（禁止通读全部 behavior）：

| 阶段 | 读取 |
|------|------|
| 需求分析 / 任务不清 | [thinking.md](thinking.md) |
| **新增功能 / 页面 / 组件 / 架构 / 重构 / 性能 / 迁移** | **[implementation-strategy.md](implementation-strategy.md)** |
| 准备改代码 | [modification.md](modification.md) |
| 功能完成 / 收尾验证 | [validation.md](validation.md) |
| 架构或方案选择 | [decision-making.md](decision-making.md) |
| 提交前 / 完成报告前 | [code-review.md](code-review.md) |
| 需要原则校准 | [engineering-principles.md](engineering-principles.md) |

**implementation-strategy** 决策链：先确认问题真实 → 寻仓内已有 → 用成熟/官方能力 → 最小可行 → 新增须证明价值 → 简单但不降质量 → 理解上下文再改。

琐碎任务可只读本 README + modification 要点；仍禁止无故新增文件或抽象层。

## 长期成长（强制判断，禁止凑数）

完成后判断：

- 是否**可复用**（跨页/跨仓仍成立）
- 是否**值得沉淀**（有复现或明确价值）
- 是否影响**未来开发**（公共约定、模式、决策边界）

若值得：在回复中给出可复用要点；是否写入 `pitfalls.md` / `rules/` 由宿主确认。  
单仓特例不得升格为通用经验。

**禁止**：为凑数记录无价值内容。
