# Safe Execution（安全边界）

## Python 可以

- 在宿主已授权的工作区内做辅助分析  
- 向会话输出分析结果、图表数据、报告草稿  

## Python 禁止

- 自动修改 Skill 核心规则（SKILL.md 身份、behavior 硬限制、learning-boundary）  
- 自动删除知识  
- 自动提升权限  
- 自动写入 stable / official 知识  
- 自动上传项目数据  
- 自动访问未授权网络资源  

## 输出定性

```
Python 输出 = 分析结果（evidence）
≠ 最终决策
≠ 已确认落盘
```

若脚本可能改文件：先说明路径与意图，**P1 确认**后再执行写操作。
