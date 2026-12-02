# Stat card

Deliverable: `stat-card.html` (single self-contained file, same folder).

## Design decisions

- **Hierarchy via size, weight, and color.** The value is the primary element: 36px / 700, dark grey-900. The label "Monthly Revenue" is secondary: 14px / 500, grey-500. Grey is muted instead of shrinking the label further.
- **Baseline alignment.** The number and the change pill sit in a flex row with `align-items: baseline`, so the mixed sizes share a baseline rather than floating on centers.
- **Change indicator not relying on color alone.** Green pill (green-50 bg, green-700 text, about 8:1 contrast) plus an up-arrow icon plus the `+` sign.
- **Tertiary note.** "vs. last month" is 12px grey. It gives the percentage context without competing with the value.
- **Type scale and spacing scale.** Sizes 12/14/36, spacing 4/8/12/16/24 only. No in-between values.
- **Depth.** White card on a tinted grey page (`hsl(220,25%,97%)`) with a small two-part shadow, so no border is needed. Cool-tinted greys match the blue-leaning UI palette.
- **Tight tracking on the large number.** `letter-spacing: -0.02em`, plus `tabular-nums` so digits don't jitter when values update.
- **Layout.** `max-width: 320px; width: 100%`, not a fluid fraction.

## Reference files read

- `references/visual-hierarchy.md`
- `references/typography.md`
- `references/layout-spacing.md`
- `references/depth-and-imagery.md`
- `references/color.md`
