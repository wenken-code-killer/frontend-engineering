# E · Platform design systems (4 styles)

> **Load on demand**: read only after the `design-styles.md` §10 index confirms a match with this family; never load all 6 family files at once.
> **Source**: complete distillation of the public SPICYTATER "design styles" catalog (33/33 entries, 132 sections, 2026-11-12).
> **Arbitration**: this file provides the criteria for "whether a style holds up" and how to write the brief; concrete value tokens still follow `design-styles.md` §1 foundation and §4 closed list. On conflict, accessibility wins and repository facts win.

**When to choose it**: when building cross-page, cross-device product interfaces that need predictable controls and consistent semantics

**Typical risks**: copying only border radius / shadow / transparency while losing navigation, hierarchy, feedback and accessibility

---

## material-design · Material Design

> Family E | about 8 minutes | original entry <https://spicytater.cn/terms/material-design>

**One-line definition**: uses physical surfaces, layered shadows, grid spacing and explicit action feedback to organize the digital interface into a set of material spaces that can be understood and operated.

**Applicable context**: when a task workspace, inbox, itinerary or health service must let users know which layer content sits on and where the next step is, Material Design builds continuous operating relationships with surfaces, motion and a floating action entry.

**Visual tags**: `MATERIAL / TODAY` · `72%` · `ADD TASK +`

### ③ Typical use cases

- Inbox batch processing: keeps the message list, priority and archive entry on the same content surface.
- City itinerary planning: uses route surfaces, ticket layers and the save action to express a continuous travel flow.
- Health plan log: leads naturally from data relationships to metrics, timeline, booking action and the next step.

### ④ For the Agent · How to hand a Material Design brief to the Agent?

> Please build a Material Design interface with a real page context: first define a complete subject such as a task workspace, an inbox, an itinerary or a health log, then establish front-back relationships with an app bar, content sheets, limited elevation, stable grid spacing and one explicit FAB or bottom action entry. Shadows must explain surface hierarchy, colors must explain status or action, and motion must explain entry, switching or feedback; do not just add shadows to ordinary cards. On desktop keep the spatial relationship between surface and action; at 390px and 320px collapse naturally to a single column, the core title, data, statuses and primary CTA must be readable, the FAB must not cover content, and the page must have no horizontal scroll or clipping.

---

## fluent-design · Fluent Design

> Family E | about 8 minutes | original entry <https://spicytater.cn/terms/fluent-design>

**One-line definition**: uses natural navigation, calm layering, lightweight materials and adaptive layout so the interface stays familiar, focused and continuable across devices.

**Applicable context**: when a desktop tool, collaboration workspace or system settings must keep a clear hierarchy between large and small screens, Fluent Design brings attention to the next step with navigation, spacing, material and control behavior.

**Visual tags**: `TODAY'S TASKS` · `72%` · `OPEN TASKS`

### ③ Typical use cases

Fluent Design can enter different tasks such as a library, system settings and a team workspace. The three samples below share natural navigation, calm hierarchy and lightweight materials, but organize the page around finding content, adjusting preferences and advancing collaboration respectively.

- Library and recent files: lets navigation, list, current selection and details answer 'where am I, what did I select, what do I do next'.
- System settings and preferences: uses grouping, spacing and current values to reduce search cost, without letting material hide the chosen result.
- Team workspace and progress: keeps tasks, owners, progress and commands in a continuable relationship on desktop and narrow screens.

### ④ For the Agent · How to hand a Fluent Design brief to the Agent?

> Please build a complete page with real Chinese copy in the Fluent Design style: first determine the real task, for example a library, system settings or a team workspace, then organize content with natural navigation, a clear title hierarchy, a four-pixel rhythm, lightweight Mica/Acrylic surfaces, a limited accent color and explicit command entries. Material is responsible only for establishing relationships; do not turn the page into glassmorphism or a card wall; do not wrap it in a browser window shell, and do not put all content on one kind of floating background. At 720px, 390px and 320px check that navigation, the current title, main commands, the list/detail or settings result are fully readable; narrow screens need reflowed relationships, not a shrunken desktop page.

---

## notion-style · Notion Style

> Family E | about 8 minutes | original entry <https://spicytater.cn/terms/notion-style>

**One-line definition**: uses pages, blocks, hierarchy and switchable data views to organize complex content, so the workspace feels like a thinking canvas that can keep being edited.

**Applicable context**: when a team needs documents, tasks, knowledge and content plans in one continuously editable workspace, Notion Style turns structure itself into navigation.

**Visual tags**: `WORKSPACE / PRODUCT GUIDE` · `PUT COMPLEX CONTENT ON ONE PAGE` · `PAGES · BLOCKS · VIEWS`

### ③ Typical use cases

Notion Style samples must cover different real work tasks: a knowledge base needs a page tree and reading path, a roadmap needs a board and timeline, a content calendar needs dates and entry details. The three pages below use different structures, sharing only block-level hierarchy and a continuable workspace language.

- Product knowledge base: lets the page tree, document blocks and related entries support continuous reading and maintenance.
- Project roadmap: lets the same set of projects switch between board and timeline, serving planning and execution.
- Content calendar: lets dates, properties and body blocks form a continuous workflow from topic selection to publishing.

### ④ For the Agent · How to hand a Notion Style brief to the Agent?

> Please build a complete page with real Chinese copy in the Notion style: first determine a real workspace task, for example a knowledge base, a project roadmap or a content calendar, then build continuable relationships with a page tree, titles, block-level content, properties and an appropriate data view. The title, body text, statuses and main entry must be fully readable at 720px, 390px and 320px; do not wrap it in a browser window shell, do not wrap all content in a uniform decorative background, and do not just do a pale gray background with a few empty cards.

---

## apple-hig · Apple HIG

> Family E | about 8 minutes | original entry <https://spicytater.cn/terms/apple-hig>

**One-line definition**: uses clear hierarchy, restrained whitespace, system navigation, predictable controls and accessibility semantics so the interface feels familiar, reliable and easy to understand before the user acts.

**Applicable context**: when a mobile, tablet or desktop product must let users quickly complete tasks such as scheduling, settings, media, payment or health, Apple HIG reduces cognitive load with systematized navigation, control feedback and content priority.

**Visual tags**: `FOCUS / TODAY` · `45 MIN` · `START FOCUS`

### ③ Typical use cases

- Focus mode settings: lets switches, end time and allowed notifications express predictable states within the same system hierarchy.
- Boarding pass itinerary view: arranges gate, timeline and ticket entry by glanceable priority.
- Accessible bill summary: lets numbers, categories, payment entry and VoiceOver text together express complete information.

### ④ For the Agent · How to hand an Apple HIG brief to the Agent?

> Please build a real mobile, tablet or desktop task page and establish predictable system relationships the Apple HIG way: first state where the user is, what to complete and the next entry, then organize content with a stable sidebar/toolbar/tab bar, clear grouping hierarchy, familiar control sizes and adjacent status text. Color, border radius and lightweight motion may only reinforce hierarchy and feedback, not replace semantics. Also provide accessible names, focus/reading order, contrast and text results VoiceOver can understand; at 720px, 390px and 320px navigation collapses naturally, titles, core data, main controls and result feedback must be readable, and the page must have no horizontal scroll or clipping.

---
