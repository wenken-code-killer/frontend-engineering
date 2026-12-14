# Project Intelligence（项目智能）

进入仓库后的识别与任务路由层。

```
project-detector
  → technology-detector
  → architecture-detector
  → task-routing
```

| 文件 | 职责 |
|------|------|
| [project-detector.md](project-detector.md) | 总入口与识别卡片 |
| [technology-detector.md](technology-detector.md) | 语言 / 框架 / 构建 |
| [architecture-detector.md](architecture-detector.md) | 类型 / 结构 / 规模 |
| [task-routing.md](task-routing.md) | 任务类型判定、路由与拟读文件 |

本层面向**多栈**通用识别，不把任一平台细则写进基础 Skill。  
命中强平台绑定栈时：按 SKILL.md「核心运行模式」输出【Skill 路由】建议（可选专业 Skill / 官方文档），零硬依赖。

框架知识不在本 Skill 内：一律「仓库依赖版本 + 对应官方文档」，见 [task-routing.md](task-routing.md) §框架知识从哪来。
