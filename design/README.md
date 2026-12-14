# Design（视觉设计领域知识）

本 Skill 唯一内置的领域知识层，框架无关，适用于 Web UI / 管理后台 / 落地页 / 海报单页的视觉决策。

## 内容

| 位置 | 内容 |
|------|------|
| `design-styles.md` §1 | 共性 token 底座 · 红线 R1–R5 · **渐变白名单** |
| `design-styles.md` §2 | 四风格蒸馏卡（Minimalism / Swiss / Editorial / Glassmorphism） |
| `design-styles.md` §3 | 反 AI 味清单 |
| `design-styles.md` §4 | 设计系统生成流程 + **封闭数值清单**（色值 / 间距 / 圆角只从这里取） |
| `design-styles.md` §5–§7 | 落地页转化骨架 · 海报构图决策树 · UI 打磨命令词汇表 |
| `design-styles.md` §8–§9 | 风格条目字段骨架 · 反模式速查 |
| `design-styles.md` §10 | 33 种风格全景索引（九条铁律 · 六族矩阵 · 易混淆组 · Agent prompt 公式） |
| `styles/*.md` | 六个族文件：选型判断标准 / 常见误用 / 交给 Agent 的现成 prompt |

## 加载纪律（强制）

1. **先读 `design-styles.md` §10 索引**，定位命中的 slug 与族文件。
2. **只打开命中的那一个** `styles/` 族文件；跨族对比最多 2 个，且须在【任务分析】说明。
3. 单次任务最多 2 个 design 文件（`design-styles.md` + 1 个族文件），禁止通读六个。
4. 只涉及 UI 打磨 / token / 反 AI 味时，读 §1–§9 即可，不进族文件。

## 冲突裁决

```
仓库既有视觉约定  >  本知识
§1 R1 无障碍红线  >  任何风格表现
§1 渐变白名单     >  §2 风格卡 / §5 构图节
§4 封闭数值清单   >  风格描述里的自行发挥
```

> 注意：§1 的 **R1–R5 是视觉红线等级**，与 `SKILL.md` 的 **P0–P3 风险等级**是两套独立体系。

## 来源

多仓库调研提纯（anthropics/skills、elayadesign/ai-design-skills、ui-ux-pro-max-skill、
impeccable、awesome-design-skills、poster-generator-skill + 开源 UI 库 / 后台产品趋势调研），
已交叉验证。§10 及 `styles/` 另来自 SPICYTATER「设计风格」公开目录的完整蒸馏
（2026-11-12，33/33 词条、132 章节）。
