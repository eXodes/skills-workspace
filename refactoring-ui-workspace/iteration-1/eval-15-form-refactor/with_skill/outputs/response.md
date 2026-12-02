# Login form refactor

Saved as `component.html` next to this file.

## Color: garish, fully saturated — significant
**Where:** `#0000FF` button and links, `#FF0000` error, pure black everywhere, 2px black borders.
**Why it matters:** Pure primaries vibrate and look unfinished; hex values also hide the relationships between shades.
**Fix:** Moved to an HSL palette with a fixed hue family: cool greys (`hsl(220, 9%, 46%)` to `hsl(222, 25%, 12%)`), a softer primary blue (`hsl(224, 76%, 48%)`, hover `hsl(226, 71%, 40%)`), and a deeper red (`hsl(0, 70%, 42%)`) for errors. Cool greys match the cool blue. Borders went from 2px black to 1px `hsl(220, 13%, 81%)`.

## Visual hierarchy / typography: flat — significant
**Where:** `h1`, labels, inputs, and helper text were all 14px at weight 400.
**Why it matters:** When everything is the same size and weight, nothing is the entry point.
**Fix:** Used a type scale (13 / 14 / 16 / 24). The heading is 24px/700 with line-height 1.2 and slight negative letter-spacing. Labels are 14px/600 in a dark grey. Button text is 16px/600. Inputs are 16px, which also prevents iOS zoom. The system font stack replaces bare `Arial`.

## Helper text readability — significant
**Where:** `.helper` used black at `opacity: 0.4`.
**Why it matters:** That is about 2.5:1 contrast and fails WCAG AA (4.5:1). It also reads muddy.
**Fix:** De-emphasize with a real grey (`hsl(220, 9%, 46%)`, about 4.8:1 on white) instead of opacity, and drop it to 13px. Small plus light is only safe if the grey passes contrast. The error text is a darker red with weight 500 and is tied to its input via `aria-describedby`, and the input gets a red border, so the error is not shown by color alone.

## Spacing — moderate
**Where:** 15px padding, 8px between fields, 3px input padding.
**Why it matters:** The form was cramped, and label-to-input spacing equaled group-to-group spacing, so grouping was ambiguous.
**Fix:** 40px container padding, 6px label-to-input gap, 20px between field groups, 10px/12px input padding, 12px button padding. Wrapped each label/input/message in a `.field` and bound labels with `for`/`id`. Spacing values come from the 4/8 scale.

## Depth and finishing — minor
**Where:** 2px black box border on a grey page.
**Fix:** Replaced the border with a white card, 12px radius, and a two-part shadow (fewer-borders principle). Inputs have a subtle inset shadow and a focus ring, the button a top highlight plus soft shadow. The card uses `max-width: 400px; width: 100%` instead of a fixed 300px. The footer is centered and secondary links are de-emphasized.

## Reference files read
- `references/visual-hierarchy.md`
- `references/typography.md`
- `references/color.md`
- `references/layout-spacing.md`
- `references/depth-and-imagery.md`
- `references/finishing-touches.md`
