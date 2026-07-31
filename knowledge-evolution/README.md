# Knowledge Evolution（知识演化）

让 Skill 从静态规则集合升级为可学习、验证、融合、归档的知识系统。  
与 agent-experience 分工：本层管**工程知识生命周期**；彼层管**协作感知**。

## 闭环

```
项目实践 → 发现问题 → 学习优化 → 知识沉淀
  → 版本融合 → 能力升级 → 持续进化
```

## 生命周期

```
发现问题 → 临时解决 → 经验沉淀（project-memory/discoveries）
  → 重复验证 → 版本升级 → 新旧融合 → 宿主确认 → 旧版归档
```

## 学习来源优先级

| Level | 来源 | 说明 |
|-------|------|------|
| 1 | 官方文档 | 最高 |
| 2 | 权威技术资料 | 规范解读、标准 |
| 3 | 优秀开源项目 | 可复核实现 |
| 4 | 项目实践经验 | 须标注范围与验证次数 |
| 5 | AI 推理 | **最低**；禁止未验证进稳定层 |

## 晋升路径

| 阶段 | 落点 |
|------|------|
| 临时发现 | `knowledge/project-memory/discoveries` |
| 候选规则 | `rules/`（确认后） |
| 多次验证 | `reference.md` / `pitfalls.md` / 对应 knowledge 子目录 |
| 官方规范摘要 | `knowledge/official/`（官方审查 + 宿主确认） |

**禁止**：未验证进稳定层；无限追加重复文档。

## 目录

```
knowledge-evolution/
├── README.md
├── conflict-detection.md
├── knowledge-merging.md
├── deprecated-management.md
├── version-management.md
└── human-confirmation.md
```

## 何时读取

| 场景 | 读取 |
|------|------|
| 同类问题再次出现 | conflict-detection → merging |
| 晋升或改稳定知识 | version-management + human-confirmation |
| 淘汰旧方案 | deprecated-management + human-confirmation |
