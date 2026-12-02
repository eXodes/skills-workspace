# Article typography refactor

Saved to `outputs/component.html`. Markup is unchanged apart from a `tags` wrapper class and `lang`/viewport meta. Everything else is CSS.

## No type scale, flat hierarchy: significant
**Where:** h1, h2, h3, p, meta, tag, all 14px/400/black.
**Why it matters:** Headings are indistinguishable from body text, so readers cannot scan.
**Fix:** Sizes taken from a modular scale: h1 36px, h2 24px, h3 20px, body 16px, meta 14px, tags 12px. Weights step down with importance: 800, 700, 600, 400. Hierarchy uses size, weight and color together.

## Line-height 1.0: significant
**Where:** `body`.
**Why it matters:** Lines touch each other, which makes reading tiring.
**Fix:** Line-height is proportional to size. Body is 1.6 and headings are 1.15 to 1.3, since large text needs less leading. The h1 also gets `letter-spacing: -0.02em` for a tighter display look.

## 1200px line length: significant
**Where:** `article`.
**Why it matters:** At 14px a 1200px column runs 170+ characters per line, far above the comfortable 45-75, so the eye loses its place.
**Fix:** `max-width: 65ch`, centered.

## Black text everywhere, opacity for de-emphasis: moderate
**Where:** all text, `.meta` at `opacity: .5`.
**Fix:** Three color levels from one cool-tinted grey scale: near-black navy for headings, softer grey for body, mid-grey for meta (`hsl(220,10%,38%)`, about 7:1 contrast, where the 50% opacity version was about 4:1 and failed AA). The scale is cool-tinted rather than pure `#000`.

## Spacing and tags: moderate
**Fix:** Vertical rhythm is on a scale (16px between paragraphs, 40px before h2, 32px before h3, 8-12px under headings). More space above a heading than below it keeps the heading attached to its section. Tags change from boxed 2px-padded outlines to soft pills (grey-100 fill, no border) with 12px uppercase text and `letter-spacing: 0.05em`, since all-caps needs extra tracking. They sit in a flex row with a `gap`, not margins.

## Font
System UI stack replaces bare `Arial`, for better screen rendering and more weights.

## Reference files read
- `SKILL.md`
- `references/typography.md`
- `references/visual-hierarchy.md`
