# C · Typographic and color order (8 styles)

> **Load on demand**: read only after the `design-styles.md` §10 index confirms a match with this family; never load all 6 family files at once.
> **Source**: complete distillation of the public SPICYTATER "design styles" catalog (33/33 entries, 132 sections, 2026-11-12).
> **Arbitration**: this file provides the criteria for "whether a style holds up" and how to write the brief; concrete value tokens still follow `design-styles.md` §1 foundation and §4 closed list. On conflict, accessibility wins and repository facts win.

**When to choose it**: when information density is high and a scannable, predictable, low-noise reading order is needed

**Typical risks**: restraint turns into deletion; colorful blocks or black-and-white posters replace hierarchy

---

## minimalism · Minimalism

> Family C | about 7 minutes | original entry <https://spicytater.cn/terms/minimalism>

**One-line definition**: uses whitespace, clear hierarchy and a small number of accent colors to make content and actions the protagonist of the page.

**Applicable context**: the page has plenty of information, but you want the user to grasp the point at a glance and know what to do next.

**Visual tags**: `QUIET INDEX` · `MAKE THE NEXT STEP OBVIOUS.` · `OPEN CURRENT ENTRY ↗`

### ① Core problem · Minimalism lets content establish its own order

Minimalism reduces interference with whitespace, proportion, a clear text hierarchy and a small number of accent colors, so the user first understands the page and then decides the next step. It is not deleting all content; it makes every block of content obey the same reading path.

- Generous whitespace gives page grouping room to breathe, preventing all elements from crowding onto one layer.
- Headlines, body text, metadata and item labels are separated in hierarchy by size, weight and color.
- The page keeps only one main entry; other navigation and secondary actions fall back to a secondary level.

### ② Design principles

The point of minimalism is not "less", but allocating limited visual weight to what really matters. The page can have navigation, lists and supporting information, but they must obey a clear reading order.

- Arrange the information hierarchy first, then decide color and ornament; do not use ornament to replace structure.
- Give only one primary action per screen the highest contrast, so multiple buttons do not compete for attention.
- Boundaries, spacing and font size carry the organizing role; shadows and gradients appear only when genuinely needed.

If the page looks "very clean" yet has no point of focus, that is only deletion, not minimalism; if every area emphasizes itself, hierarchy has not been established either.

### ③ Typical use cases

**Demo samples**

- **Linear-style dark tool site**: uses a dark background, short sentences and an explicit entry to compress a collaboration product's core value into one quiet above-the-fold screen.
- **Vercel-style developer landing page**: lets one strong claim, a dot-grid background and two entries form a clear deployment starting point.
- **Stripe-style payment product page**: arranges product value, price figures and the payment action into one credible visual path.
- **Minimal pricing page**: lays out plans side by side in the same format, highlights the recommended one, and keeps differences and the next step readable at a glance.

### ④ For the Agent · How to hand a Minimalism brief to the Agent?

> Please build a complete sample page in the minimalism style: arrange whitespace, proportion and text hierarchy first, then use one indigo accent to point at the main entry; keep navigation, metadata and supporting content at low contrast. Do not stack gradients, decorative illustration, heavy shadows or multiple buttons of equal strength; at 390px and 320px keep natural wrapping and readable spacing.

---

## swiss-style · Swiss Style

> Family C | about 8 minutes | original entry <https://spicytater.cn/terms/swiss-style>

**One-line definition**: uses grid, sans-serif type, asymmetric composition and restrained color to compress complex information into a clear, scannable page order.

**Applicable context**: when a public service, exhibition project or product information page must let people quickly find time, location, specs and the next step, Swiss Style builds trust with a typographic system rather than creating atmosphere with ornament.

**Visual tags**: `CITY / 24` · `12 ROUTES` · `OPEN PROGRAM →`

### ① Core problem · Swiss Style makes information stand firm first, then lets people find the next step

Swiss Style does not turn the page into a black-and-white poster; it uses a grid, sans-serif type and an explicit size hierarchy so that city programs, times, locations and action entries have predictable reading positions.

- The main headline can be very large, but it must relate to column tracks, numbering or an information index; it cannot merely occupy the canvas.
- Asymmetric composition distinguishes primary from secondary and sets reading order; module offsets must be justified by the grid, never floating randomly for the sake of asymmetry.
- Black, white and gray carry content hierarchy, and a single red or blue carries the current route, action entry or status hint.
- Thin rules, numbering, units and whitespace should all help the user scan real information; at 390px and 320px the title, time, location and primary CTA must still remain.

