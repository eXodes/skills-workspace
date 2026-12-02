# Typography system

Deliverable: `typography.html` (single file, embedded CSS). It demonstrates h1 to h3, lead and body paragraphs, a caption, and an uppercase label, all in realistic article copy, followed by a small spec table.

## System

- **Type scale.** Defined once as custom properties (ratio about 1.25): 12 / 14 / 16 / 18 / 20 / 24 / 30 / 36px. No in-between values like 17px or 22px.
- **Font.** Inter with a system-UI fallback stack. A neutral sans, with weights 400, 500, 600, and 700 defined as tokens.
- **Headings.** h1 36px/700, h2 24px/700, h3 20px/600. The gap between levels is large enough to see. Line height is proportional to size: 1.2 for h1, 1.35 for h2 and h3. Small negative tracking (-0.02em and -0.01em) is applied on the large headings only.
- **Body.** 16px, line-height 1.6, `max-width: 65ch` (within the 45 to 75 character target). The lead paragraph is 18px with 1.7 line-height in secondary grey.
- **Caption.** 14px, tertiary grey, line-height 1.35.
- **Label.** 12px, 600 weight, uppercase with `letter-spacing: 0.06em` (all-caps needs extra tracking).
- **Color hierarchy.** Three text colors (primary, secondary, tertiary). Secondary text is made lighter, not smaller. All three pass AA on the page background (the tertiary grey is about 5.5:1).
- **Spacing.** Margins use the 8/12/16/24/32/48/64px scale. Space above a heading is larger than space below it (48 vs 12px for h2), so a heading groups with the text it introduces and is not ambiguous.
- **Alignment.** Left-aligned throughout, no justified or centered paragraphs.
- **Links.** Colored with an underline, since they sit inside body text.
- **Visual vs document hierarchy.** The label above the h1 is small and quiet visually, even though it comes first in the document.

## Reference files read
- `references/typography.md`
- `references/visual-hierarchy.md`
- `references/layout-spacing.md`
- `references/color.md`
- `references/depth-and-imagery.md`
- `references/finishing-touches.md`
