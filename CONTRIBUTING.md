# Contributing

感谢你改进 **Frontend Engineering Skill**。

## 原则

1. **独立**：不引入对其它具名 Skill 仓库的硬依赖或子模块，也不在本仓库镜像框架文档。
2. **克制**：优先改文档与规则清晰度，避免无证据扩大正文。
3. **确认制**：涉及 `design/` 视觉规则、运行时安全墙、P0–P3 风险等级的变更，在 PR 中明确说明影响。
4. **可追踪**：架构级改动请在 PR 中说明影响范围。

## 建议流程

1. Fork / 分支
2. 小步修改；说明「为什么」
3. 若新增规则：更新 `rules/catalog.md` 与对应 category（单次相关 ≤ 合理数量）
4. 若改动 `design/`：确认与 §1 底座、§4 封闭数值清单、§1 渐变白名单不冲突
5. 打开 PR：写清问题、方案、是否形成长期规则

## 不要做的事

- 整包粘贴外部 Skill 或平台官方文档进本仓库
- 在本仓库内新增框架 API / 生命周期摘要（框架知识统一走官方文档，见 SKILL.md 技术栈立场）
- 提交密钥、个人项目路径、客户数据、PII
- 把单次未验证经验直接写进 `reference.md` / `pitfalls.md`

贡献者与使用者亦受 [DISCLAIMER.md](DISCLAIMER.md) 与 [LICENSE](LICENSE) 约束。

## 本地使用

将本目录放到 `~/.cursor/skills/frontend-engineering/`（Windows 对应 `%USERPROFILE%\.cursor\skills\frontend-engineering\`）
或项目的 `.cursor/skills/frontend-engineering/` 后，在对话中启用即可。