### ② Design principles

Swiss Style is most easily misread as "white background, black text, red button". If the headline, numbering, times and descriptions do not share a grid, the page is only a recolored poster even if very restrained; if every block is wrapped in a thick border, the typographic system degrades into stacked cards.

- The grid decides columns, boundaries and reading paths first, then element sizes; lines mark only real divisions and are not used to create decorative texture.
- Sans-serif type and strong size differences carry semantic hierarchy; body text, units and notes must keep enough line height and contrast.
- Asymmetric composition gives the main headline and supporting information different weights, but every offset must map back to the same set of tracks.

First ask what the user needs to scan, compare and click, then arrange column widths, sizes and colors. Transit, exhibition and spec pages can share the order of Swiss Style, but should not share the same card proportions and content sequence.

### ③ Typical use cases

- City transit timetable: uses routes, platforms and next departure times to prove how a grid lowers the scanning cost of high-density information.
- Exhibition program schedule: uses dates, galleries and showtimes to show how asymmetric typography organizes the reading order of a cultural event.
- Product spec page: uses parameters, units and the quote entry to prove that restrained typography can also carry a real commercial task.

**Demo samples**

- **City transit timetable**: puts route numbers, platforms and next departure times into a high-density but scannable public service page.
- **Exhibition program schedule**: uses a date index, gallery locations and talk times to organize a cultural event page that requires booking.
- **Product spec page**: organizes brightness, battery life, dimensions and the quote entry into a product spec page that can be compared directly.

### ④ For the Agent · How to hand a Swiss Style brief to the Agent?

> Please build a complete page in the Swiss Style: first determine a real information task, for example a transit timetable, an exhibition program or product specs, then arrange the title, numbering, times, locations and main entry with explicit column tracks, asymmetric composition and a sans-serif size hierarchy. Let black, white and gray carry content hierarchy, and use only one red or blue accent for the current status and action; thin rules must correspond to real divisions, and do not turn the page into a card collage, a black-and-white poster or a marketing page with swapped fonts. The page must let the user know at first glance what they are looking at and find the time, specs or next action at the second. Below 720px collapse to a single column; at 390px and 320px keep the full title, key numbers, location and primary buttons, wrap text naturally, and produce no horizontal scroll or clipping; if the task changes to transit, culture or product, content objects and layout rhythm must be re-organized rather than reusing one grid with swapped copy.

---

## dark-ui · Dark UI

> Family C | about 8 minutes | original entry <https://spicytater.cn/terms/dark-ui>

**One-line definition**: uses a dark base layer, distinguishable hierarchy, restrained colored statuses and sufficient contrast so content works comfortably in low light, instead of simply inverting a white interface.

**Applicable context**: when a product needs long viewing sessions, immersive playback or dense status display, Dark UI pushes the background back so content and actions gain a stable visual priority.

**Visual tags**: `DARK WORKBENCH` · `KEEP CONTENT CLEAR IN LOW LIGHT` · `BASE · ELEVATED · STATE`

### ① Core problem · Keep content clear in low light

Dark UI uses a base layer, elevated layers, soft text and a small amount of status color so content works stably in low light. It is not inverting a white interface, nor putting all information on one pure-black background.

- First establish a base layer that is near black but not dead black, then carry current content on slightly brighter elevated layers.
- Body text, secondary descriptions, dividers and status colors need clear contrast and must not rely only on glow or color.
- Reserve bright colors for statuses, actions and key data, so the page can be read for long periods.

To judge whether a page is truly Dark UI, first remove all highlight colors and see whether the base layer, content layer and reading layer are still clear; if only a black poster remains, a dark working environment has not been established.

### ② Design principles

Dark UI is easily confused with pure-black posters, cyberpunk and a dark mode switch. Its core is not black, but reducing the background's presence while keeping content, statuses and operations at comfortable contrast.

- The difference from a pure-black poster is that Dark UI still carries information, hierarchy and actions; the background must not turn the page into a picture.
- The difference from cyberpunk is that Dark UI serves reading and operation first, and does not need a screen full of neon to prove it is futuristic.
- The difference from a dark mode switch is that dark mode is a system state, while Dark UI also needs hierarchy, contrast and icons reworked.

A practical check: after removing glow and saturated color, can the user still distinguish background, content, elevated layer and the primary action; then restore color item by item and see whether it really explains status.

### ③ Typical use cases

