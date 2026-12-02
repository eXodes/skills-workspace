# Pro pricing card

Deliverable: `pricing-card.html` (single file, embedded CSS).

## Design decisions

- **Hierarchy.** The price is the primary element: "$49" at 48px/700 with tight tracking. "/month" is a smaller grey 16px unit, aligned to the same baseline (`align-items: baseline`) rather than centered. The plan name is 20px/700, and the tagline is 14px grey. There is no "Price:" label, because the number stands alone.
- **Color hierarchy.** Dark for the price and name, mid-grey for the tagline, period, and fine print. Nothing is made tiny to look secondary. The smallest text is the 12px fine print.
- **Spacing.** Only 4/8/12/16/24/32/40px steps. Padding inside the card is a generous 40px. Gaps separate the header block, price, features, and CTA (24 to 32px). Feature rows are 12px apart.
- **Supercharged list.** Default bullets are replaced with check icons in light-blue circles. The icons are `blue-700` on `blue-100` for contrast, and they are decorative (`aria-hidden`).
- **Accent border, not a heavy fill.** A 4px blue top border plus a "Most popular" pill that overlaps the card edge. The overlap makes the badge feel layered, with no extra shadow needed.
- **One primary action.** "Get Started" is the only solid blue button, full width. White on `blue-600` is about 6:1. It has a top highlight and a small drop shadow so it reads as raised. The "Cancel anytime" reassurance sits under it in muted 12px text.
- **Depth.** One large two-part shadow, with no outer border. A single light divider separates the price from the features, and it is the only border used.
- **Width.** `max-width: 360px; width: 100%`.
- **Cool greys, hue 220,** to match the blue brand.

## Reference files read
- `references/visual-hierarchy.md`
- `references/layout-spacing.md`
- `references/typography.md`
- `references/color.md`
- `references/depth-and-imagery.md`
- `references/finishing-touches.md`
