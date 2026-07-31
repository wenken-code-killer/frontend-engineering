# 项目识别（project-detector）

进入仓库后的**第一步**。目标：用最少读取建立可行动识别，再交给 technology / architecture / knowledge-selector。

**禁止**：未识别就按「常见商城 / 某母项目」臆造目录、组件名、接口。  
**禁止**：为识别通读整个 knowledge 或 rules。

## 何时做

| 时机 | 深度 |
|------|------|
| 本会话第一次改该仓 | **标准识别** |
| 已识别，只改局部 | 复用结论；补读相关文件 |
| 一行文案 / 单样式 | **最小识别**（确认栈与路径即可） |
| 空仓从零 | 建项问卷：端、栈、包管理器、TS 与否 |

## 标准识别顺序（可并行工具）

1. 根配置：`package.json` / `pnpm-workspace` / `lerna`、锁文件、`tsconfig`、`jsconfig`  
2. 框架入口：`vite.config.*`、`next.config.*`、`nuxt.config.*`、`angular.json`、`vue.config.js`、`pages.json`+`manifest.json`（uni-app）  
3. 目录指纹：`src/`、`app/`、`pages/`、`packages/`、`apps/`  
4. 继续：[technology-detector.md](technology-detector.md) → [architecture-detector.md](architecture-detector.md) → [knowledge-selector.md](knowledge-selector.md)

## 输出卡片（写入对话即可）

```
【项目识别】
语言：
框架 / 元框架：
构建工具：
项目类型：（商城 / 管理后台 / 企业系统 / 内容平台 / 工具 / 移动端 / Web …）
工程状态：（新项目 / 维护 / 重构 / 性能优化 / Bug 修复）
目录形态：
状态管理 / UI 库：（以仓库事实为准，未知则写「未确认」）
规模印象：（小 / 中 / 大；基于 pages·packages·依赖面，非精确度量）
本次模式：A–G
拟加载知识：（由 knowledge-selector 列出）
```

## 工程状态推断（低置信度，须标注）

| 信号 | 可能状态 |
|------|----------|
| 空仓 / 仅脚手架 | 新项目 |
| 大量业务页 + 稳定依赖 | 维护 / 二次开发 |
| 用户明确重构/迁移 | 重构 / 技术迁移 |
| 用户明确性能/卡顿 | 性能优化 |
| 报错 / 错误行为 | Bug 修复 |

不确定时写「未确认」，用任务意图补全，不硬猜。
