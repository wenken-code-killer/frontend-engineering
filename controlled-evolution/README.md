# Controlled Evolution System（受控进化体系）

让本 Skill 在**不预设了解**外部 Skill / 知识库 / 方法存在时，仍能**主动发现 → 分析 → 学习 → 融合**优秀能力。

## 这不是什么

| 不是 | 而是 |
|------|------|
| AI 无限自我修改 | 可发现、可分析、可验证、可追踪、可回滚 |
| 自动替换自身最高规则 | 提案 → 宿主确认 → 才改稳定层 |
| 无限制收集知识 | 学习边界墙 + 归属分类 + 状态机 |
| 强制宿主安装 Python | Python 仅可选研究工具 |

**核心原则**：AI 可以探索、学习、成长、提出升级；**永远不能未经授权改变自己的边界。**

## 与相邻层分工

| 层 | 职责 |
|----|------|
| [self-improvement/](../self-improvement/) | 发现**本 Skill 能力缺口**并建学习任务（入口） |
| [knowledge-evolution/](../knowledge-evolution/) | 工程知识条目的冲突/融合/归档 |
| [skill-evolution/](../skill-evolution/) | Skill 边界、路由、架构 ADR |
| **controlled-evolution/** | 对外探索、元学习、Python 研究助手、学习台账 |

## 目录

```
controlled-evolution/
├── README.md
├── meta-learning/           # 元学习：如何学，而非盲复制
├── python-research-agent/   # 可选 Python 研究工具
└── learning-record/         # 发现 / 采纳 / 拒绝台账
```

## 强制学习流程

```
发现能力缺口
  ↓
生成学习任务（self-improvement/learning-task）
  ↓
寻找可靠来源（discovery-engine；来源优先级见 knowledge-evolution）
  ↓
Python 辅助整理分析（可选；有环境且合规）
  ↓
AI 理解与评估（skill-analysis + capability-evaluation）
  ↓
生成候选能力（knowledge-integration 草案）
  ↓
验证
  ↓
宿主确认
  ↓
进入知识体系（按归属分类；状态从 candidate 起）
  ↓
记入 learning-record
```

## 何时进入本层

- 宿主要求「探索外部方法 / 分析某 Skill / 研究某仓库方法论」  
- self-improvement 判定缺口且需外部来源  
- 月度健康检查发现能力空白  

日常局部改码**不必**进入本层。

## 自我进化限制（强制）

| AI 可以 | AI 禁止 |
|---------|---------|
| 发现不足、提出学习方向 | 自动修改最高规则 / SKILL 身份边界 |
| 创建学习任务、分析外部能力 | 自动解除限制、扩大权限 |
| 建议架构升级 | 自动改变自身定位 |
| 经确认后写入候选/稳定知识 | 自动删除边界墙 / learning-boundary |
| 使用 Python 产出**分析结果** | Python 自动改 Skill 核心、写 stable、删知识、上传数据 |

## 入口文件

1. 本 README（是否进入、总流程）  
2. [meta-learning/learning-boundary.md](meta-learning/learning-boundary.md)  
3. 按阶段打开 discovery / analysis / evaluation / integration  
4. 需要计算辅助 → [python-research-agent/README.md](python-research-agent/README.md)  
5. 落盘 → [learning-record/](learning-record/)  
