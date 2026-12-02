# Dashboard stat card refactor

Saved as `component.html` next to this file.

## Visual hierarchy — significant
**Where:** `.card-title`, `.card-value`, `.card-change`, `.card-meta` were all 14px, weight 400.
**Why it matters:** For a stat card the number is the point. With four identical lines, nothing leads the eye.
**Fix:** The value is now the primary element: 36px, weight 700, line-height 1.1, letter-spacing -0.02em (large display text takes tight line-height). The title becomes secondary (14px, weight 500, grey), and "vs last month" is tertiary (13px grey). The `text-transform: uppercase` on the title is gone; the label is a quiet caption, not a competing heading. Hierarchy comes from size, weight and color together.

## Color — significant
**Where:** Rainbow `linear-gradient`, 3px purple border, `#FF0000` for a positive change.
**Why it matters:** The gradient behind text gives uneven contrast and the colors have no relationship to each other. Red also signals the wrong meaning: a 12.5% increase reads as bad news.
**Fix:** White card on a tinted `hsl(220, 20%, 97%)` page, so it reads as slightly raised. Greys are cool-tinted HSL. The positive delta is a semantic success green (`hsl(142, 72%, 25%)` on a `hsl(142, 76%, 94%)` pill, about 7:1 contrast), and the arrow plus text keeps it from relying on color alone.

## Borders and depth — moderate
**Where:** 3px purple border and a 2px black underline under the title.
**Why it matters:** Heavy borders and dividers add clutter inside a tiny component.
**Fix:** Removed both. Separation comes from a small shadow (`0 1px 3px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.06)`) and a 12px radius. The title-to-value grouping is done with spacing instead of a rule.

## Spacing and alignment — moderate
**Where:** 10px padding, 4px gaps, fixed 200px width.
**Fix:** 24px padding, 8px between title and value, 16px before the footer row, `max-width: 280px` instead of a fixed width. The change pill and "vs last month" sit in one flex row with `align-items: baseline` so mixed-size text shares a baseline.

## Reference files read
- `references/visual-hierarchy.md`
- `references/typography.md`
- `references/color.md`
- `references/layout-spacing.md`
- `references/depth-and-imagery.md`
- `references/finishing-touches.md`
