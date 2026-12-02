# Dashboard stat card

File: `stat-card.html` (self-contained HTML and CSS, in this folder).

## Design decisions

## Visual hierarchy: label is tertiary, value is primary
**Where:** label, value, change badge
**Why it matters:** One glance should land on the number.
**Fix applied:** Value is 36px / 700 / dark (`#111827`). Label is 14px / 500 in grey (`#6b7280`). I de-emphasized with color and weight, not by shrinking text below 14px.

## Baseline alignment
**Where:** value and change badge row
**Fix applied:** `align-items: baseline` so the big number and the small badge sit on one line, not centered at different heights.

## Semantic color, not color alone
**Where:** +8.2% indicator
**Fix applied:** Green-800 on green-100 (about 7:1 contrast, passes WCAG AA). An up-arrow icon plus the screen-reader-only "Up" text carry the meaning, so it does not depend on green alone. The badge is a pill, so the delta reads as a status, not a second headline.

## Type and spacing
- Large numeric text gets tight line-height (1.1) and slight negative letter-spacing (-0.02em). `tabular-nums` keeps digits aligned when values change.
- Spacing comes from a 4/8/16/24 scale. 24px card padding gives the content room.
- The label is the only label. The value format ($, %) is self-explanatory, so no "Value:" or "Change:" labels (labels are a last resort).

## Depth
A soft two-part shadow (small, tight plus a faint ambient) lifts the card off the `#f9fafb` page. No border is needed. The divider above the comparison line is a light grey hairline, so it does not compete with the content.

## Skipped
Sparkline and dark mode. Add them if the card is for a real dashboard with trend data.

---
Reference files read: `references/visual-hierarchy.md`, `references/typography.md`.