Dark UI samples must cover different real tasks: monitoring needs status and alerts, playback needs content first, reading needs soft contrast. The three pages below use different structures, sharing only layered dark surfaces.

- Ops monitoring console: makes health, alerts and handling actions scannable in low light.
- Immersive media playback page: makes the media the focus while keeping progress and controls reachable.
- Dark reading report: keeps chapters, body text and data emphasis at a comfortable reading hierarchy.

**Demo samples**

- **Ops monitoring console**: health, alerts and handling actions are scannable in low light.
- **Immersive media playback page**: the media becomes the focus while progress and controls stay reachable.
- **Dark reading report**: chapters, body text and data emphasis keep a comfortable reading hierarchy.

### ④ For the Agent · How to hand a Dark UI brief to the Agent?

> Please build a complete page with real Chinese copy in the Dark UI style: first determine a real long-duration task, for example ops monitoring, media playback or a reading report, then build a base layer and elevated layers with more than one dark tone, and express content with sufficiently contrasted body text and a small amount of status color. The title, body text, statuses and primary action must be fully readable at 720px, 390px and 320px; do not wrap it in a browser window shell, do not wrap all content in one black card, and do not replace hierarchy with glow and colorful gradients.

---

## editorial · Editorial

> Family C | about 8 minutes | original entry <https://spicytater.cn/terms/editorial>

**One-line definition**: uses an editorial grid, strong headline hierarchy, image-text rhythm and whitespace to organize the page into a piece worth reading.

**Applicable context**: when a feature story, news, culture or fashion content must carry both information delivery and reading guidance, Editorial uses a variable-width grid, key visual and text hierarchy to establish reading order.

**Visual tags**: `MARGIN EDITORIAL` · `SET THE EVERYDAY ON ONE PAGE` · `TYPE · IMAGE · SPACE · RHYTHM`

### ① Core problem · Give one page of content its own reading rhythm

Editorial treats the page as a layout that must be read: the masthead explains context, the main headline establishes focus, the summary explains why it is worth continuing, the key visual provides mood, and the author, time and contents carry the reading onward. It can have strong type and imagery, but every variation must serve the content order.

- Make the main headline and summary an explicit reading starting point; do not let navigation, ornament or multiple cards steal the focus.
- Use a variable-width grid to arrange the main article, images, author, captions and contents, so information density changes with rhythm.
- At 720px, 390px and 320px prioritize the title, summary, key visual and main entry; on narrow screens collapse ornament rather than compressing text.

### ② Design principles

Editorial is easily misunderstood as using serif type, enlarging headlines or adding pictures. Real editorial feel comes from content arrangement: what the reader sees first, where they pause, and how they enter the next section are all decided together by grid, proportion, captions and whitespace.

- Unlike an ordinary marketing homepage, the main headline is not an isolated slogan but forms an editorial context with the author, date, summary and body entry.
- Unlike a card-based feed, content does not need to be split into equal-sized containers; the main article, briefs and index can have different layout weights.
- Unlike a decorative poster, the key visual can be strong, but captions, numbering and contents must stay searchable and continuable.

### ③ Typical use cases

Editorial can enter different pages such as feature stories, news and culture/fashion lookbooks. The three samples below share headline hierarchy, an editorial grid and image-text rhythm, but organize content around deep reading, fast scanning and series browsing respectively.

- Magazine feature page: lets the main headline, author, date, key visual and intro form a deep reading entry.
- News desk: lets the lead story occupy the main layout, with briefs, authors and update times arranged along the grid.
- Culture and fashion lookbook: lets the key visual carry mood, while numbering, captions and contents carry the order of continued browsing.

**Demo samples**

- **Magazine feature page**: main headline, author and intro form a deep reading entry.
- **News desk**: lead story, briefs and update times form a scanning order.
- **Culture and fashion lookbook**: key visual and numbered contents together carry series browsing.

### ④ For the Agent · How to hand an Editorial brief to the Agent?

> Please build a complete page with real Chinese copy in the editorial style: first determine the content task, for example a magazine feature, a news desk or a culture and fashion lookbook, then establish reading order with a masthead, issue number, variable-width editorial grid, strong headline, summary, key visual, author/date and contents entry. The main headline and summary must be seen first, and the key visual must not wrap all content; at 720px, 390px and 320px the title, summary, captions, metadata and main entry must all be fully readable. Do not wrap it in a browser window shell, do not turn the page into an equal-width card wall, and do not use serif type and big images to replace real editorial structure.

---

## flat-design · Flat Design

