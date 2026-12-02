# Color system refactor

Saved to `component.html` in this folder. Markup is the same, plus an icon in each alert and `lang`/`role` attributes.

## Fully saturated hex colors: significant
**Where:** `:root` variables (`#0000FF`, `#00FF00`, `#FFFF00`, `#FF0000`, `#00FFFF`)
**Why it matters:** 100% saturation on every hue vibrates against white and against each other. There is also no way to derive tints, hover or text shades from a single value, which is why the original needed ad hoc `#8888FF`, `#000033` and `#006600`.
**Fix:** The palette is defined once in HSL, with a shade ladder per semantic color: light tint (50/100/200) for backgrounds and borders, a mid or dark (600/700) for solid fills and hover, and a very dark (800) for text. Saturation is pulled down to the 70-90% range. Lightness and hue are chosen per shade. The five roles are blue (primary), green (success), amber (warning), red (danger) and cyan (info). Greys are cool-tinted (hue 220) to match the blue.

## Contrast failures: significant
**Where:** `.badge-success` / `.badge-info` (black on neon), `.badge-warning` (black on `#FFFF00`), alert backgrounds like `#8888FF`
**Why it matters:** Pure primaries force black or white text and the pairing is either glaring or low-contrast. `#8888FF` behind black text is also muddy.
**Fix:**
- Use the dark-shade-on-light-tint pattern for badges and alerts. For example, `green-800` text on `green-100` and `red-800` on `red-100` are around 9:1 or better, well above AA.
- Solid buttons use mid-dark fills (600) with white text, which are 5.5:1 or better.
- The yellow warning role becomes amber with brown text (`hsl(26, 82%, 24%)`) instead of yellow, which can't be used with white text.

## Heavy borders and weights: moderate
**Where:** 2px dark borders on badges and buttons, 400 font-weight, square corners
**Fix:** Badges are pills with no border (tint fill carries them). Buttons drop the 2px borders for a small shadow, 8px radius and 600 weight. Alerts keep a 4px left accent for a clear signal, with a 1px tinted border and soft fill. The accent is a single color per alert, from the same hue family.

## Color alone carries the meaning: moderate
**Where:** alerts
**Why it matters:** Success vs error is red vs green only, which fails for red-green colorblind users.
**Fix:** Each alert gets a glyph icon (`i`, a check, `!`), and the message text already says "Success" or "Error". The icons are decorative (`aria-hidden`), with `role="alert"` or `role="status"` for assistive tech.

## Reference files read
`references/color.md`, `references/visual-hierarchy.md`
