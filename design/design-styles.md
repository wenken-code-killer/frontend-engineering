# Design style system (design-styles)

> Load on demand: read only when the task involves page visuals, color, type, layout, design systems, posters/single pages, or UI polish.
> Rule form: closed lists + concrete values. Never replace a token with a vague adjective. Style keywords set the mood; every value comes from the closed lists in this file.

## 1. Shared token foundation (lock this first, then apply the style skin)

The greatest common denominator cross-verified across open-source UI libraries (shadcn/Radix/AntD/Arco/Element/Mantine/Chakra/MD3) and leading admin products (Linear/Vercel Geist/Notion/Stripe/Tremor):

1. **Color**: a 10–12 step neutral gray carries background/borders/secondary text; brand color is used for primary only; red, green and orange are used only as semantic status colors. Color is information, restrained to the point of "deletable".
2. **Layering**: white cards on a `#f2f3f5~#f7f8fa` page background, 1px hairline borders instead of heavy shadows; shadow opacity ≤0.15, heavy shadows only for overlays.
3. **Border radius**: components 2–8px, cards up to 12px; large radii only for marketing/Hero contexts.
4. **Typography**: system font stack; body 12–14px (admin) / 16px (consumer), line height 1.4–1.6; KPI big numbers 20–30px with tabular numerals; headings may use negative letter-spacing.
5. **Spacing**: 4px/8pt grid, control height 32px, density medium to compact.
6. **Micro-interaction**: 150–500ms ease-out; hover changes background color / slight offset; press scale(0.97); skeleton screens instead of spinners. See [`alignment.md`](alignment.md) for A1–A5 alignment gates and [`motion.md`](motion.md) for the overdamped baseline.

### Red lines R1–R5 (R1 wins on conflict, arbitrate upward)

> Numbering note: **R1–R5 here are visual red line levels**, which is **a separate system** from the **P0–P3 risk levels** in `SKILL.md` (can it be done, should we ask first). Do not mix them.

| Level | Topic | Hard requirement |
|---|---|---|
| **R1** | Accessibility | Body contrast ≥4.5:1 (large text 3:1); focus state visible and unobstructed; touch target ≥44×44pt (24×24px on web) |
| **R2** | Feedback | No hover-only feedback, no 0ms state switch, click feedback ≤100ms |
| **R3** | Performance | CLS<0.1, input delay <100ms, virtualize lists of 50+ rows |
| **R4** | Typography and color | Line length 65–75 characters; type scale 12/14/16/18/24/32; font weights 700 headings / 500 labels / 400 body; semantic color tokens only, no raw hex inside components; dark mode uses desaturated tones rather than a simple inversion |
| **R5** | Layout | Mobile first, breakpoints 1440 / 1024 / 768 / 390 / 320 (see `alignment.md` §3); z-index scale 0/10/20/40/100/1000; no horizontal scroll; SVG icons, never emoji substitutes |

### Gradient whitelist (the only permitted source of gradients site-wide)

**Background gradients are forbidden by default**; gradients may appear only in the three places in the table below. Any gradient outside this table (including card backgrounds, buttons, icons, color blocks) is a violation.

| Source | Allowed range | Defined in |
|---|---|---|
| Hero main headline text | Left-to-right gradient: dark `#FFFFFF→#9B9B9B`, light `#000000→#666666`; **the only text gradient site-wide** | §5 |
| Glassmorphism surface | The `soft gradient` of a glass card background (an opacity gradient, not a hue gradient); must sit on a colorful/image background, 1–2 per screen | §2 Glassmorphism |
| Status/progress fill | A lightness gradient of a single hue, used only to express a value range | §4 |

**Arbitration order**: this table > §2 style cards > §5 / §6 composition sections. A new gradient must be added to this table before use.

## 2. Four-style distillation cards

### Minimalism
Keywords: `minimalism / whitespace / clean layout / monochrome palette / elegant typography / subtle details`
Rules: whitespace is an active element, not "emptiness"; near-monochrome (black, white, gray + at most 1 accent color); hierarchy comes entirely from size/weight/spacing; one core goal per screen; ornament reduced to "delete one more and it hurts the content". Applies to: SaaS sites, brand pages, admin skeletons.

