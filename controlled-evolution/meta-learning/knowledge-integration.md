# Knowledge Integration（知识融合草案）

将**已评估通过**的外部要点，整理为可确认的候选补丁——不是直接改 stable。

## 分类落点（强制）

| 类型 | 进入 |
|------|------|
| 官方规范摘要 | `knowledge/official/`（须官方审查确认） |
| 框架能力 | `knowledge/framework/` |
| 工程经验 / 方法论 | `knowledge/engineering/` 或 patterns 类位置 |
| 项目经验 | `knowledge/project-memory/` |
| Skill 架构级变更 | `skill-evolution/architecture-decisions.md` + 宿主确认 |
| 仅学习过程 | `controlled-evolution/learning-record/` |

**禁止**：所有内容直接进入核心知识库；禁止把专业平台细则并入本基础 Skill（应路由专业 Skill）。

## 融合原则

- **抽象思想，不复制正文**  
- 与现有条目冲突 → 走 knowledge-evolution（conflict → merge）  
- 标注来源 URL、版本、适用范围、置信度  
- 初始状态：`candidate` 或 `experimental`  

## 草案模板

```
【融合草案】
来源：
吸收要点：
不吸收要点：
拟写入路径：
状态：candidate
回滚方式：删除该文件 / 恢复 ADR 前版本说明
待宿主确认话术：确认写入 … / 确认拒绝
```
