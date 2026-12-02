# Card refactor

Saved as `component.html` next to this file.

## Fewer borders — significant
**Where:** 2px outer border, 2px header divider, 1px lines on body, author row (top and bottom), meta row (top and bottom), footer, tag outlines, avatar, and a 4px red left accent plus a 1px left rule on the paragraph.
**Why it matters:** About ten borders compete with the content and make the card feel boxed-in and dated. Several even double up, such as author-bottom against meta-top.
**Fix:** Removed every internal border. Separation now comes from three alternatives in order of preference: spacing (20px/16px/24px gaps between groups), a shadow on the card (`0 4px 6px rgba(0,0,0,0.07), 0 2px 4px rgba(0,0,0,0.06)`), and a white card on a tinted `hsl(220, 20%, 97%)` page (flat depth). Tags are filled pills, not outlined boxes. The red accent and paragraph left rule are gone: one accent, if any, belongs on the card and not on the heading.

## Visual hierarchy — significant
**Where:** Title, body, author and tags were all 14px/400, some with `opacity`.
**Why it matters:** Removing borders only works if the content itself shows structure.
**Fix:** Title is 18px/700 near-black; body 14px with line-height 1.6 in a darker grey for readability (`opacity: 0.5` was about 2.9:1 and failed AA); author name is 14px/600 with the time as lighter 13px secondary text; tags 12px. The grey header background is gone and the title simply sits at the top, since a filled header bar added weight without information.

## Spacing — moderate
**Where:** 12px padding everywhere.
**Fix:** 24px card padding. Grouping is by proximity: title and body at 12px, then 20px to the author, 16px to tags, 24px to the action.

## Finishing touches — minor
**Where:** Square grey avatar with a border, full-width outline button.
**Fix:** Round 32px avatar with an initials fallback and no border. "View Details" becomes a tinted-fill secondary button (`hsl(217, 95%, 96%)` with `hsl(224, 76%, 48%)` text, about 5:1), with hover and focus-visible states. Palette is HSL with cool greys and a single blue. System font stack replaces Arial.

## Reference files read
- `references/finishing-touches.md`
- `references/visual-hierarchy.md`
- `references/layout-spacing.md`
- `references/depth-and-imagery.md`
- `references/typography.md`
- `references/color.md`
