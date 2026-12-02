# Stat card refactor

Saved to `outputs/component.html`.

## Flat hierarchy, everything 14px/400: significant
**Where:** title, value, change, meta.
**Why it matters:** The one number users came for competes with its label and footnotes.
**Fix:** The value is now the primary element: 36px, weight 700, tight line-height (1.1), slight negative letter-spacing, `tabular-nums`. The title is demoted to a label: 12px, 600, grey, uppercase with `letter-spacing: 0.05em` (all-caps needs extra spacing). The "vs last month" meta is secondary grey at 14px. Hierarchy comes from size, weight and color together, not size alone.

## Rainbow gradient, purple border, 2px black rule: significant
**Where:** `.card` background, border and `.card-title` underline.
**Why it matters:** Decoration fights the data, and text on a three-hue gradient cannot hold consistent contrast.
**Fix:** White card on a very light cool-grey page (flat depth: white on grey reads as raised), 12px radius, and a two-part shadow (ambient plus direct) for subtle elevation. No border and no title underline. White space does the separating.

## Wrong semantics on the change figure: moderate
**Where:** `.card-change`, pure `#FF0000` for a positive change.
**Why it matters:** Red on an increase signals a problem. It is also fully saturated.
**Fix:** A success-green pill: `hsl(150,70%,20%)` text on a `hsl(145,55%,91%)` tint, about 9:1 contrast. The arrow and the percentage carry meaning too, so it does not depend on color alone. The pill and "vs last month" are baseline-aligned in a flex row.

## Low-contrast meta text: moderate
**Where:** `.card-meta`, `opacity: .4` on black (about 2.7:1, fails AA).
**Fix:** Solid `hsl(220,10%,38%)` (about 7:1). De-emphasis done with a lighter color, not opacity.

## Spacing: moderate
**Fix:** Padding 10px to 24px, with a 4/8-based scale (8, 12, 24). Width 200px to 280px so a 36px value has room. Greys are cool-tinted to match the palette.

## Reference files read
- `SKILL.md`
- `references/visual-hierarchy.md`
- `references/typography.md`
- `references/color.md`
- `references/depth-and-imagery.md`
