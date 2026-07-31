# Project Intelligence（项目智能）

进入仓库后的识别与动态知识选择层。

```
project-detector
  → technology-detector
  → architecture-detector
  → knowledge-selector
```

| 文件 | 职责 |
|------|------|
| [project-detector.md](project-detector.md) | 总入口与识别卡片 |
| [technology-detector.md](technology-detector.md) | 语言 / 框架 / 构建 |
| [architecture-detector.md](architecture-detector.md) | 类型 / 结构 / 规模 |
| [knowledge-selector.md](knowledge-selector.md) | 动态加载，防污染 |

本层面向**多栈**通用识别，不把任一平台细则写进基础 Skill。  
命中强平台绑定栈时：走 [skill-evolution/dependency-boundary.md](../skill-evolution/dependency-boundary.md) **路由建议**（可选专业 Skill / 官方文档），零硬依赖。