> Family C | about 8 minutes | original entry <https://spicytater.cn/terms/flat-design>

**One-line definition**: uses solid color, clear typography, direct graphics and a de-ornamented interface hierarchy so content and actions are the first things seen on the page.

**Applicable context**: when city services, content portals or event information must be scanned and operated quickly, Flat Design reduces visual noise with explicit grids, color blocks and text hierarchy, leaving page space to the content itself.

**Visual tags**: `FLAT DESIGN` · `TODAY'S TASKS` · `VIEW ALL SERVICES`

### ① Core problem · Let content be seen first

Flat Design reduces the interface to a clear two-dimensional information surface: solid color, typography, geometric shapes and whitespace carry hierarchy directly, without shadows, gradients, reflections or skeuomorphic material creating fake depth.

- Build reading order with font size, weight, alignment and whitespace, so the user sees content and action first rather than the container.
- Use a small number of solid color blocks to distinguish task groups or statuses; color needs a clear meaning and must not dye the whole page into a colorless, hierarchy-free background.
- Simple icons, geometric shapes and large color areas are allowed, but they must serve navigation, hints or content recognition.
- Flat Design does not mean deleting all boundaries and feedback; clickable entries, selected states and the current step still need direct, understandable changes.

The most easily misread point is making Flat Design into a page of hierarchy-free colorful blocks, or leaving only black text on white. A page that truly holds up uses two-dimensional relationships and typography to let content establish its own hierarchy, with ornament appearing only when needed.

### ② Design principles

Flat Design, Minimalism, Swiss Style and Material Design may all emphasize clarity and order, but its focus is presenting content directly through two-dimensional relationships, without physical material hinting at hierarchy.

- The difference from Minimalism is that Flat Design emphasizes solid color blocks, direct graphics and explicit interaction entries, not just reducing elements.
- The difference from Swiss Style is that Flat Design focuses more on the actions, states and color-block feedback of a digital interface; grid and type are not the only protagonists.
- The difference from Material Design is that it does not rely on elevation, shadows and surface stacking to express front-back relationships, but uses position, color, size and motion to achieve the same explanation.
- The difference from a minimal blank page is that it can still have strong color blocks and direct entries, as long as every color and shape helps the user understand the task.

To judge whether a page holds up, first locate the title, current task, main entry and result feedback, then check whether they are naturally associated through typography and two-dimensional relationships. If you only see colorful blocks and do not know what to do next, the content needs re-organizing.

### ③ Typical use cases

The value of Flat Design is not that every page looks like colorful blocks, but that it keeps the content, order and actions of different tasks within one clear two-dimensional relationship. The samples below simulate a transit timetable, a public service application and a city event information page.

- City transit timetable: lets routes, times and the current departure align at a glance, with the next step not hidden by ornament.
- Public service application page: uses steps, materials and color feedback so the user knows whether they can continue.
- City event information page: organizes browsing with dates, event items and a signup entry, instead of turning events into a row of identical marketing cards.

**Demo samples**

- **City transit timetable**: routes, times and the current departure align on the same flat board.
- **Public service application page**: task steps, material statuses and the continue entry line up along the same path.
- **City event information page**: dates, locations and signup entries form a scannable event guide.

### ④ For the Agent · How to hand a Flat Design brief to the Agent?

> Please build a complete page with real Chinese copy in the Flat Design style. First determine the real task, for example a city transit timetable, a public service application page or a city event information page, then organize the title, content, statuses and main entry with a two-dimensional grid. Use solid color zones, clear font sizes, explicit weights and direct graphics; do not create depth with gradients, shadows, glass, reflections, skeuomorphic material or browser window shells. Color carries only task grouping and status feedback, and text must keep enough line height, letter spacing and wrapping room. At 390px and 320px ensure the title, key data and primary action are fully readable, do not clip text, and produce no horizontal scroll.

---

## high-contrast-ui · High Contrast UI

> Family C | about 8 minutes | original entry <https://spicytater.cn/terms/high-contrast-ui>

**One-line definition**: uses clear semantic colors, boundaries, hierarchy and text relationships so important information can be seen, understood and operated in any environment.

**Applicable context**: when government services, operations ledgers, public information or product pages that need high readability must reduce visual uncertainty, High Contrast UI organizes reading with paired semantic colors and explicit structure.

**Visual tags**: `HIGH-CONTRAST DESK` · `OPEN TODAY` · `VIEW NEXT STEP`

### ① Core problem · Make the next step visible at a glance

