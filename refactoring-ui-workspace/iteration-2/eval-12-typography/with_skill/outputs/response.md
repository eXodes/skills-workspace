# Typography system

Deliverable: `typography.html` (single self-contained file, same folder). It defines the system as CSS custom properties and demonstrates it on a realistic article.

## System

- **Fixed type scale** (12 / 14 / 16 / 18 / 20 / 24 / 30 / 36 / 48px) as `--text-*` variables. No one-off sizes like 17px or 22px.
- **Font:** Inter with a system-UI fallback stack. Weights 400, 500, 600, 700.
- **h1 / h2 / h3:** 48px / 700, 36px / 700, 24px / 600. Large headings use tight line-height (1.15) and slight negative tracking (-0.02em and -0.01em); the smaller h3 gets 1.3 and none.
- **Body:** 16px, line-height 1.6, `max-width: 65ch` (about 65 characters per line). Lead paragraph is 18px with 1.7 line-height. Wider lines get more leading.
- **Caption:** 12px, 1.5 line-height, tertiary grey.
- **Label / eyebrow:** 12px, 600, uppercase, `letter-spacing: 0.05em` (all-caps needs extra tracking).
- **Hierarchy through color, not just size.** Three text colors: primary (headings, `strong`), secondary (body, about 7:1 on the page background), tertiary (captions, metadata, about 5:1). Secondary text is made lighter, not tinier.
- **Baseline alignment** in the byline row (`align-items: baseline`).
- **Left-aligned** text throughout; links are brand blue with underline offset.
- **Spacing:** headings sit closer to their paragraph (12px) than to the previous section (40 to 64px), so grouping is unambiguous.
- A type-scale table at the bottom documents the system, with the label style applied to its headers.

## Reference files read

- `references/typography.md`
- `references/visual-hierarchy.md`
- `references/layout-spacing.md`
