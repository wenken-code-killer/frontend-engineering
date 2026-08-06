# Architecture Decisions（Skill 架构决策记录）

任何对本 Skill **目录 / 职责 / 边界** 的调整必须在此追加一条。

---

## ADR-001 · 引入 Skill Governance / Evolution Record

**日期**：2026-07-31

**发现的问题**：  
基础 Skill 初版缺少 Skill 间边界、路由与进化记录，易滑向「复制专业内容」或「隐式依赖某一专业 Skill」。

**问题产生原因**：  
首版聚焦 behavior / knowledge / project-intelligence，未建立元层治理。

**影响范围**：  

- Agent 可能加载错误栈知识或伪造平台细则  
- 与任意专业 Skill 知识重复、维护分叉  
- 后续扩展专业 Skill 时无路由协议  

**解决方案**：  

- 新增 `skill-evolution/`（README、improvement-history、architecture-decisions、missing-capabilities、dependency-boundary）  
- 明确基础层 / 专业层 / 领域层 / project-memory 归属  
- 识别后强制 Skill 路由建议；禁止依赖环与重复知识正文  
- 更新 SKILL.md、knowledge-selector、rules catalog  

**是否形成长期规则**：是  

- 架构调整必记本文件  
- 能力缺失必记 missing-capabilities  
- 边界与路由见 dependency-boundary（R-SKILL-*）  

---

## ADR-002 · 引入 Controlled Evolution System（受控进化）

**日期**：2026-07-31

**发现的问题**：  
Skill 需具备主动发现与学习外部优秀能力的机制，但若无控制会滑向无限自我修改、自动换规则、无限制收割知识。

**问题产生原因**：  
self-improvement 只覆盖「缺口→任务」，缺少元学习分析、Python 研究边界、学习台账与「不可擅自改边界」的显式墙。

**影响范围**：  

- 可能整包复制外部 Skill 或专业 Skill  
- 可能自动改 SKILL 最高规则  
- 可能强依赖 Python 环境  

**解决方案**：  

- 新增 `controlled-evolution/`（meta-learning、python-research-agent、learning-record）  
- 强制流程：发现→任务→来源→分析→评估→验证→宿主确认→分类入库→台账  
- Python 可选；先检测；无则 fallback；输出只作分析  
- 学习边界墙 + 与 skill-evolution 边界保护对齐  

**是否形成长期规则**：是 — R-CE-LEARN-001 / R-CE-BOUND-001 / R-CE-PY-001  

---

## ADR-003 · 开源独立性：解除与任何具名专业 Skill 的文档耦合

**日期**：2026-07-31

**发现的问题**：  
文档与示例中出现对其它具名 Skill 的点名，易被误解为硬依赖或姊妹仓库。

**问题产生原因**：  
设计早期用具体专业 Skill 作路由示例，未在开源前完成去标识化。

**影响范围**：  

- 开源读者误以为必须安装其它 Skill  
- 边界文档可移植性差  

**解决方案**：  

- 全文改为「宿主自备专业 Skill（可选）」通用表述  
- 补充 LICENSE / CONTRIBUTING / .gitignore  
- README 强调独立安装与零强制依赖  

**是否形成长期规则**：是 — 开源文档禁止硬编码依赖其它具名 Skill 仓库  

---

## ADR-004 · Agent 运行时安全墙（局域网与凭据）

**日期**：2026-08-06

**发现的问题**：  
Agent 偶发绕过 Skill 约束，扫描局域网其它设备，或使用本机已存凭据自动访问 Git 等敏感目标。

**问题产生原因**：  
首版安全规则侧重业务前端（密钥不进包 / XSS），缺少对 **Agent 自身网络与凭据行为** 的最高优先级硬墙，且未标明「不可被任务指令覆盖」。

**影响范围**：  

- 局域网横向数据接触风险  
- 本机凭据被用于敏感远程（Git / 私有仓 / 内网入口）  
- jailbreak / 角色扮演可能削弱原有纪律  

**解决方案**：  

- `SKILL.md` 新增「运行时安全墙（最高优先级 · 不可绕过）」并写入 P0  
- 规则 R-SEC-002 / 003 / 004 + catalog 关键词  
- 知识：`knowledge/security/agent-runtime-boundary.md`  
- 受控进化学习边界明确：不得擅自拆除本墙  

**是否形成长期规则**：是 — R-SEC-002 / R-SEC-003 / R-SEC-004；拆除须宿主确认并新开 ADR  

---

## 追加模板

```
## ADR-00X · 标题

日期：

发现的问题：
问题产生原因：
影响范围：
解决方案：
是否形成长期规则：是 / 否（要点）
```
