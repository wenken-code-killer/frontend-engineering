# Chart refinement (on demand)

> Load **only** when the task involves data visualisation. This file replaces
> `design-styles.md` §1–§9 for chart styling — never stack both in one task.
> Shared constraints still apply: §4 closed value list, §1 gradient whitelist,
> R1 accessibility, A1–A5 alignment, R5 (no emoji substitutes), §3 copy rules.

## Shared rules

- One primary series colour from §4; supporting series use opacity or lightness steps of that single colour, not a second accent. Semantic status colours stay desaturated.
- Values, axis ticks and tooltips use tabular numerals (A4). Grid lines are faint or omitted; never draw a closed frame around the plot.
- Legends use `6–8px` solid dots matched to the series colour instead of icons or emoji.
- Never let a chart become a decorative hero: label real units, ranges and time periods.

## Bar / stacked bar

- Prefer slim bars or segmented stacks over a single thick rounded column.
- Express capacity or target as a lighter opacity step or a diagonal hatch texture of the same hue, so layers read without a second colour.
- Keep top corners to a small radius from §4; leave even gaps between bars.
- Reference lines, when needed, are faint horizontal dashes only.

## Line / area

- Use a smooth monotone curve (no sharp polygonal corners), thin stroke.
- Hide ordinary data points by default; show a single outlined focus point plus a `1px` vertical crosshair at the active position only.
- Fill beneath the curve with very low opacity; if a gradient is used, it must come from the §1 whitelist (lightness of a single hue, value range only), otherwise use a flat translucent surface.
- Tooltips follow the rules below; no per-point dots or labels cluttering the plot.

## Heatmap / activity matrix

- Use 4–5 lightness or opacity steps of one colour for the value scale.
- Weak or empty cells take a light hatch or a neutral surface so the focal region stands out.
- Cell corners and gaps come from §4; axis labels are low-contrast and abbreviated.

## Tooltip

- Show only: time dimension, colour-dot series label, and the primary value in tabular numerals.
- Zero decorative emoji, zero exclamation marks, zero promotional copy.
- Reserve its space so hover does not shift neighbouring geometry (A2).

## Acceptance

- [ ] One primary colour with lightness/opacity steps; no competing accents
- [ ] All values and axis ticks use tabular numerals (A4)
- [ ] Bar corners and gaps from §4; no heavy grid frame
- [ ] Curves smooth with a single active focus point and crosshair
- [ ] Heatmap uses one hue across 4–5 steps, empty cells de-emphasised
- [ ] Tooltip has zero emoji and causes zero layout shift (A2, R5)
