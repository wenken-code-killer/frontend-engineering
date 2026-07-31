# Research Workflow（研究工作流）

```
明确研究问题
  ↓
环境检测（有/无 Python）
  ↓
设计最小脚本或改用 fallback
  ↓
执行 → 得到原始结果
  ↓
AI 解读（对照 meta-learning 评估维度）
  ↓
写入 learning-record / 融合草案
  ↓
宿主确认后才进知识体系
```

## 脚本纪律

- 一次任务一个明确问题  
- 优先标准库；新依赖须宿主确认  
- 结果写到会话或宿主指定路径，默认不改 Skill 树  
- 失败时记录原因并走 fallback，不强行重装环境  
