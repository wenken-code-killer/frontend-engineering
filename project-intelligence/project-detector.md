# Project detection (project-detector)

The **first step** after entering a repo. Goal: establish an actionable detection with minimal reading, then hand off to technology / architecture / task-routing.

**Forbidden**: fabricating directories, component names, or APIs based on "a common mall / some parent project" without detection.  
**Forbidden**: reading through design family files or rules categories just to detect.

## When to do it

| Timing | Depth |
|------|------|
| First change to this repo in this session | **Standard detection** |
| Already detected, only changing a local part | Reuse conclusions; read the relevant files additionally |
| One line of copy / a single style | **Minimal detection** (just confirm stack and paths) |
| Empty repo from scratch | Setup questionnaire: client, stack, package manager, TS or not |

## Standard detection order (tools may run in parallel)

1. Root config: `package.json` / `pnpm-workspace` / `lerna`, lock file, `tsconfig`, `jsconfig`  
2. Framework entry: `vite.config.*`, `next.config.*`, `nuxt.config.*`, `angular.json`, `vue.config.js`, `pages.json`+`manifest.json` (uni-app)  
3. Directory fingerprint: `src/`, `app/`, `pages/`, `packages/`, `apps/`  
4. Continue: [technology-detector.md](technology-detector.md) → [architecture-detector.md](architecture-detector.md) → [task-routing.md](task-routing.md)

## Output card (writing into the conversation is enough)

```
[Project detection]
Language:
Framework / meta-framework:
Build tool:
Project type: (mall / admin dashboard / enterprise system / content platform / tool / mobile / Web …)
Engineering state: (new project / maintenance / refactor / performance optimization / bug fix)
Directory shape:
State management / UI library: (based on repo facts; write "unconfirmed" if unknown)
Scale impression: (small / medium / large; based on pages·packages·dependency surface, not an exact measure)
Current mode: A–G
Files to read: (listed by task-routing)
```

## Engineering state inference (low confidence, must be marked)

| Signal | Possible state |
|------|----------|
| Empty repo / scaffold only | New project |
| Many business pages + stable dependencies | Maintenance / secondary development |
| User explicitly refactoring/migrating | Refactor / technology migration |
| User explicitly mentions performance/lag | Performance optimization |
| Error / buggy behavior | Bug fix |

When unsure, write "unconfirmed", fill in from task intent, do not guess hard.
