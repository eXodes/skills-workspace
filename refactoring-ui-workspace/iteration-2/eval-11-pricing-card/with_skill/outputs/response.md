# Pro pricing card

Deliverable: `pricing-card.html` (single self-contained file, same folder).

## Design decisions

- **Price is the hero.** "$49" is 48px / 700 with tight tracking; "/month" is 16px grey-500 and sits on the same baseline (`align-items: baseline`), so it reads as one unit. No "Price:" label, because the data is the content.
- **Plan name is secondary.** "Pro" is 14px, 600, uppercase, with `letter-spacing: 0.05em` (all-caps needs extra tracking), in brand blue.
- **Supercharged list.** Default bullets are replaced by blue-100 circles holding an SVG check, and the five items are spaced 12px apart for scanning.
- **Single primary action.** "Get Started" is a full-width solid blue button (48px tall, white on blue-600 above 4.5:1) with a raised highlight and hover / focus states. It is the only filled element in the card.
- **Accent border, not a heavy fill.** A 4px blue top border brings in the brand color without a solid block.
- **Depth.** A white card on tinted grey with the large two-part shadow, since it is a floating, prominent element. One light divider separates price from features; no other borders.
- **Spacing and type scales.** Spacing 4/8/12/16/24/32; type 14/16/48. 32px card padding, `max-width: 360px`.
- **Grouping.** Price, tagline and name sit close together; there is 32px before the feature list and again before the CTA.

## Reference files read

- `references/visual-hierarchy.md`
- `references/typography.md`
- `references/layout-spacing.md`
- `references/depth-and-imagery.md`
- `references/finishing-touches.md`
- `references/color.md`