### Swiss Style
Keywords: `Swiss Style / grid system / sans-serif / strict alignment / high contrast / bold typography / modular layout`
Rules: a strict 12-column grid, asymmetric but orderly; high weight contrast between oversized Bold and small body text; palette ≤3 colors; the grid and font weight replace all ornament; graphics are geometric accents only. Applies to: tech/education/portfolio, information pages that need a sense of order.

### Editorial
Keywords: `editorial design / serif typography / magazine layout / oversized headlines / whitespace / art direction`
Rules: serif × sans-serif mixing, oversized headlines to build narrative; multi-column grid + thin rules; pull quotes/drop caps/captions as standard; motion only for hover and scroll reveal. Applies to: long-form pages, content products.

### Glassmorphism (accent only, never a global default)
Keywords: `glassmorphism / frosted glass / backdrop blur / translucent cards / soft gradient / subtle glow`
Parameters: card background `rgba(255,255,255,0.08–0.25)` (dark mode 0.25); blur 8–20px (optionally saturate 160%); 1px white border α0.1–0.3 + top inset highlight; border radius 12–24px; shadow `0 8px 32px rgba(0,0,0,0.1–0.3)`.
Hard constraints: only 1–2 glass surfaces per screen; must have a colorful/image background or it is invisible; text contrast ≥4.5:1; provide a fallback; avoid heavy stacking on mobile. Applies to: Hero areas, floating layers.

### Selection quick reference
- Admin dashboard / Dashboard → Minimalism skeleton + Swiss grid, Bento card layout
- SaaS site Hero → Minimalism + one Glassmorphism accent
- Long-form/content page → Editorial; brand/portfolio → Swiss Style

## 3. Anti-AI-slop checklist (avoid on sight)

Five classes of "generated" defaults:
1. Off-white background `#F4F1EA` + serif oversized headline + terracotta orange `#D97757` (the AI aesthetic trio)
2. Near-black background + a single fluorescent green/vermilion accent
3. Newspaper-style hairlines + zero border radius everywhere
4. SaaS card kit: uniform border radius + `rgba(0,0,0,.1)` shadow + gradient background + purple gradient/cyan text on dark
5. Ornamental typographic habits: ALL-CAPS eyebrow, middot chains `A · B · C`, arrow `→` suffixes, monospace small-caps labels, gradient text, radial glow, nested cards, left color bars on cards, rounded icon blocks/small badges above headings, italic serif oversized headlines, squeezed letter-spacing, bounce/elastic easing, pulsing status dots, auto marquee

Additional hard rules: line width <80 characters (serif may be looser) | ≤2 type families site-wide | no per-word heading color changes/italic emphasis |
numbers 01/02/03 only for real sequences | motion only as one choreographed entrance, no per-card fade-up |
**"Spend the boldness in one place"**: each page allows exactly one visual indulgence (pick one of oversized type / strong color / unusual layout).

Copy: no filler words: revolutionize / supercharge / cutting edge / effortless / transform your workflow / take it to the next level / harness the power / world class. Write concrete numbers instead of vague verbs (❌"saves time and boosts efficiency" ✅"weekly report drops from 4 hours to 15 minutes").

## 4. Design system generation flow

1. **Gather input**: product type / audience context / style keywords / tech stack (detected from config files, never guessed).
2. **Produce tokens**: semantic colors Primary / Secondary / CTA / Background / Text / Surface; tokens before components.
3. **Density knob**: loose 24–96px | medium 16–64px | compact 8–32px (dashboards).
4. **Land a single source of truth**: write the design system into one master document (e.g. `design-system/MASTER.md`); page files hold only deviation overrides, no duplicate definitions.
5. **Theme confirmation**: show candidate themes first → user explicitly chooses → only then apply; if no suitable theme exists, generate one on the spot, confirm before applying, and validate contrast throughout.

### Closed value list (values come only from here)

