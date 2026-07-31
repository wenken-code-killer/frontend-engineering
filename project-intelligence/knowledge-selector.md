# 动态知识选择（knowledge-selector）

根据识别结果**只加载相关知识**。禁止默认读取全部 knowledge。

## 算法

1. 读取【项目识别】卡片（语言 / 框架 / 构建 / 类型 / 状态 / 任务模式）。  
2. **Skill 路由**：若命中专业栈，按 [skill-evolution/dependency-boundary.md](../skill-evolution/dependency-boundary.md) 输出【Skill 路由】；**不**把专业 Skill 正文读进本 Skill 当知识源。  
3. 映射下表 → 得到「必载文件列表」（仅本 Skill 内文件 + 仓库事实）。  
4. 单次任务最多打开 **6～8** 个知识文件（不含 behavior README）。  
5. 无匹配 → 只保留 behavior + 仓库事实；缺官方摘要时用官方文档检索，**不编造**、**不复制**专业 Skill。  
6. 任务切换栈域时，**卸载**无关上下文假设，重新选择与路由。

## 映射表示例

| 识别 | 优先加载 | 路由 |
|------|----------|------|
| Vue3 + TS + Vite + 管理后台 | `knowledge/official` 索引；`framework/vue3*`（若有）；engineering / architecture 相关 | 通常仅基础 Skill |
| React + Next + SSR | official/react·next；`framework/next*`；`performance/ssr*`（若有） | 若存在 Next 专业 Skill 则建议并行；否则官方文档 |
| 强平台绑定栈（小程序 / 深度元框架等） | **仅**本 Skill 通用工程层（behavior、engineering、performance 通用条） | 若宿主有专业 Skill 可建议并行；否则官方文档；禁止在本 Skill 伪造平台 lifecycle 等细则 |
| 性能优化任务 | `knowledge/performance/` + 当前框架 framework 性能节 | 按栈决定是否路由专业 Skill |
| 安全相关 | `knowledge/security/` | — |
| Bug 修复 | pitfalls 相关节 + 仓内邻近实现 | — |

## 加载优先级（冲突时）

```
仓库事实
  > knowledge/official（已确认摘要）
  > knowledge/framework
  > architecture / engineering / performance / security
  > pitfalls / reference
  > project-memory（标注适用范围）
  > rules（≤3 条；low 不当硬约束）
```

## 禁止

- 一次加载全部 official + framework「备用」。  
- 把 React 经验套到 Vue 仓而不声明。  
- 把未创建的知识文件当成已存在（缺则标注缺口，走 self-improvement / skill-evolution missing-capabilities）。  
- 为补齐平台知识而复制专业 Skill 内容进本 Skill。  
- 形成 Skill 调用环（基础 → 专业 → 基础）。  

## 输出

在【任务分析】中写：

```
【Skill 路由】：仅基础 Skill / 建议并行启用 …
拟加载：
- behavior/…
- knowledge/…
- pitfalls§… / R-…（若有）
未加载（刻意排除）：…
```
