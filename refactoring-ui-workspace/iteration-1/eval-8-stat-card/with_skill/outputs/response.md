# Stat card

Deliverable: `stat-card.html` (single file, embedded CSS).

## Design decisions

- **Hierarchy through de-emphasis.** The value ($12,450) is the primary element: 36px, weight 700, near-black. The label ("Monthly Revenue") is secondary: 14px, weight 500, grey. No "Label:" prefix, and the number stands alone.
- **Color hierarchy, not tiny text.** Supporting text ("vs last month") stays 14px and drops to grey (`hsl(220, 9%, 42%)`, about 5.6:1 on white), so it is lighter but still readable.
- **Balanced icon weight.** The trend icon sits at 60% opacity so it does not out-weigh the label.
- **Color is not the only signal.** The change indicator is green plus an up-arrow icon plus the "+" sign plus screen-reader text. Dark green (`green-800`) on a light green tint (`green-50`) keeps contrast above 7:1.
- **Spacing scale.** Only 4, 8, 12, 16, 24 and 48px values are used. Related items sit tighter (label to value 12px, value to footer 16px). Card padding is a generous 24px.
- **Baseline alignment and tabular numbers.** The footer row uses `align-items: baseline`. `font-variant-numeric: tabular-nums` keeps digits aligned when cards stack in a grid.
- **Depth and borders.** A two-part small shadow replaces a border. A 4px blue top accent border adds brand color without a heavy fill. The white card sits on a tinted grey page (flat depth).
- **Tight tracking on large numerals.** `letter-spacing: -0.02em` on the 36px value only, not on small text.
- **Sizing.** `max-width: 320px` with `width: 100%`, not a fluid fraction.

## Reference files read
- `references/visual-hierarchy.md`
- `references/layout-spacing.md`
- `references/typography.md`
- `references/color.md`
- `references/depth-and-imagery.md`
- `references/finishing-touches.md`
