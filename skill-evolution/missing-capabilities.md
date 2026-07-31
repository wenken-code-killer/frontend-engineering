# Missing Capabilities（能力缺失台账）

登记本 Skill **自身**缺少的能力。状态：`open` | `fixed` | `deferred`。

---

## MC-001 · 专业 Skill 边界与路由不明确

**状态**：fixed（2026-07-31）

**问题**：  
Frontend Engineering Skill 初期设计存在专业 Skill 边界不明确问题。

**发现原因**：  
抽象过程中未建立 Skill 路由和职责隔离机制。

**影响**：  
可能导致：

- 重复知识  
- Skill 依赖  
- 维护成本增加  
- AI 选择错误  

**解决**：  
新增：

- Skill Boundary（见 dependency-boundary.md）  
- Skill Routing（见 dependency-boundary.md §3）  
- Skill Evolution Record（本目录）  

**未来**：  
若出现新专业 Skill（如 Next 重度、Electron），在 dependency-boundary 增加路由表示例，不把该平台百科并入本 Skill。

**是否形成长期规则**：是 — R-SKILL-BOUND-001 / R-SKILL-ROUTE-001 / R-SKILL-OWN-001 / R-SKILL-LOOP-001。

---

## MC-002 · 项目指纹子系统未独立成目录（观察）

**状态**：deferred

**问题**：  
缺少独立的 `project-intelligence/project-fingerprint/` 目录；当前识别能力分散在 detector 文件中。

**发现原因**：  
首版以最少文件完成识别链，未再拆指纹子系统。

**影响**：  
中等 — 现有 detector 已可工作；指纹字段扩展时可能显得分散。

**解决（若升级）**：  
可新增 `project-fingerprint/` 收敛「可机器比对的栈指纹」输出格式；非阻塞。

**未来**：  
宿主确认有多仓指纹对比需求时再拆。

**是否形成长期规则**：否（结构优化候选项）。

---

## MC-003 · 缺少受控的外部学习 / 元学习机制

**状态**：fixed（2026-07-31）

**问题**：  
无法在「不知情外部资源是否存在」时系统化发现与评估优秀能力；同时缺少防止自我越权改边界的受控流程。

**发现原因**：  
仅有 self-improvement 缺口任务，无 discovery→analysis→evaluation→integration 闭环与 Python 研究边界。

**影响**：  
盲目复制外部 Skill、或完全不探索导致能力停滞。

**解决**：  
新增 `controlled-evolution/`（meta-learning、python-research-agent、learning-record）。

**未来**：  
按 adoption-log 迭代评估模板；不放松边界墙。

**是否形成长期规则**：是 — R-CE-*  

---

## 登记模板（新缺口请追加）

```
## MC-00X · 标题

状态：open | fixed | deferred

问题：
发现原因：
影响：
解决：
未来：
是否形成长期规则：
```