- Spacing, 13 steps: 0 / 2 / 4 / 8 / 12 / 16 / 24 / 32 / 40 / 48 / 64 / 80 / 96 px; primary button padding 8 vertical × 12 horizontal.
- Border radius: use only Tailwind steps; nesting formula `inner = outer − gap` (applies when gap < 32px, effective only if the result >2). Large content blocks never use pill corners; full-round corners are reserved for compact controls with height ≤40px.
- Accent area: one primary colour only, ≤5% of the visible screen area; semantic status colours are desaturated and never compete with the primary (see §1.1).
- Background: always flat solid color, no background gradients (exceptions in §1 gradient whitelist); card borders are either on all four sides or none, never a single-side border.
- Dark backgrounds limited to: `#000000 / #181818 / #1F1F1F / #272727 / #313131 / #131209`.
- Motion: base curve `cubic-bezier(0.22,1,0.36,1)`, displacement duration-500; hover color 300ms, never <200ms; animate transform/opacity only; respect prefers-reduced-motion.
- Icon whitelist: Phosphor / Solar / Iconamoon; blacklist: Material Icons.

## 5. Landing page structure (conversion skeleton)

- Above the fold, 5 items: headline (result + audience) / subheadline (how + concretized) / primary CTA (verb + gain) / 1 trust signal / Hero visual. Never put competing dual CTAs above the fold.
- Mid-section argument: problem→solution / 3–5 benefits / three-step How it works / social proof.
- Bottom doubt removal: 6–12 FAQ items / risk reversal (trial/cancel anytime/refund) / closing CTA consistent with the top.
- Hero: headline+subheadline max-width 680px, break lines at semantic points; headline text left-to-right gradient (dark `#FFFFFF→#9B9B9B`, light `#000000→#666666`) — item 1 of the `§1 gradient whitelist`, the only permitted text gradient site-wide.

## 6. Poster/single-page composition decision tree

Four filters: ① structural hard signals (≥3 agenda items→timeline | multiple SKUs→shelf comparison | ≥3 parallel modules→modular-grid | pure slogan→big-type-only) → ② goal match (premium key visual→centered-hero) → ③ information density arbitration (dense content must not be forced into a sparse hero) → ④ ratio tiebreak (16:9→split-vertical preferred, 9:16→top-headline-stack preferred); fallback when nothing resolves: centered-hero.

Iron rules: one dominant message + one focal point + one communication goal; reading order headline→key visual→supporting copy→details;
important text high contrast and inside safe margins; no fake text/random logos/decorative noise; CTA rendered as static typography (no button/pill appearance);
treat the canvas as static print; 90% visuals / 10% text, whitespace is non-negotiable; the final "museum-grade polish" pass only refines the existing composition, adds no new elements.

## 7. UI polish command vocabulary (iterating on an existing interface)

- Direction: bolder raise the boldness / quieter reduce noise / distill delete redundancy / colorize introduce color strategically / typeset fix the type scale / layout fix spacing rhythm / animate add transitions / delight add personality
- Review: critique heuristic scoring and ranking / audit grade issues P0 (blocking)→P3 (polish)
- Finishing: polish the final pre-launch pass (keep layout, keep brand, fix only four layers: state completeness→interaction feedback→visual detail→pull back to brand conventions, no full rewrite) / harden edge and error states / adapt multi-device / optimize performance
- Planning: shape plan UX before writing code / extract consolidate components into the design system
- Principle: polish is "subtraction + alignment", blocking issues first, touch one layer at a time.

## 8. Style entry field skeleton (write new styles following these nine sections)

① Mission philosophy ② Brand visual identity ③ Foundations (keywords/type/hex color values/spacing density)
④ Component families ⑤ Accessibility (WCAG 2.2 AA, testable)
⑥ Writing tone ⑦ Do/Don't (each Do paired with a Don't example)
⑧ Quality gates acceptance criteria ⑨ Output order conventions
Requirements: use tokens/thresholds/examples throughout, no vague adjectives; wording graded must/should; end with a QA checklist.

## 9. Anti-pattern quick reference

Multiple accent colors mixed | large areas of brand color as background | glass on glass | glass forced onto a non-blurrable background |
heavy shadow + large radius + strong gradient trio | hierarchy built by "adding borders and shadows" instead of size and whitespace |
body text outside 12–16px / line height outside 1.4–1.75 | dual CTA above the fold | raw hex inside components | hover-only feedback.

---

## 10. Panorama of 33 design styles (selection · criteria · Agent briefs)

> **Load on demand**: this section only provides the index and general judgment. Once the matching style is determined, **open only the one corresponding `styles/` family file** (last column below). Do not read all 6 family files.
> **Source**: complete distillation of the public SPICYTATER "design styles" catalog, 2026-11-12, 33/33 entries, 132 sections, 489 body passages, preserved sentence by sentence.

