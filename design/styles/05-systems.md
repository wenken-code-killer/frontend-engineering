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

### ① Core problem · Material Design gives every next step a surface of its own

Material Design imagines the digital interface as a set of physical surfaces with thickness and front-back relationships: the app bar establishes coordinates, the content sheet carries tasks, progress surfaces explain status, and the floating action entry hints at the next step within the current context.

- Shadow is not ornament; it explains which surface is above and which still belongs to the background or a lower layer.
- Grid and spacing establish reading rhythm first, then color expresses emphasis; do not wrap all information in identical rounded cards.
- The FAB carries only one clear primary action and must not cover tasks, metrics or key descriptions.
- Motion should make surfaces rising, content positioning or action feedback easier to understand; with reduced motion the complete states and results must remain.

### ② Design principles

Material Design is easily reduced to "white cards plus shadows". The real point is treating the interface as a set of materials with spatial relationships: surfaces carry content, spacing establishes rhythm, actions emerge from the current layer, and motion helps users understand how states change.

- Every elevation layer must answer why it is above; if removing the shadow loses no relationship, stop adding shadows.
- The primary surface can carry a continuous information flow; list rows, metrics and groups do not all need to become separate cards.
- The FAB is a floating entry for a single primary action; it does not mean turning all buttons into circles, and it must not cover content the user is reading.
- Motion must explain surface entry, content switching or operation results; bounce and scale that do not change understanding are still not Material Design.

The boundary with an ordinary card-based page: Material Design cares about hierarchy, rhythm and action causality, not the number of cards; the difference from Flat Design is also not the amount of shadow, but whether spatial relationships help the user judge the next step.

### ③ Typical use cases

- Inbox batch processing: keeps the message list, priority and archive entry on the same content surface.
- City itinerary planning: uses route surfaces, ticket layers and the save action to express a continuous travel flow.
- Health plan log: leads naturally from data relationships to metrics, timeline, booking action and the next step.

**Demo samples**

- **Inbox batch processing**: keeps the message list, priority and archive entry on the same content surface.
- **City itinerary planning**: uses route surfaces, ticket layers and the save action to express a continuous travel flow.
- **Health plan log**: leads naturally from data relationships to metrics, timeline, booking action and the next step.

### ④ For the Agent · How to hand a Material Design brief to the Agent?

> Please build a Material Design interface with a real page context: first define a complete subject such as a task workspace, an inbox, an itinerary or a health log, then establish front-back relationships with an app bar, content sheets, limited elevation, stable grid spacing and one explicit FAB or bottom action entry. Shadows must explain surface hierarchy, colors must explain status or action, and motion must explain entry, switching or feedback; do not just add shadows to ordinary cards. On desktop keep the spatial relationship between surface and action; at 390px and 320px collapse naturally to a single column, the core title, data, statuses and primary CTA must be readable, the FAB must not cover content, and the page must have no horizontal scroll or clipping.

---

## fluent-design · Fluent Design

> Family E | about 8 minutes | original entry <https://spicytater.cn/terms/fluent-design>

**One-line definition**: uses natural navigation, calm layering, lightweight materials and adaptive layout so the interface stays familiar, focused and continuable across devices.

**Applicable context**: when a desktop tool, collaboration workspace or system settings must keep a clear hierarchy between large and small screens, Fluent Design brings attention to the next step with navigation, spacing, material and control behavior.

**Visual tags**: `TODAY'S TASKS` · `72%` · `OPEN TASKS`

### ① Core problem · Let tasks flow naturally into the next step

Fluent Design makes the interface a familiar, calm system experience that can keep working: navigation tells the user where they are, titles and spacing establish hierarchy, lightweight materials relate different surfaces, and commands and results always stay close to the current task. It can have personality, but ornament should not block the next step.

- Establish natural navigation and content hierarchy first, then decide whether Mica, Acrylic or another material is needed; material carries only surface relationships, not the information structure.
- Use a four-pixel rhythm, proximity, clear titles and a limited accent color to keep the page scannable, avoiding turning every area into a floating card.
- Let desktop and narrow screens share one set of semantics, while allowing navigation, commands, lists and details to reflow with space; at 390px and 320px the current context and primary action must remain.

### ② Design principles

Fluent Design is easily misunderstood as 'Windows-style rounded cards', or simplified into making all backgrounds translucent. What it really solves is cross-device familiarity, focus and continuity: the user can understand the relationships among navigation, current task, available commands and results.

