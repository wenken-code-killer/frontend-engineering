# Self-Improvement（能力自改进）

Agent 可发现能力缺口并创建学习任务，但**未验证内容禁止进入核心知识**。

## 流程

```
发现缺口 → 建立学习任务 → 按来源优先级检索
  → 验证（可复核） → 沉淀提案 → 宿主确认（若进稳定层）
```

## 学习来源（同 knowledge-evolution）

Level 1 官方文档 → 2 权威资料 → 3 优秀开源 → 4 项目实践 → 5 AI 推理（最低）

## 文件

| 文件 | 用途 |
|------|------|
| [gap-detection.md](gap-detection.md) | 如何识别缺口 |
| [learning-task.md](learning-task.md) | 学习任务模板 |
| [verification.md](verification.md) | 验证标准 |

## 与 controlled-evolution

缺口确认后若需**对外探索**：转入 [controlled-evolution/README.md](../controlled-evolution/README.md)。  
本目录负责「发现缺什么 / 建任务」；受控进化负责「如何学、如何评、如何记、Python 如何辅助」。

## 禁止

- 把检索到的博客直接写入 official  
- 用推理填补「假装已有」的 framework 文件  
- 在未识别项目时预加载大量新知识「备用」  
- 跳过宿主确认把外部 Skill 整包并入  