**Division of labor with §1–§9**: §1 shared token foundation, §2 four-style value cards, §4 closed value list handle **how to implement**; this section handles **which style to pick, whether a style holds up, and how to write the brief**. On conflict: repository facts > this section; §1 R1 accessibility red lines > any style expression; concrete color values/spacing/border radius always come from the §4 closed list, gradients always from the §1 gradient whitelist — never improvise from the style description.

### 10.0 Mode gate (read before choosing a style)

Decide the surface mode first, then pick the style family below:

```
Information density > 40% of viewport, or the main job is reading,
operating or filling forms?
  ├─ Yes → Flat (F)
  └─ No → Hero / showcase / brand narrative?
           ├─ Yes → Layered (D)
           └─ No → Flat (F)

A page may split by section: D for the Hero, F for the content body, both on
the same alignment axis (A1). prefers-reduced-motion or low-power devices → F.
Conflict order: repo conventions > R1 accessibility > A1–A5 > mode preference.
```

| Mode | Surface | Limits |
|---|---|---|
| **F — Flat** | No decorative shadows, no background gradients, hard edges, default zero card borders; hierarchy comes from scale, whitespace, axis, cut-edge order and single-accent weight | Showcase sites and documentation default here; does not revoke the §1 whitelist in other contexts |
| **D — Layered** | §2 material families and the §1 gradient whitelist are permitted, at most **one** material device per screen | Bounded by §2 Glassmorphism (1–2 surfaces, contrast ≥4.5:1, fallback) and §9 (no glass on glass); at most 2 planes + 1 cut edge |

Switching F ↔ D changes surface variables only; geometry, axis and type scale stay fixed (A2).

### 10.1 Nine iron rules (across all 33 styles, check each before shipping)

| # | Iron rule | Criterion |
|---:|---|---|
| 1 | **De-ornament test** | De-ornament test: with gradients/textures/shadows/glows/illustrations switched off, the information hierarchy and primary action still hold; otherwise it is only a skin. |
| 2 | **One primary action per screen** | One screen has only one highest-contrast primary action; multiple buttons fighting for attention means there is no hierarchy. |
| 3 | **Real content beats visual mockups** | Headlines, dates, prices, statuses, values, errors and CTAs must be real readable text, never an empty shell poster. |
| 4 | **Narrow screens are a hard acceptance test** | Accept at 1440 / 1024 / 768 / 390 / 320px: no clipping, no crowding, no horizontal scroll; shrink ornament rather than text. |
| 5 | **Color and material carry semantics** | Color and material carry semantics; status must not be conveyed by color alone — pair it with text/icon/structural cues. |
| 6 | **Hierarchy comes from structure, not container count** | Hierarchy comes from structure, not container count; do not wrap all content in same-sized rounded cards. |
| 7 | **Readability, focus and accessibility are structure** | Keyboard focus, accessible names, text zoom and reduced motion are structure, not patches applied after the visuals are done. |
| 8 | **The same style must be re-composed per business** | The same style used for a different business must be re-composed; do not reuse one card with swapped copy. |
| 9 | **Motion explains state changes** | Motion explains state changes; with reduced motion the complete result remains, no meaningless bounce or flicker. |

### 10.2 Six-family matrix and family files

