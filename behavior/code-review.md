# 完成前自检（code-review）

提交前 / 完成报告前使用。与 [review.md](../review.md) 一起看。

## 检查清单

- [ ] 改动映射回任务目标，无范围漂移  
- [ ] 风格跟随仓库  
- [ ] 无编造 API / 字段 / 目录  
- [ ] 错误与边界状态已处理（或用户明确只要快乐路径）  
- [ ] 订阅 / timer / listener 有清理  
- [ ] 无明显安全问题（密钥、注入、危险 HTML）  
- [ ] 验证结论诚实（未验不写「已验证」）  
- [ ] 是否值得沉淀已判断（禁止凑数）  

## 成长沉淀判断

| 问题 | 动作 |
|------|------|
| 可复用且未验证 | 提案 `project-memory/discoveries` |
| 同类问题复发 | knowledge-evolution |
| 重要架构取舍 | decision-log 草稿 |
| 官方能力变更 | official-review 草稿 |

## 禁止

- 把 review 写成空话套话。
- 把未确认内容直接写入 official / pitfalls。
