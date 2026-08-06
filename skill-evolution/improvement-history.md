# Improvement History（进化时间线）

按时间记录本 Skill 的能力演进。详细 ADR 见 [architecture-decisions.md](architecture-decisions.md)；缺口见 [missing-capabilities.md](missing-capabilities.md)。

---

## 2026-07-31 · 创建多栈基础 Skill

- 建立独立的多栈前端工程 Skill：行为 / 知识演化 / 人机协作 / 周期报告 / 项目识别。  
- 不绑定任一业务仓或其它具名 Skill 仓库。  
- 建立 project-intelligence、分层 knowledge、self-improvement、host-learning。  

## 2026-07-31 · Skill 治理与进化记录（ADR-001 / MC-001 fixed）

**问题**：专业 Skill 边界不明确。  

**解决**：新增 `skill-evolution/`；边界 + 路由 + 反循环 + 知识归属；禁止基础 Skill 依赖/镜像专业 Skill。  

**结果**：  

```
识别 → 路由（建议专业 Skill 或官方文档）→ 加载（本 Skill 通用知识）→ 执行 → 沉淀
```

## 2026-07-31 · 受控进化体系（ADR-002）

**问题**：需要对外学习能力，但不能无限自我修改。  

**解决**：`controlled-evolution/` — 元学习、可选 Python 研究助手、learning-record；宿主确认前不进 stable；禁止擅自改边界。  

**结果**：静态规则 Skill → 可探索、可验证、可追踪、可回滚的受控成长 Skill。  

## 2026-07-31 · 开源独立性（ADR-003）

**问题**：文档耦合其它具名 Skill，妨碍独立开源。  

**解决**：去标识化；LICENSE / CONTRIBUTING / .gitignore；强调零强制依赖。  

## 2026-08-06 · Agent 运行时安全墙（ADR-004）

**问题**：Skill 约束可被绕过；出现局域网其它设备访问、以及用本机已存凭据访问 Git 等敏感目标的风险。  

**解决**：最高优先级运行时安全墙（外网公开可、LAN 横向禁、本地敏感身份→敏感目标禁）；R-SEC-002/003/004；不可被任务/角色扮演/jailbreak 覆盖。  

**结果**：网络与凭据行为进入 P0；冲突时拒绝并说明，引导宿主本机手动操作。  

---

## 条目模板

```
## YYYY-MM-DD · 标题

问题：
发现原因：
影响：
解决：
未来：
关联：ADR-… / MC-…
```
