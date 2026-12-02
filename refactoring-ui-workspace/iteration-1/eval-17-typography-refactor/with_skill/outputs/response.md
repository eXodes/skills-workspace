# Article typography refactor

Saved as `component.html` next to this file.

## Type scale and weight — significant
**Where:** `h1`, `h2`, `h3`, `p`, `.meta`, `.tag` were all 14px / weight 400.
**Why it matters:** Without size or weight steps, headings are indistinguishable from body text and nobody can scan the article.
**Fix:** Used values from a modular scale only: h1 36px/800, h2 24px/700, h3 20px/600, body 16px/400, meta 14px, tags 12px. Size, weight and color work together instead of size alone. Headings also use the darkest grey and body a softer one (secondary level), so hierarchy is not only size.

## Line-height — significant
**Where:** `body { line-height: 1.0 }`, inherited by everything.
**Why it matters:** At 1.0 lines touch; reading body text this way is exhausting.
**Fix:** Line-height is proportional to size: 1.6 for body, 1.15 for the 36px h1, 1.25 for h2, 1.3 for h3 (large text needs less).

## Line length — significant
**Where:** `article { max-width: 1200px }` gave about 150+ characters per line.
**Why it matters:** The eye loses its place returning to the next line above roughly 75 characters.
**Fix:** `article` is `max-width: 680px` and centered, with `p { max-width: 65ch }`, landing in the 45 to 75 character range.

## Spacing — moderate
**Where:** 4 to 8px margins everywhere, so headings floated equally between paragraphs.
**Why it matters:** Ambiguous spacing hides which heading owns which paragraph.
**Fix:** Heading margin is larger above than below (h2 48px above / 12px below; h3 32px / 8px) so each heading groups with the text after it. Paragraphs have 16px bottom margin and the body has 48px/24px padding.

## Color and finishing — minor
**Where:** Pure `#000000` text, `opacity: 0.5` meta, 1px black-bordered tags.
**Fix:** Cool-grey HSL palette. The meta line uses `hsl(220, 9%, 46%)` (about 4.8:1 on white) instead of opacity. Tags became pill chips: 12px uppercase with `letter-spacing: 0.05em` (all-caps needs tracking), grey fill, no border, using flex `gap` rather than margin hacks. The system font stack replaces bare Arial.

## Reference files read
- `references/typography.md`
- `references/visual-hierarchy.md`
- `references/layout-spacing.md`
- `references/color.md`
- `references/finishing-touches.md`
