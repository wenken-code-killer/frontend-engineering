# 架构形态检测（architecture-detector）

识别**结构与交付形态**，指导加载 architecture / engineering 知识，不代替业务理解。

## 项目类型线索（启发式，须标注置信度）

| 线索 | 可能类型 |
|------|----------|
| 商品 / 购物车 / 订单 / SKU | 商城 |
| 大量 CRUD 表格、权限路由、layout+menu | 管理后台 |
| 工作流、多租户、复杂表单 | 企业系统 |
| 文章 / CMS / 媒体流 | 内容平台 |
| 单一强工具流、少营销页 | 工具应用 |
| `pages.json` 小程序 / React Native / Capacitor | 移动端 |
| 标准 SPA/SSR Web | Web 应用 |

多线索并存时列「主类型 + 次类型」，勿只留一个武断标签。

## 架构指纹

记录实际存在的：

```
apps/ + packages/     → monorepo
src/pages 或 app/router → SPA
app/（Next App Router）或 pages/（Pages Router）
subpackages / 微前端 (qiankun/wujie/Module Federation)
BFF / 仅前端调 REST/GraphQL
```

## 规模印象（粗粒度）

| 印象 | 参考（非精确） |
|------|----------------|
| 小 | 页面少、单包、依赖面窄 |
| 中 | 多业务域、有分包或多目录模块 |
| 大 | monorepo、多应用、重共享包 |

## 输出

写入【项目识别】：项目类型、目录形态、规模印象、特殊架构（SSR/SSG/微前端/小程序分包等）。
