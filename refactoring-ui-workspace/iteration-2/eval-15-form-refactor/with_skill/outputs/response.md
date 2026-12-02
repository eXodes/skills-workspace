# Login form refactor

Saved to `outputs/component.html`.

## Problems found

## Flat hierarchy: significant
**Where:** h1, labels, inputs, errors, footer (all 14px, weight 400, black).
**Why it matters:** Nothing signals what is the title, what is a label and what is supporting text.
**Fix:** Title 24px/700 with tight line-height (1.2) and slight negative letter-spacing. Labels 14px/600. Inputs 16px. Helper and footer text drop to a mid-grey (color hierarchy: primary, secondary). Sizes come from a type scale (14/16/24), no invented values.

## Garish, uncontrolled color: significant
**Where:** `#0000FF` button and links, `#FF0000` error, `#000` borders and text.
**Why it matters:** Fully saturated hex colors vibrate and feel unprofessional. There is no palette to stay consistent with.
**Fix:** Defined HSL shades up front: a cool-tinted grey scale (hue ~220, matching the blue brand), blue 500/600/700 for the button (hover and focus states), and a deep red (`hsl(0,70%,42%)`) for errors. Text is near-black navy (`hsl(222,28%,14%)`), not `#000`.

## Barely readable helper text: significant
**Where:** `.helper` used `opacity: 0.4` on black, roughly 2.7:1 contrast, which fails WCAG AA.
**Why it matters:** The text meant to help users is the hardest to read.
**Fix:** Solid `hsl(220,10%,38%)` on white, about 7:1. De-emphasis comes from a lighter color, not from low opacity or smaller size. The footer "Don't have an account?" line fixes the same problem.

## Heavy borders and cramped spacing: moderate
**Where:** 2px black container and input borders, 15px container padding, 3px input padding, 8px label gaps.
**Why it matters:** Thick black borders look dated and cramped spacing makes label-input pairs ambiguous.
**Fix:** Container uses a soft two-part shadow instead of a border, 12px radius, 32px padding. Inputs have a 1px light-grey border, 10px 12px padding and a visible focus ring. Labels sit 6px above their inputs, with 20px between fields, so grouping is clear (proximity). Spacing follows a 4/8 scale.

## Error relies on color alone: moderate
**Where:** "Email is required".
**Fix:** Added an icon, red input border, and `aria-invalid`/`aria-describedby` wiring, so the error is not conveyed by red only.

## Smaller touches
- Labels now use `for`/`id`, so clicking a label focuses the input.
- Button is a solid, full-width primary action (padding 12px 16px, 16px/600). "Forgot password?" stays a tertiary text link, and sign-up sits in a separated footer.
- Container is `max-width: 384px` and fluid, instead of a fixed 300px.

## Reference files read
- `SKILL.md`
- `references/visual-hierarchy.md`
- `references/color.md`
- `references/typography.md`
