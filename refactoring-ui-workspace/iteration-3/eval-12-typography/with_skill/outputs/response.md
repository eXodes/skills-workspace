# Typography system

File: `typography.html` (self-contained HTML and CSS, in this folder). It demonstrates h1 to h3, body, lead, caption and label with realistic product-update copy, and ends with a table of the scale.

## Type scale — foundational
**Where:** `--text-xs` to `--text-4xl` custom properties
**Why it matters:** Picking sizes one pixel at a time gives you 17px and 22px next to each other, which look like mistakes.
**Fix applied:** Eight fixed sizes (12, 14, 16, 18, 20, 24, 30, 36) as variables. Nothing else is used. Headings use h1 36 / h2 24 / h3 20, body 16, caption 14, label 12.

## Hierarchy from weight and color, not just size
- Headings bold or semibold in near-black (`#111827`). Body is grey-700 (not black). Caption and label are grey-500. Supporting text gets lighter, not tiny. The smallest size is 12px and only for the all-caps label.

## Line height is proportional
| Style | Line height |
|---|---|
| h1 (large) | 1.15 |
| h2 | 1.25 |
| h3 | 1.35 |
| Body | 1.6 |
| Caption | 1.45 |

Big text gets tight leading, long-form body gets more. Headings 24px and up also get slight negative tracking (-0.01em to -0.02em).

## Letter-spacing where it belongs
The label is uppercase, so it gets `+0.05em`. Body text keeps the default spacing.

## Measure
`p { max-width: 65ch }` keeps lines in the 45 to 75 character band, even though the container is wider.

## Spacing groups headings with their text
Heading gap above is 48px (h2) or 32px (h3), below is only 8px. A heading belongs to the text under it, not the text above.

## Font choice
Inter first, with a system UI fallback stack. 400, 600, 700 weights. Neutral, built for screens. No decorative fonts.

## Other details
- Left-aligned throughout. Links are blue-700 with underline (6.4:1 on white), since this is body copy.
- The stat in the figure uses baseline-friendly large numerals with tight leading and the caption beneath in grey.

## Skipped
Responsive scale changes. On narrow screens, shrink h1 to 30px (headings should shrink more than body). Add a media query if you use this for mobile.

---
Reference files read: `references/typography.md`, `references/visual-hierarchy.md`.