| Family | Members | When to choose it | Typical risks | Family file |
|---|---|---|---|---|
| **A Materials and depth** (6) | Claymorphism, Frutiger Aero, Y2K, Glassmorphism, Neumorphism, Skeuomorphism | When closeness that feels touchable / enterable must be built from surface, light, volume and translucent layering | Material overpowers text contrast; every module becomes the same soft card | [styles/01-materials.md](styles/01-materials.md) |
| **B Art movements and era memory** (7) | Art Deco, Bauhaus, Futurism, Maximalism, Memphis, Pixel Art, Wabi-sabi | When the brand needs strong era recognition, cultural character or a world view | Turns into a retro filter / random ornament wall; geometry and pattern do not explain information | [styles/02-movements.md](styles/02-movements.md) |
| **C Typographic and color order** (8) | Minimalism, Swiss Style, Dark UI, Editorial, Flat Design, High Contrast UI, Monochrome, Neo-Brutalism | When information density is high and a scannable, predictable, low-noise reading order is needed | Restraint turns into deletion; colorful blocks or black-and-white posters replace hierarchy | [styles/03-typography.md](styles/03-typography.md) |
| **D Handcraft and narrative expression** (3) | Playful Illustration, Hand-drawn UI, Organic Design | When human warmth, material story, and visuals that help explain are needed | Illustrations / textures float outside the business; handwriting hurts long-form Chinese text | [styles/04-handcrafted.md](styles/04-handcrafted.md) |
| **E Platform design systems** (4) | Material Design, Fluent Design, Notion Style, Apple HIG | When building cross-page, cross-device product interfaces that need predictable controls and consistent semantics | Copying only radius / shadow / transparency while losing navigation, hierarchy, feedback and accessibility | [styles/05-systems.md](styles/05-systems.md) |
| **F Page / business paradigms** (5) | Bento Grid, SaaS Marketing Site, B2B Corporate Site, DTC E-commerce, Terminal Aesthetic | When the need is essentially the information architecture and decision path of a page type, not just visuals | Turns into a brand poster; missing evidence chain, conversion path or working state | [styles/06-page-patterns.md](styles/06-page-patterns.md) |

### 10.3 Easily-confused groups quick reference

| Group | Key distinction |
|---|---|
| **The four pseudo-realism siblings + Material Design** | Neumorphism = same-color raised/inset; Claymorphism = colorful soft volume + inner and outer shadow; Glassmorphism = translucency + background see-through + fine edges; Skeuomorphism = borrowing a concrete real-world object and its operating model. Material Design is not pseudo-realism; it talks about "paper layers with thickness + action causality". |
| **The four kinds of restraint** | Minimalism = reduce visual weight, keep one primary action; Monochrome = limit the color steps, content may be complex; Swiss Style = grid + sans-serif + asymmetry; Flat Design = two-dimensional solid color, an explicit rejection of fake depth. |
| **The three dark variants** | Dark UI = a work environment for long reading in low light; Futurism = spatial / signal / temporal relationships; Terminal Aesthetic = a traceable process of command → output → status → next step. |
| **The two high-contrast variants** | High Contrast UI = identifiable semantic roles + accessibility, dark mode not required; Neo-Brutalism = recognizability built from paper, hard edges and misalignment. |
| **The four platform systems** | Material = elevation + FAB + motion causality; Fluent = cross-device familiarity + navigation + command bar; Apple HIG = predictable controls + accessibility semantics; Notion = page / block / view, where structure itself is navigation. |
| **Page paradigms** | Bento Grid = homepage module size and priority; SaaS site = value → product evidence → conversion; B2B = multiple roles, long decisions, evidence chain; DTC = story → purchase → post-purchase repeat relationship; Terminal = operable working state. |

### 10.4 Universal Agent prompt formula

```
Please build a complete page with real Chinese copy in the [style name] style:
1. First define a real page task/context (for example A, B or C), not just a visual mockup;
2. Use [the style's core visual means] to organize the headline, content relationships and main entry points;
3. Color and material: [the style's key color / material rules];
4. Do not [the style's 2–3 most common mistakes];
5. Must keep real headlines, body text, statuses, values and the primary action,
   so the user recognizes the scenario at first glance and finds the next step at the second;
6. Check 1440 / 1024 / 768 / 390 / 320px: headings and key details are not clipped,
   not crowded, and produce no horizontal scroll; shrink the ornament boundaries rather than compressing text;
7. Acceptance: the information hierarchy still holds with ornament removed (if needed add checks for
   color off / text zoom / keyboard focus / reduced motion).
```

Item 4 (explicitly writing "what not to do") and item 6 (concrete breakpoints) are the most easily missed. When you need a style's exact wording, open the `② For the Agent` section of the corresponding family file and use it directly.

### 10.5 Index of 33 styles