- Unlike glassmorphism, Acrylic or Mica are only specific surface materials; without navigation, hierarchy and readability, transparency alone cannot constitute Fluent.
- It and Material Design both value hierarchy and components, but Fluent emphasizes platform familiarity, natural adaptation, command entries and a continuous cross-device experience; it must not merely copy shadows and overlays.
- Unlike an ordinary admin template, navigation, spacing and the command bar must serve the current task; do not turn every block of information into a card of the same size.

### ③ Typical use cases

Fluent Design can enter different tasks such as a library, system settings and a team workspace. The three samples below share natural navigation, calm hierarchy and lightweight materials, but organize the page around finding content, adjusting preferences and advancing collaboration respectively.

- Library and recent files: lets navigation, list, current selection and details answer 'where am I, what did I select, what do I do next'.
- System settings and preferences: uses grouping, spacing and current values to reduce search cost, without letting material hide the chosen result.
- Team workspace and progress: keeps tasks, owners, progress and commands in a continuable relationship on desktop and narrow screens.

**Demo samples**

- **Library and recent files**: navigation, list and details together answer where the next step is.
- **System settings and preferences**: grouping, current values and the save action line up along the same hierarchy.
- **Team workspace and progress**: tasks, owners and commands stay connected across screens.

### ④ For the Agent · How to hand a Fluent Design brief to the Agent?

> Please build a complete page with real Chinese copy in the Fluent Design style: first determine the real task, for example a library, system settings or a team workspace, then organize content with natural navigation, a clear title hierarchy, a four-pixel rhythm, lightweight Mica/Acrylic surfaces, a limited accent color and explicit command entries. Material is responsible only for establishing relationships; do not turn the page into glassmorphism or a card wall; do not wrap it in a browser window shell, and do not put all content on one kind of floating background. At 720px, 390px and 320px check that navigation, the current title, main commands, the list/detail or settings result are fully readable; narrow screens need reflowed relationships, not a shrunken desktop page.

---

## notion-style · Notion Style

> Family E | about 8 minutes | original entry <https://spicytater.cn/terms/notion-style>

**One-line definition**: uses pages, blocks, hierarchy and switchable data views to organize complex content, so the workspace feels like a thinking canvas that can keep being edited.

**Applicable context**: when a team needs documents, tasks, knowledge and content plans in one continuously editable workspace, Notion Style turns structure itself into navigation.

**Visual tags**: `WORKSPACE / PRODUCT GUIDE` · `PUT COMPLEX CONTENT ON ONE PAGE` · `PAGES · BLOCKS · VIEWS`

### ① Core problem · Put complex content on one page

Notion Style organizes work with pages, blocks, hierarchy and switchable data views, making the page a thinking canvas that can keep being edited. It is not a pale gray background with a few rounded blocks; it makes content relationships themselves the navigation.

- Use the workspace, page tree and a clear title hierarchy so people know where they are and what they can open next.
- Use paragraphs, lists, properties, tasks and database views to carry real content; block arrangement must serve reading or editing.
- The same set of content can have different views, but must not be copied into several static cards that distort each other.

To judge whether a page is truly Notion Style, first remove the icons and pale gray and see whether the page hierarchy, block content and continue-editing entry still hold; if only a few blocks of whitespace remain, a workspace has not been established.

### ② Design principles

Notion Style is easily confused with Minimalism, document tools and card-based admin interfaces. Its core is not pale color or rounded corners, but organizing pages, blocks and database views into a workspace that can keep growing.

- The difference from Minimalism is that Notion Style keeps editing traces, page hierarchy and content blocks, and does not aim to present only one final answer.
- The difference from a card-based admin interface is that blocks are not just stat cards; every entry should be able to open further, be extended, or switch to another view.
- The difference from an ordinary document page is that databases, properties and different views can connect the same content to tasks, plans or collaboration.

A practical check: after removing icons and color, can the user still find pages, understand block relationships and keep editing; then restore visual hints item by item and see whether they really help navigation or judgment.

### ③ Typical use cases

Notion Style samples must cover different real work tasks: a knowledge base needs a page tree and reading path, a roadmap needs a board and timeline, a content calendar needs dates and entry details. The three pages below use different structures, sharing only block-level hierarchy and a continuable workspace language.

- Product knowledge base: lets the page tree, document blocks and related entries support continuous reading and maintenance.
- Project roadmap: lets the same set of projects switch between board and timeline, serving planning and execution.
- Content calendar: lets dates, properties and body blocks form a continuous workflow from topic selection to publishing.

**Demo samples**

