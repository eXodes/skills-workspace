# Card refactor

Saved to `component.html` in this folder.

## Too many borders: significant
**Where:** card outline, header bottom, body bottom, meta top and bottom, author top and bottom, footer top, tag outlines, the paragraph's left rule
**Why it matters:** Nearly a dozen competing lines slice a small card into stacked boxes, so the content gets lost in the chrome.
**Fix:** All of them are removed. Separation now comes from three tools:
- **Shadow:** one two-part soft shadow (`0 1px 3px` plus `0 1px 2px`) on a white card over a faint grey page replaces the 2px outline.
- **Spacing:** the grouping gaps are 8px (title to body), 20px (author), 16px (tags) and 24px (action).
- **Background:** tags get a light grey fill instead of a border.

Related things are close together and unrelated things are further apart, so no lines are needed.

## Decorative header and accent border: moderate
**Where:** `.card-header` (grey fill and rule) and the red `border-left` on the title
**Why it matters:** The header band and red stripe added weight without carrying information, and the red also suggests an error.
**Fix:** The header is gone. The title is just 18px/600 near-black at the top of the card, so it leads without a container. If you want brand color in the card, a thin accent on one side only is enough, but the cleaner card didn't need one.

## Flat hierarchy and washed-out text: moderate
**Where:** title, paragraph, author line (all 14px with `opacity` 0.5-0.6 on black)
**Why it matters:** Same size and weight for everything, and opacity-dimmed black gives muddy grey that fails AA.
**Fix:** Three levels from color and weight: title near-black 18px/600, body `hsl(220, 10%, 38%)` at 14px with 1.6 line-height, timestamp solid `hsl(220, 9%, 46%)`. Sarah Chen's name is 600 weight and the time is separate and muted below it.

## Placeholder avatar: minor
**Where:** `.avatar`
**Fix:** The grey square is now a 32px circle with initials on a soft blue tint (`aria-hidden`, since the name is next to it). This avoids a fake image and gives the card its one touch of color. For real photos, use `object-fit: cover` and a 1px light ring.

## Button: minor
**Where:** "View Details"
**Fix:** Kept as a full-width secondary (outline) button, because the card is read-only and has no single primary action. It gets 8px radius, 600 weight, hover and focus-visible states.

## Reference files read
`references/finishing-touches.md`, `references/depth-and-imagery.md`, `references/visual-hierarchy.md`