| # | Style | slug | Family | One-line definition | Family file |
|---:|---|---|---|---|---|
| 1 | Art Deco | `art-deco` | B | Uses symmetrical geometry, stepped lines, metallic texture and high-contrast color to organize space, luxury and order into a recognizable visual ritual. | [styles/02-movements.md](styles/02-movements.md) |
| 2 | Bento Grid | `bento-grid` | F | Uses unified tracks, column-spanning primary cards and information blocks of varying density to organize a complex homepage into a module grid that can be scanned at a glance. | [styles/06-page-patterns.md](styles/06-page-patterns.md) |
| 3 | Claymorphism | `claymorphism` | A | Uses soft volume, low-contrast surfaces and inner/outer shadows to make real information feel layered like touchable clay modules, while keeping clear reading and operating paths. | [styles/01-materials.md](styles/01-materials.md) |
| 4 | Frutiger Aero | `frutiger-aero` | A | Combines blue sky, water, grass, transparent glass and glossy spheres into an optimistic digital nature, so clear information feels as approachable as objects floating in a real environment. | [styles/01-materials.md](styles/01-materials.md) |
| 5 | Material Design | `material-design` | E | Uses physical surfaces, layered shadows, grid spacing and explicit action feedback to organize the digital interface into a set of material spaces that can be understood and operated. | [styles/05-systems.md](styles/05-systems.md) |
| 6 | Minimalism | `minimalism` | C | Uses whitespace, clear hierarchy and a small number of accent colors to make content and actions the protagonist of the page. | [styles/03-typography.md](styles/03-typography.md) |
| 7 | Playful Illustration | `playful-illustration` | D | Lets illustration carry explanation, guidance and emotional rhythm, turning complex tasks into a visual story that can be understood, remembered and completed. | [styles/04-handcrafted.md](styles/04-handcrafted.md) |
| 8 | SaaS Marketing Site | `saas-marketing-site` | F | Uses a clear product narrative, credible product evidence and an explicit conversion entry to move SaaS value from a slogan to a page experience that can be understood and tried. | [styles/06-page-patterns.md](styles/06-page-patterns.md) |
| 9 | Swiss Style | `swiss-style` | C | Uses grid, sans-serif type, asymmetric composition and restrained color to compress complex information into a clear, scannable page order. | [styles/03-typography.md](styles/03-typography.md) |
| 10 | Y2K | `y2k` | A | Folds the consumer electronics, network interfaces and future imaginings of the early millennium into a readable page language: silver materials, transparent plastic, CD sheen and bright colors all serving entry points and statuses. | [styles/01-materials.md](styles/01-materials.md) |
| 11 | B2B Corporate Site | `b2b-corporate-site` | F | Organizes complex products, industry solutions, customer evidence and contact actions around the enterprise decision path, instead of producing just a brand poster. | [styles/06-page-patterns.md](styles/06-page-patterns.md) |
| 12 | Bauhaus | `bauhaus` | B | Uses basic geometry, limited color, a clear grid and function-first structure so form directly serves content. | [styles/02-movements.md](styles/02-movements.md) |
| 13 | Dark UI | `dark-ui` | C | Uses a dark base layer, distinguishable hierarchy, restrained colored statuses and sufficient contrast so content works comfortably in low light, instead of simply inverting a white interface. | [styles/03-typography.md](styles/03-typography.md) |
| 14 | DTC E-commerce | `dtc-e-commerce` | F | The brand faces customers directly through its own online channel, placing product story, purchase experience, post-purchase relationship and first-party feedback on the same chain. | [styles/06-page-patterns.md](styles/06-page-patterns.md) |
| 15 | Editorial | `editorial` | C | Uses an editorial grid, strong headline hierarchy, image-text rhythm and whitespace to organize the page into a piece worth reading. | [styles/03-typography.md](styles/03-typography.md) |
| 16 | Flat Design | `flat-design` | C | Uses solid color, clear typography, direct graphics and a de-ornamented interface hierarchy so content and actions are the first things seen on the page. | [styles/03-typography.md](styles/03-typography.md) |
| 17 | Fluent Design | `fluent-design` | E | Uses natural navigation, calm layering, lightweight materials and adaptive layout so the interface stays familiar, focused and continuable across devices. | [styles/05-systems.md](styles/05-systems.md) |
| 18 | Futurism | `futurism` | B | Uses dark space, live signals, orbital lines and highlight colors to turn a complex system into a readable future path, instead of stacking sci-fi ornament. | [styles/02-movements.md](styles/02-movements.md) |
| 19 | Glassmorphism | `glassmorphism` | A | Uses translucency, background blur, fine edges and ambient color layering to create a light glass feel, while always keeping text, statuses and the primary action clearly visible. | [styles/01-materials.md](styles/01-materials.md) |
| 20 | Hand-drawn UI | `hand-drawn-ui` | D | Turns lines, annotations and a limited palette that look drawn on paper into a page language that is still clearly usable, instead of sticking a few doodles onto an ordinary interface. | [styles/04-handcrafted.md](styles/04-handcrafted.md) |
| 21 | High Contrast UI | `high-contrast-ui` | C | Uses clear semantic colors, boundaries, hierarchy and text relationships so important information can be seen, understood and operated in any environment. | [styles/03-typography.md](styles/03-typography.md) |
| 22 | Maximalism | `maximalism` | B | Uses high-density color, pattern, material, type and imagery to build a rule-governed richness, so the page forms a strong memory point first and then organizes information and action clearly. | [styles/02-movements.md](styles/02-movements.md) |
| 23 | Memphis | `memphis` | B | Uses bold color blocks, geometric shapes, decorative patterns and intentionally irregular combinations to turn the page from a functional container into a visual object with a story. | [styles/02-movements.md](styles/02-movements.md) |
| 24 | Monochrome | `monochrome` | C | Uses the light and dark of a single color scale, whitespace and order to establish a clear visual focus. | [styles/03-typography.md](styles/03-typography.md) |
| 25 | Neo-Brutalism | `neo-brutalism` | C | Uses raw structure, hard edges and a direct information hierarchy so the page no longer hides behind ornament. | [styles/03-typography.md](styles/03-typography.md) |
| 26 | Neumorphism | `neumorphism` | A | Uses same-color surfaces, soft light and shade and a slight raised/inset feel to create tactility, while text, statuses and operating boundaries must stay recognizable. | [styles/01-materials.md](styles/01-materials.md) |
| 27 | Notion Style | `notion-style` | E | Uses pages, blocks, hierarchy and switchable data views to organize complex content, so the workspace feels like a thinking canvas that can keep being edited. | [styles/05-systems.md](styles/05-systems.md) |
| 28 | Organic Design | `organic-design` | D | Lets natural materials, soft curves, real provenance and a soothing rhythm organize the page together, instead of just adding green and decorative shapes to an interface. | [styles/04-handcrafted.md](styles/04-handcrafted.md) |
| 29 | Pixel Art | `pixel-art` | B | Uses a limited palette, crisp pixels, blocky boundaries and frame-by-frame states to make the page a readable low-resolution world, instead of adding a mosaic filter to an ordinary interface. | [styles/02-movements.md](styles/02-movements.md) |
| 30 | Skeuomorphism | `skeuomorphism` | A | Borrows the material, shape and operating hints of real objects so unfamiliar digital functions first gain a familiar entry point. | [styles/01-materials.md](styles/01-materials.md) |
| 31 | Terminal Aesthetic | `terminal-aesthetic` | F | Uses monospace type, command prompts, log statuses and restrained high-contrast color to organize the page into a working surface as direct, readable and operable as a terminal. | [styles/06-page-patterns.md](styles/06-page-patterns.md) |
| 32 | Wabi-sabi | `wabi-sabi` | B | Uses natural materials, restrained color, whitespace and traces of imperfection to express a quiet, authentic page character, instead of mistaking blank space for content. | [styles/02-movements.md](styles/02-movements.md) |
| 33 | Apple HIG | `apple-hig` | E | Uses clear hierarchy, restrained whitespace, system navigation, predictable controls and accessibility semantics so the interface feels familiar, reliable and easy to understand before the user acts. | [styles/05-systems.md](styles/05-systems.md) |

### 10.6 Usage flow

1. User names a style → locate the slug and family file directly from the table above.
2. User only describes a vibe (premium / warm / techy but approachable) → choose the family per §10.2 first, then compare "applicable context" in the family file.
3. A style proposal must contain four items: why choose it, visual rules, explicit prohibitions, acceptance criteria.
4. Reviewing an existing implementation → check it item by item against the §10.1 nine iron rules + that style's "② For the Agent" dos and don'ts.
5. A single task opens at most `design-styles.md` + **1** family file; a second one is allowed only for cross-family comparison, and must be explained in **Task Analysis**.