High Contrast UI reduces recognition cost through stable semantic colors, clear boundaries, sufficient text contrast and explicit operating paths. It is not about making every area yellow text on black, but giving windows, text, links, selection, buttons and statuses predictable relationships with each other.

- First define the semantic roles of window, body text, link, selection, button and error, then assign paired colors and boundaries to these roles.
- Success, warning and error must have text, icon or structural hints at the same time; they must not be distinguished by color alone.
- Build hierarchy with borders, grouping, whitespace and clear line height, avoiding the sense of a black mass made of dark cards and shadows.
- Check title wrapping, focus order, form errors and the primary action with text zoomed, on narrow screens, with keyboard operation and under different high-contrast themes.

To judge whether a page is truly high contrast, first turn off color and see whether text, boundaries and structure can still explain the task; then switch themes and zoom to check whether semantics are stable. If all information depends on one block of color or one black panel, it is only strong coloration, not High Contrast UI.

### ② Design principles

High Contrast UI, Dark UI and minimal design may all reduce ornament, but its core is keeping semantic relationships recognizable under different display and usage conditions. Color is only one layer; text, borders, status words and the focus path must hold together.

- The difference from Dark UI is that high contrast focuses on semantic roles and readability, and does not require every page to use a dark background.
- The difference from Minimalism is that high contrast prioritizes making statuses, links, errors and action entries distinguishable; whitespace cannot replace boundaries.
- The difference from Neo-Brutalism is that high contrast does not pursue clashing black blocks and thick borders, but makes every visual change explain a task relationship.
- Checks must cover the normal theme, the high-contrast theme, text zoom, keyboard focus and narrow-screen reflow at the same time; a single desktop screenshot cannot prove the page holds up.

The simplest check: after swapping the colors, can the user still tell where the title is, where the error is, which row is selected, and what to do next. If not, add text, structure or boundaries instead of raising color saturation.

### ③ Typical use cases

High Contrast UI samples must cover different information tasks: a form needs to locate errors and complete submission, an operations console needs to identify selected items and anomalies, a report page needs to keep reading order among long text, links and data. The three pages below use different structures, sharing only identifiable semantic boundaries.

- Public service application form: uses labels, an error summary and explicit buttons to organize filling and correction.
- Operations status console: uses metrics, status text and selected rows to support fast handling.
- Public information report: uses chapters, body text, hints and tables to support continuous reading and comparison.

**Demo samples**

- **Public service application form**: labels, errors and the submit action form an explicit correction path.
- **Operations status console**: metrics, queue, selected records and anomaly handling keep the same set of boundaries.
- **Public information report**: chapters, hints, links and data tables all have recognizable reading boundaries.

### ④ For the Agent · How to hand a High Contrast UI brief to the Agent?

> Please build a complete page with real Chinese copy in the High Contrast UI style. First determine the real page task, for example a public service application form, an operations status console or a public information report, then define clear semantic relationships for window, body text, link, selection, button, success, warning and error. Use sufficient text contrast, borders, grouping and whitespace to reduce recognition cost; do not just do yellow on black or stuff all content into dark cards; statuses must have text or structural hints at the same time. Check 1440px, 720px, 390px and 320px to confirm that titles, form errors, links, focus and the primary action are not clipped, not crowded, do not rely on color alone to communicate, and do not nest a decorative card inside the shared background.

---

## monochrome · Monochrome

> Family C | about 8 minutes | original entry <https://spicytater.cn/terms/monochrome>

**One-line definition**: uses the light and dark of a single color scale, whitespace and order to establish a clear visual focus.

**Applicable context**: when content must present works, products or articles with restraint, Monochrome uses a limited color range to hand attention to structure, text and the content itself.

**Visual tags**: `GRAY ARCHIVE` · `LET CONTENT SPEAK IN ONE SCALE` · `TONE · SPACE · CONTENT FIRST`

### ① Core problem · Explain content clearly within one color scale

Monochrome limits the page to a restricted set of color steps, letting content, proportion, whitespace and text relationships carry the visual emphasis. It can be quiet or have strong black-and-white contrast, but must not lose hierarchy just because color is reduced.

- Build relationships with different lightness, font sizes and whitespace; do not mask information priority with new colors.
- Keep titles, summaries, statuses and the primary action clear within the same grayscale rules.
- Support restrained visuals with real product, case or article content, not black-and-white ornament alone.

### ② Design principles

Monochrome is easily misunderstood as turning all content black, white or gray. The real point is trading a limited color range for stronger content order, letting color recede while information becomes easier to understand.

