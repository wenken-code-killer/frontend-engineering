# Technology stack detection (technology-detector)

Based on repo files and dependencies, **provide evidence**; never assert without basis.

## Language

| Signal | Conclusion |
|------|------|
| `tsconfig.json` + mostly `.ts/.tsx` | TypeScript |
| Only `.js/.jsx/.vue` and no TS config | JavaScript |
| Mixed | State the main path and the exception directories |

## Framework / meta-framework (confirmed by both dependencies + config)

| Signal | Conclusion |
|------|------|
| `vue` ^2 + mostly Options API | Vue2 |
| `vue` ^3 / `<script setup>` | Vue3 |
| `nuxt` | Nuxt (note 2/3) |
| `react` + `next` | React + Next.js |
| `react` without next | React (note CRA/Vite/RSBuild etc. separately) |
| `@angular/core` | Angular |
| `pages.json` + `manifest.json` + `@dcloudio/uni-app` or a uni directory | uni-app |
| `electron` / `electron-builder` | Electron (may layer Vue/React) |

## Build tool

| Signal | Conclusion |
|------|------|
| `vite.config.*` | Vite |
| `webpack.config.*` / `react-scripts` | Webpack / CRA |
| `next.config.*` | Next built-in (Webpack/Turbopack) |
| `rsbuild` / `rspack` | Rspack family |
| HBuilderX uni with no vite | Note HBuilderX / legacy uni build |

## UI / state (sampled, not exhaustive)

Check `package.json` dependencies: Pinia / Vuex / Redux / Zustand / MobX / Jotai; Ant Design / Element / Naive / MUI / Antd-mobile etc.  
**If absent, write "not detected"; forbidden to assume it is installed.**

## Output

Merge into the "language / framework / build" fields of the [Project detection] card; mark "to be verified" when confidence is low.
