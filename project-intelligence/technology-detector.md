# 技术栈检测（technology-detector）

基于仓库文件与依赖**举证**，禁止凭空断言。

## 语言

| 信号 | 结论 |
|------|------|
| `tsconfig.json` + `.ts/.tsx` 为主 | TypeScript |
| 仅 `.js/.jsx/.vue` 且无 TS 配置 | JavaScript |
| 混用 | 写明主路径与例外目录 |

## 框架 / 元框架（依赖 + 配置双重确认）

| 信号 | 结论 |
|------|------|
| `vue` ^2 + Options 为主 | Vue2 |
| `vue` ^3 / `<script setup>` | Vue3 |
| `nuxt` | Nuxt（注明 2/3） |
| `react` + `next` | React + Next.js |
| `react` 无 next | React（CRA/Vite/RSBuild 等另注） |
| `@angular/core` | Angular |
| `pages.json` + `manifest.json` + `@dcloudio/uni-app` 或 uni 目录 | uni-app |
| `electron` / `electron-builder` | Electron（可叠 Vue/React） |

## 构建工具

| 信号 | 结论 |
|------|------|
| `vite.config.*` | Vite |
| `webpack.config.*` / `react-scripts` | Webpack / CRA |
| `next.config.*` | Next 内置（Webpack/Turbopack） |
| `rsbuild` / `rspack` | Rspack 系 |
| HBuilderX uni 且无 vite | 注明 HBuilderX / 传统 uni 构建 |

## UI / 状态（抽样，不穷尽）

查 `package.json` dependencies：Pinia / Vuex / Redux / Zustand / MobX / Jotai；Ant Design / Element / Naive / MUI / Antd-mobile 等。  
**未出现则写「未检测到」，禁止假设已安装。**

## 输出

并入【项目识别】卡片的「语言 / 框架 / 构建」字段；置信度低时标注「待核实」。
