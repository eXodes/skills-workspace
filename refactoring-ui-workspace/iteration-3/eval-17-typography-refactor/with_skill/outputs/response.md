# Article typography refactor

Saved to `component.html` in this folder. The markup is unchanged apart from a `.tags` wrapper and `lang`/`meta` tags. The changes are CSS.

## No type scale or weight hierarchy: significant
**Where:** `h1`, `h2`, `h3`, `p`
**Why it matters:** Every level was 14px/400, so headings were indistinguishable from body and the page had no scannable structure.
**Fix:** A modular type scale with sizes only from the scale:
- `h1` 36px/700
- `h2` 24px/700
- `h3` 20px/600
- body 18px/400
- meta 14px
- tag 12px

Headings use weight as well as size (600-700), so they don't need to be huge.

## Line-height 1.0: significant
**Where:** `body`
**Why it matters:** Lines of text touching each other make paragraphs dense and hard to track.
**Fix:** Line-height is proportional to size and width. Body text is 1.7 (long-form reading), `h1` 1.15, `h2` 1.25, `h3` 1.3 (large text needs tighter leading), meta 1.4 (small text). `h1` and `h2` get slightly negative letter-spacing (-0.02em and -0.01em).

## 1200px line length: significant
**Where:** `article`
**Why it matters:** At 14px, 1200px gives well over 150 characters per line. The eye loses its place on the return sweep.
**Fix:** `max-width: 65ch`, centered, with outer padding. This is inside the 45-75 character target.

## Flat color and ambiguous spacing: moderate
**Where:** all text, `.meta`, headings margins
**Why it matters:** Black at 100% for everything gives no color hierarchy, and `opacity: 0.5` on the meta line gives a washed-out grey that fails AA. The 4-8px heading margins were also nearly the same above and below, so headings didn't visibly belong to the text below them.
**Fix:**
- Color hierarchy: headings in near-black `hsl(220, 24%, 12%)`, body in a softer dark grey, meta in solid `hsl(220, 9%, 46%)` (about 4.9:1 on white). Cool greys are used throughout.
- Spacing: more space above a heading (40px for `h2`, 32px for `h3`) than below (12px and 8px), so each heading groups with its section. Paragraphs have 20px margin.

## Tags: minor
**Where:** `.tag`
**Why it matters:** A 1px black outline with 2px padding looks like a debug border.
**Fix:** Soft grey pill with comfortable padding. They're uppercase 12px/600, so letter-spacing is raised to 0.05em for legibility.

## Reference files read
`references/typography.md`, `references/visual-hierarchy.md`