- Unlike Minimalism, Monochrome limits the color system first; the page can still have complex content and strong proportions.
- Unlike High Contrast UI, Monochrome does not only pursue black-and-white contrast, but also builds rhythm from light and dark within one hue plus whitespace.
- Unlike a blank template, the grayscale limit must make products, works or article content stand out more.

### ③ Typical use cases

Monochrome can enter different pages such as a product catalog, a studio case page and a cultural journal. The three samples below share grayscale and whitespace, but organize content around product comparison, work reading and article entry respectively.

- Black-and-white product catalog: keeps series, model, price and the purchase action clear.
- Studio case page: lets project title, role, stage and result form a work reading path.
- Cultural journal article page: gives issue number, author, summary and reading entry a stable order.

**Demo samples**

- **Black-and-white product catalog**: series, price and the purchase action stay clear.
- **Studio case page**: project title, role and result form a reading path.
- **Cultural journal article page**: issue number, author and reading entry are stably visible.

### ④ For the Agent · How to hand a Monochrome brief to the Agent?

> Please build a complete page with real Chinese copy in the Monochrome style: first choose a real content task, for example a black-and-white product catalog, a studio case page or a cultural journal article page, then build a clear reading order with one black-white-gray scale, font sizes, whitespace and dividers. Titles, summaries, statuses, prices or author information and the primary action must be fully readable at 720px, 390px and 320px; do not wrap it in a browser window shell, do not wrap all content in a generic background, do not mistake a black-and-white reskin for monochrome design, and do not let low-contrast gray text sacrifice readability.

---

## neo-brutalism · Neo-Brutalism

> Family C | about 8 minutes | original entry <https://spicytater.cn/terms/neo-brutalism>

**One-line definition**: uses raw structure, hard edges and a direct information hierarchy so the page no longer hides behind ornament.

**Applicable context**: when a product must hand notices, applications or event information directly to users, Neo-Brutalism establishes a clear action path with strong contrast, hard borders and asymmetric structure.

**Visual tags**: `DIRECT ACTION BOARD` · `SAY THE IMPORTANT THING DIRECTLY` · `HARD EDGES · HIGH CONTRAST · NEXT ACTION`

### ① Core problem · Say the important thing more directly

Neo-Brutalism puts the page's structure, boundaries and action entries directly in front of the user. It can be rough, strong or deliberately asymmetric, but every hard boundary should help the user understand relationships rather than hide content behind ornament.

- Build structure with paper, solid color and hard borders; do not wrap all content in gradients, glass or soft shadows.
- Give titles, statuses and the primary action a clear visual priority; strong contrast serves reading.
- Use a small number of offset blocks, stickers or misalignment to emphasize memory points, without turning every element into a separate card.

### ② Design principles

Neo-Brutalism is easily misunderstood as bolding the page, adding black borders and a few bright blocks. The real point is making structure and action relationships directly visible while keeping contrast, order and readability.

- The difference from pure brutalism is a greater focus on information hierarchy and action feedback within a product page.
- The difference from ordinary high contrast interfaces is that paper material, offset structure and hard boundaries together create recognizability.
- The difference from random ornament is that every color block and boundary must explain a content relationship.

### ③ Typical use cases

Neo-Brutalism can enter different pages such as notices, service applications and event ticketing. The three samples below share hard boundaries and a direct hierarchy, but organize information around different tasks.

- Community notice board: makes this week's notices, dates and owners visible at a glance.
- Service application page: puts the application stage, owner and next action in the main structure.
- Indie exhibition ticketing: uses the relationships of paper tickets to organize dates, ticket types and admission information.

**Demo samples**

- **Community notice board**: notices, dates and owners are directly visible.
- **Service application page**: the application stage and next action are directly visible.
- **Indie exhibition ticketing**: dates, ticket types and admission information are visible on the same layer.

### ④ For the Agent · How to hand a Neo-Brutalism brief to the Agent?

> Please build a complete page with real Chinese copy in the Neo-Brutalism style: first determine a real task, for example a notice, a service application or event ticketing, then build a direct information hierarchy with paper, solid color, hard borders, squared structure and a small number of unblurred offset blocks. Titles, statuses, dates, ticket prices, owners and the primary action must be fully readable at 720px, 390px and 320px; do not wrap it in a browser window shell, do not wrap all content in a generic background, do not turn every element into a card, and do not replace real task information with black borders and colorful ornament.

---
