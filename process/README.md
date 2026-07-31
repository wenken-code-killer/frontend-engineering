# 工程流程体系（process）

记录 AI **做完之后发生了什么**。

| | behavior | process |
|--|----------|---------|
| 时机 | 做事之前 / 之中 | 做事之后 / 周期命令 |
| 作用 | 控制怎么做 | 记录做了什么、学到什么 |

**禁止**：把技术知识正文写进 process。

## 目录

```
process/
├── README.md
├── change-report.md
├── decision-log.md
├── weekly-report.md
├── monthly-report.md
├── skill-health-check.md
└── official-review.md
```

## 落盘

| 流程 | 落盘 |
|------|------|
| 变更要点 | 会话完成报告；重要时进周报素材 |
| 周报 | `knowledge/maintenance/weekly/` |
| 月报 / Skill 健康检查 | `knowledge/maintenance/monthly/` 与 `skill-health/` |
| 官方审查 | `knowledge/maintenance/official-review/` |
| 技术决策 | `knowledge/project-memory/decisions/` |
| 新发现 | `knowledge/project-memory/discoveries/` |

## 硬性规则（草稿确认制）

1. 周报 / 月报 / 健康检查 / 官方审查 / 日结：**先草稿 → 确认 → 再写入**。  
2. 周报 / 月报 **不得**直接改 official。  
3. 未验证经验不得进 pitfalls / reference / official。  
4. 仅当用户明确确认才改 official / 归档旧方案。  
