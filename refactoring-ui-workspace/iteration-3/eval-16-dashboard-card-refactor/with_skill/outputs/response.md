# Stat card refactor

Saved to `component.html` in this folder.

## Flat hierarchy: significant
**Where:** `.card-title`, `.card-value`, `.card-change`, `.card-meta`
**Why it matters:** All four lines were 14px/400, so the revenue figure, the one thing a reader wants, had the same weight as the label.
**Fix:**
- Value: 36px/700 in near-black, tight line-height (1.1), -0.02em tracking, tabular numerals.
- Title: demoted to a 14px/500 grey label, with no uppercase and no underline. This is "emphasize by de-emphasizing."
- Change and meta: both 14px, told apart by weight and color.

Hierarchy now comes from size, weight and color together.

## Garish background and border: significant
**Where:** the `.card` rainbow gradient and 3px purple border
**Why it matters:** Three competing hues behind the text hurt contrast and make the card look unreliable for financial data.
**Fix:** A flat white card on a faint cool-grey page (`hsl(220, 20%, 97%)`) reads as raised without any border. The purple border is gone. The only color left is the semantic green on the change figure. This is flat depth plus a small two-part shadow (`0 1px 3px` plus `0 1px 2px`, the extra-small and small steps of an elevation scale).

## Unreadable tertiary text and wrong semantic color: moderate
**Where:** `.card-meta` (black at 40% opacity) and `.card-change` (red)
**Why it matters:** Opacity-dimmed black gives a muddy grey that fails AA. A red up-arrow signals "bad" for a revenue increase.
**Fix:** "vs last month" uses solid `hsl(220, 9%, 46%)` (about 4.9:1 on white, passes AA). The change is now a dark green on a pale green pill (`hsl(152, 75%, 24%)` on `hsl(150, 70%, 94%)`, above 7:1), with the arrow as a second signal besides color. A visually hidden "increase" word is added for screen readers. If the change were negative, swap in a red scale and a down arrow.

## Cramped spacing: moderate
**Where:** 10px card padding, 4px gaps
**Fix:** 24px card padding, 8px between title and value, 16px before the footer. The footer uses `align-items: baseline` so the pill and the "vs last month" text sit on one baseline. Width is `max-width: 280px` instead of a fixed 200px, so the value never cramps.

## Reference files read
`references/visual-hierarchy.md`, `references/depth-and-imagery.md`, `references/color.md`
