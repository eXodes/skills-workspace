# Card refactor

Saved to `outputs/component.html`.

## Too many borders: significant
**Where:** a 2px outer border, 2px header rule, 1px dividers between body, author, meta and footer, a left rule on the paragraph, outlined tags and avatar.
**Why it matters:** Nine lines chop the card into strips and every section competes. Borders are the first tool people reach for, rarely the best one.
**Fix:** All borders and dividers removed. Separation comes from three other tools:
- **Shadow:** a soft two-part shadow lifts the card off the grey page.
- **Background:** white card on a light cool-grey page. Tags use a filled pill, not an outline.
- **Spacing:** grouping by proximity. 8px under the title, 20px before the author, 16px before tags, 24px before the action. Related items sit closer than unrelated ones.

## Decorative accents and grey header band: moderate
**Where:** the red `border-left` on the title, the `#eee` header background.
**Why it matters:** The pure-red bar implies an error, and the band makes the header feel like a separate widget.
**Fix:** Header band and accent bar removed. The title is 18px/600 near-black navy, and the hierarchy does the work. Color comes in through one accent only, in the button.

## Flat text hierarchy and opacity-based contrast: significant
**Where:** every text node 14px/400 black, with `opacity .5/.6` for de-emphasis (about 3-4:1, fails AA).
**Fix:** Title 18px/600, body 14px in solid grey `hsl(220,10%,38%)` (about 7:1), author name 600 weight in dark with the timestamp in grey. Tags are 12px/600 labels. Sizes come from a scale (12/14/18).

## Smaller details
- Padding 12px to 24px, cards use `max-width: 360px` and `width: 100%` instead of a fixed 320px.
- The square grey avatar becomes a 32px circle with a faint inset ring, the way avatars are usually bounded.
- "View Details" is a tinted secondary button (blue text on `blue-100`), which is enough emphasis for one action and avoids another outlined box.
- Palette is HSL and cool-tinted, which matches the blue accent.

## Reference files read
- `SKILL.md`
- `references/finishing-touches.md`
- `references/layout-spacing.md`
- `references/visual-hierarchy.md`