- **Product knowledge base**: page tree, document blocks and related entries support continuous reading and maintenance.
- **Project roadmap**: the same set of projects switches between board and timeline, serving planning and execution.
- **Content calendar**: dates, properties and body blocks form a continuous workflow from topic selection to publishing.

### ④ For the Agent · How to hand a Notion Style brief to the Agent?

> Please build a complete page with real Chinese copy in the Notion style: first determine a real workspace task, for example a knowledge base, a project roadmap or a content calendar, then build continuable relationships with a page tree, titles, block-level content, properties and an appropriate data view. The title, body text, statuses and main entry must be fully readable at 720px, 390px and 320px; do not wrap it in a browser window shell, do not wrap all content in a uniform decorative background, and do not just do a pale gray background with a few empty cards.

---

## apple-hig · Apple HIG

> Family E | about 8 minutes | original entry <https://spicytater.cn/terms/apple-hig>

**One-line definition**: uses clear hierarchy, restrained whitespace, system navigation, predictable controls and accessibility semantics so the interface feels familiar, reliable and easy to understand before the user acts.

**Applicable context**: when a mobile, tablet or desktop product must let users quickly complete tasks such as scheduling, settings, media, payment or health, Apple HIG reduces cognitive load with systematized navigation, control feedback and content priority.

**Visual tags**: `FOCUS / TODAY` · `45 MIN` · `START FOCUS`

### ① Core problem · Make the system interface familiar before any action

Apple HIG is about a whole set of predictable system relationships: users know where they are, what they can do, what will happen after an action, and can understand the same result through text, structure and assistive semantics. Visual restraint is only the outcome of these relationships becoming clear.

- Provide a stable sense of place with a sidebar, toolbar, tab bar or segmented entry; do not hide navigation inside ornament that can only be guessed from icons.
- Arrange titles, groups, list rows and the primary action in a natural reading order; continuous content must not be chopped up by meaningless cards.
- Controls need familiar shapes, clear labels and observable states; color can reinforce feedback but cannot be the only evidence.
- Motion only helps users understand hierarchy, transition or result; with reduced motion the complete content and feedback must remain.
- Accessible names, focus order, contrast and information VoiceOver can read belong to page structure, not to decoration added after the visuals are done.

### ② Design principles

Apple HIG is most easily reduced to a white background, rounded rectangles and blue buttons. The real boundary is: the system look is only the surface; HIG also requires a stable navigation position, predictable control behavior, clear information hierarchy, and that users of different abilities can all understand the same page result.

- Whitespace should help titles, groups and the primary action establish priority, not dilute content into a focusless white sheet.
- System controls need explicit current values, accessible names or result copy nearby; icons cannot replace all descriptions.
- Continuous content such as lists, settings and tickets should keep consistent margins, dividers and touch targets, reducing the cost of relearning.
- Dynamic feedback, focus order, keyboard/assistive-technology semantics and visual hierarchy together form the interface; do not accept only a static screenshot.

The difference from an ordinary minimal page: Apple HIG does not only pursue less, but makes system relationships, operating feedback and accessibility paths predictable together; the difference from an "Apple-style skin" is that after deleting rounded corners and blue, the information structure should still hold.

### ③ Typical use cases

- Focus mode settings: lets switches, end time and allowed notifications express predictable states within the same system hierarchy.
- Boarding pass itinerary view: arranges gate, timeline and ticket entry by glanceable priority.
- Accessible bill summary: lets numbers, categories, payment entry and VoiceOver text together express complete information.

**Demo samples**

- **Focus mode settings**: lets switches, end time and allowed notifications express predictable states within the same system hierarchy.
- **Boarding pass itinerary view**: arranges gate, timeline and ticket entry by glanceable priority.
- **Accessible bill summary**: lets numbers, categories, payment entry and VoiceOver text together express complete information.

### ④ For the Agent · How to hand an Apple HIG brief to the Agent?

> Please build a real mobile, tablet or desktop task page and establish predictable system relationships the Apple HIG way: first state where the user is, what to complete and the next entry, then organize content with a stable sidebar/toolbar/tab bar, clear grouping hierarchy, familiar control sizes and adjacent status text. Color, border radius and lightweight motion may only reinforce hierarchy and feedback, not replace semantics. Also provide accessible names, focus/reading order, contrast and text results VoiceOver can understand; at 720px, 390px and 320px navigation collapses naturally, titles, core data, main controls and result feedback must be readable, and the page must have no horizontal scroll or clipping.

---
