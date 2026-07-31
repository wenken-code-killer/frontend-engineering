# Skill Governance & Evolution Record（Skill 治理与进化记录）

记录本 Skill **自身**的设计问题、缺失能力、架构调整与边界决策。  
与 [knowledge-evolution/](../knowledge-evolution/) 分工：

| 层 | 管什么 |
|----|--------|
| **skill-evolution** | Skill 架构、职责边界、路由、能力缺口（元层） |
| **knowledge-evolution** | 工程知识条目的冲突/融合/归档（知识层） |
| **controlled-evolution** | 对外探索、元学习、Python 研究、学习台账（受控成长） |

## 最终生态目标

```
基础 Skill（本 Skill）→ 通用工程方法 / 识别 / 治理 / 行为
专业 Skill（宿主自备，可选）→ 框架·平台·生态细节
领域 / 项目沉淀 → project-memory 或未来领域 Skill
```

运行链：

```
识别 → 路由（建议启用哪些 Skill）→ 加载知识 → 执行 → 沉淀 → 进化记录
```

## 目录

```
skill-evolution/
├── README.md                 # 本说明 + 治理总则
├── improvement-history.md    # 进化时间线
├── architecture-decisions.md # 架构调整 ADR
├── missing-capabilities.md   # 能力缺失台账
└── dependency-boundary.md    # 边界 / 路由 / 反循环 / 知识归属
```

## 何时读取

| 场景 | 读取 |
|------|------|
| 识别到强平台绑定栈 | [dependency-boundary.md](dependency-boundary.md)（路由） |
| 发现本 Skill 缺能力 | [missing-capabilities.md](missing-capabilities.md) 登记 |
| 调整本 Skill 目录/职责 | [architecture-decisions.md](architecture-decisions.md) 必记 |
| 月度健康检查 | 本目录 + process/skill-health-check |
| 回顾为何有某模块 | [improvement-history.md](improvement-history.md) |

## 架构调整强制记录（任何改动本 Skill 结构时）

必须写入 `architecture-decisions.md`（可同时在 `improvement-history` 留索引）：

```
发现的问题：
问题产生原因：
影响范围：
解决方案：
是否形成长期规则：是 / 否（规则要点）
```

能力缺失另记 `missing-capabilities.md`：

```
问题：当前缺少什么能力
发现原因：为什么架构没覆盖
影响：会导致什么问题
解决：增加什么模块
未来：是否需要继续优化
状态：open / fixed / deferred
```

## 硬禁止（Skill 生态）

1. **禁止**通过复制专业 Skill 内容扩大本基础 Skill。  
2. **禁止**本基础 Skill **依赖**单一项目 / 专业 Skill（可建议并行启用，不可 `require` 其正文当自己的知识源）。  
3. **禁止**多个 Skill 重复维护同一领域知识正文。  
4. **禁止** Skill 循环调用：`A → B → A`。  
5. **禁止**伪造专业平台官方细节（本 Skill 无该摘要时查官方文档或建议启用专业 Skill）。  

细则见 [dependency-boundary.md](dependency-boundary.md)。
