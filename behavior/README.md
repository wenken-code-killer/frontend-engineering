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

知识在：`knowledge/` · `reference.md` · `pitfalls.md` · `rules/`。  
过程在：`process/` · `knowledge/maintenance/`。  
协作在：`agent-experience/`。  
演化在：`knowledge-evolution/`。  
识别在：`project-intelligence/`。

## 与其他层的关系

```
project-intelligence  → 识别环境并选择知识
behavior              → 控制「怎么做」
knowledge             → 提供「知道什么」
knowledge-evolution   → 知识如何进化
self-improvement      → 能力缺口如何补齐
host-learning         → 技术方向如何调优先级
process               → 记录「做完发生了什么」
agent-experience      → 感知协作状态并优化沟通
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

若值得：`knowledge/project-memory/discoveries`（未验证）或提案 rules / decision-log；验证后经 knowledge-evolution 晋升。  
官方层仅经审查确认。

**禁止**：为凑数记录无价值内容。
