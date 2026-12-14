# 任务路由（task-routing）

根据识别结果判定**任务类型、路由与拟读文件**。本 Skill 不内置框架知识，因此这里不选
「知识文件」，只选**纪律 + 设计知识 + 仓库事实 + 官方文档**的组合。

## 算法

1. 读取【项目识别】卡片（语言 / 框架 / 构建 / 类型 / 状态 / 任务模式）。
2. 判定任务类型 → 查下表得到「必读」与「按需读」。
3. 判定路由：通用任务 → 仅基础 Skill；强平台绑定 → 输出【Skill 路由】（仅当宿主支持多 Skill 并行时建议启用专业 Skill）。
4. 单次任务最多打开 **6–8** 个文件（behavior + 规则锚点 + design，不含仓库源码）。
5. 无匹配 → 只保留 behavior + 仓库事实；框架细节查官方文档，**不编造**、**不复制**外部 Skill。

## 任务类型路由表

| 任务类型 | 必读 | 按需读 | 路由 |
|----------|------|--------|------|
| 局部 Bug / 样式微调 | modification | pitfalls 邻近条目 | 仅基础 Skill |
| 新增页面 / 组件 / 功能 | thinking → implementation-strategy → modification | engineering-principles | 仅基础 Skill |
| UI / 视觉 / 设计系统 / 海报单页 | thinking | `design/design-styles.md` §1–§9 | 仅基础 Skill |
| 风格点名 / 选型 / 写设计 prompt | thinking | `design-styles.md` §10 → 命中的**单个** `design/styles/` 族文件 | 仅基础 Skill |
| 架构调整 / 技术迁移 | thinking → decision-making → implementation-strategy | 仓库既有约定；目标栈官方迁移文档 | 视栈定 |
| 性能优化 | thinking → implementation-strategy → validation | 先取可观察指标，再查目标栈官方性能文档 | 视栈定 |
| 安全评审 | thinking → code-review | P0 禁止项 + 硬约束 6 | 仅基础 Skill |
| 强平台绑定栈（小程序 / 深度元框架等） | modification | **仅通用工程纪律**；平台细则走官方文档 | 建议并行专业 Skill（宿主支持时） |
| 跨栈 / 技术选型咨询 | decision-making | engineering-principles | 视栈定 |

## 框架知识从哪来

| 需要什么 | 来源（按优先级） |
|----------|------------------|
| 当前使用的框架版本 | `package.json` 依赖 / 锁定文件（**事实**） |
| API、配置项、生命周期 | 对应版本的官方文档（**唯一权威**） |
| 项目已有约定 | 仓库内邻近实现（**优先于任何通用建议**） |
| 通用工程纪律 | 本 Skill 的 behavior / rules / pitfalls |

**禁止**：凭记忆写框架 API；把 A 框架经验套到 B 框架仓而不声明；用博客替代官方文档下结论。

## 冲突优先级

```
仓库事实
  > 目标栈官方文档（匹配当前依赖版本）
  > design/（视觉决策，且仓库既有视觉约定优先）
  > behavior / rules / pitfalls（纪律与经验）
```

## 禁止

- 假设本 Skill 存在某个 `knowledge/` 文件——它已被移除。
- 把未确认的框架细节写成事实。
- 为补齐框架知识而在本 Skill 内新建摘要文件。
- 形成 Skill 调用环（基础 → 专业 → 基础）。
- 因「风格选型」一次打开全部 `design/styles/` 族文件；跨族对比最多 2 个且须在【任务分析】说明。

## 输出

在【任务分析】中写：

```
【Skill 路由】：仅基础 Skill / 建议并行启用 …（宿主支持多 Skill 时）
任务类型：
拟读文件：
- behavior/…
- design/…（若涉及视觉）
- 官方文档：（框架 + 版本）
刻意排除：…
```
