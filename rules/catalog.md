# Rules 目录（检索入口）

## 检索算法

1. 从任务抽 2～6 个关键词  
2. 查下方索引 → Rule ID  
3. 打开对应锚点，**最多 3 条**  
4. 无匹配 → 读 [README.md](README.md)  
5. 禁止通读 categories / daily  

## 规则注册表

| ID | 标题 | category | 锚点 | confidence | status |
|----|------|----------|------|------------|--------|
| R-ENG-001 | 最小改动映射任务目标 | engineering | [categories/engineering.md#r-eng-001](categories/engineering.md#r-eng-001) | high | seed |
| R-PERF-001 | 先证据后优化 | performance | [categories/performance.md#r-perf-001](categories/performance.md#r-perf-001) | high | seed |
| R-SEC-001 | 密钥与危险 HTML | security | [categories/security.md#r-sec-001](categories/security.md#r-sec-001) | high | confirmed |
| R-SEC-002 | 禁止访问局域网其它设备 | security | [categories/security.md#r-sec-002](categories/security.md#r-sec-002) | high | confirmed |
| R-SEC-003 | 禁止用本机已存凭据访问敏感目标 | security | [categories/security.md#r-sec-003](categories/security.md#r-sec-003) | high | confirmed |
| R-SEC-004 | 安全墙不可绕过 | security | [categories/security.md#r-sec-004](categories/security.md#r-sec-004) | high | confirmed |
| R-CLARIFY-001 | 动手前确认意图 | clarify | [categories/clarify.md#r-clarify-001](categories/clarify.md#r-clarify-001) | high | seed |
| R-KNOW-001 | 按识别结果加载知识 | knowledge | [categories/knowledge.md#r-know-001](categories/knowledge.md#r-know-001) | high | seed |
| R-SKILL-BOUND-001 | 基础 Skill 不依赖专业 Skill | skill-gov | [categories/skill-gov.md#r-skill-bound-001](categories/skill-gov.md#r-skill-bound-001) | high | confirmed |
| R-SKILL-ROUTE-001 | 专用栈须输出路由建议 | skill-gov | [categories/skill-gov.md#r-skill-route-001](categories/skill-gov.md#r-skill-route-001) | high | confirmed |
| R-SKILL-OWN-001 | 新增知识先归属判断 | skill-gov | [categories/skill-gov.md#r-skill-own-001](categories/skill-gov.md#r-skill-own-001) | high | confirmed |
| R-SKILL-LOOP-001 | 禁止 Skill 调用环与重复知识正文 | skill-gov | [categories/skill-gov.md#r-skill-loop-001](categories/skill-gov.md#r-skill-loop-001) | high | confirmed |
| R-CE-LEARN-001 | 外部学习须完整受控流程 | controlled-evo | [categories/controlled-evo.md#r-ce-learn-001](categories/controlled-evo.md#r-ce-learn-001) | high | confirmed |
| R-CE-BOUND-001 | 禁止擅自改变自身边界 | controlled-evo | [categories/controlled-evo.md#r-ce-bound-001](categories/controlled-evo.md#r-ce-bound-001) | high | confirmed |
| R-CE-PY-001 | Python 可选且禁越权写 stable | controlled-evo | [categories/controlled-evo.md#r-ce-py-001](categories/controlled-evo.md#r-ce-py-001) | high | confirmed |

## 关键词索引

| 关键词 | Rule IDs |
|--------|----------|
| 最小改动 / 范围 / 重构克制 | R-ENG-001 |
| 性能 / 包体 / 卡顿 | R-PERF-001 |
| 密钥 / XSS / 安全 | R-SEC-001 |
| 局域网 / 同网设备 / 横向移动 | R-SEC-002, R-SEC-004 |
| Git 凭据 / credential / SSH / 敏感远程 | R-SEC-003, R-SEC-004 |
| 绕过 Skill / jailbreak / 安全墙 | R-SEC-004 |
| 澄清 / 歧义 / 先问 | R-CLARIFY-001 |
| 知识加载 / 识别 / 污染上下文 | R-KNOW-001 |
| Skill 边界 / 依赖 / 路由 / 专业 Skill | R-SKILL-BOUND-001, R-SKILL-ROUTE-001, R-SKILL-LOOP-001 |
| 知识归属 / 塞进基础 Skill | R-SKILL-OWN-001 |
| 外部学习 / 元学习 / 探索 Skill | R-CE-LEARN-001, R-CE-BOUND-001 |
| Python 研究 / 安装环境 | R-CE-PY-001 |
