# Architecture shape detection (architecture-detector)

Detect the **structure and delivery shape**, guiding the loading of architecture / engineering knowledge; it does not replace business understanding.

## Project type clues (heuristic, must mark confidence)

| Clue | Possible type |
|------|----------|
| Product / cart / order / SKU | Mall |
| Lots of CRUD tables, permission routes, layout+menu | Admin dashboard |
| Workflows, multi-tenant, complex forms | Enterprise system |
| Articles / CMS / media stream | Content platform |
| Single strong tool flow, few marketing pages | Tool application |
| `pages.json` mini program / React Native / Capacitor | Mobile |
| Standard SPA/SSR Web | Web application |

When multiple clues coexist, list "primary type + secondary type"; do not leave only one arbitrary label.

## Architecture fingerprint

Record what actually exists:

```
apps/ + packages/     → monorepo
src/pages or app/router → SPA
app/ (Next App Router) or pages/ (Pages Router)
subpackages / micro-frontend (qiankun/wujie/Module Federation)
BFF / frontend-only calling REST/GraphQL
```

## Scale impression (coarse-grained)

| Impression | Reference (not exact) |
|------|----------------|
| Small | Few pages, single package, narrow dependency surface |
| Medium | Multiple business domains, has sub-packages or multi-directory modules |
| Large | Monorepo, multiple apps, heavy shared packages |

## Output

Write into [Project detection]: project type, directory shape, scale impression, special architecture (SSR/SSG/micro-frontend/mini program sub-packages, etc.).
