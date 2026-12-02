# Color palette refactor

Saved: `component.html` (same folder). Markup is unchanged apart from small a11y text additions.

## Problems

**Raw RGB primaries instead of a palette (significant).** `#0000FF`, `#00FF00`, `#FF0000`, `#FFFF00`, `#00FFFF` are all 100% saturated, so every element fights for attention. There is no hierarchy between a status badge and a destructive button.

**Accent colors with no shades (significant).** Each color has one value, and the other values are guesses: `#8888FF`, `#88FF88`, `#FF8888` for alerts, and `#000033`, `#006600` for borders. The system needs a defined scale per color.

**Contrast fails (significant).**
- White on `#FF0000` is about 4.0:1, which fails AA for 14px text.
- White on `#0000FF` passes, but the vibration is harsh.
- Black on `#88FF88` passes, but the pastel neon is garish.
- Yellow and cyan fills are unreadable with white text.

**Heavy borders (moderate).** The 2px dark outlines were compensating for the garish fills. Tinted backgrounds don't need them.

**Hex, pure black text, weight 400 on everything (moderate).** Weights give no hierarchy, so I raised badges and buttons to 600.

## What I changed

- **Defined palettes up front** in `:root`, as hex values in the Tailwind-style 50-900 scale: blue (primary), green (success), amber (warning), red (danger), sky (info). The scale is not expressed as `hsl()` values.
- **Semantic aliases** (`--primary`, `--success`, `--warning`, `--danger`, `--info`) point into the scales, so components stay swappable.
- **Cool greys** (slate, hue about 215) match the blue brand. The page background is `grey-50` and text is `grey-900`, not `#000`.
- **Badges** use a 100-shade background, an 800-shade text color and a 200-shade border. Text is dark and tinted from the same hue, so contrast is about 7:1 or better.
- **Alerts** use a 50-shade background, a 900-shade text color and a 500-shade left accent border. The old saturated fills are gone.
- **Buttons** use solid 600/700 fills with white text, a darker hover state, a focus ring and a subtle shadow. Contrast is 5.0 to 5.2:1 for blue, green and red.
  - Success uses green-700, not 600, because white on green-600 is only about 3.3:1.
- **Don't rely on color alone.** Alerts gain a lead-in label or icon ("Notice:", a check mark, a warning sign) and `role="status"` or `role="alert"`. Badges and buttons already carry text labels.
- **Typography and shape.** System font stack instead of bare `Arial`, rounded corners, and pill-shaped badges.

## Not changed

Layout, copy and class names. Contrast ratios above are approximate and computed by hand, so re-check them in WebAIM before shipping.

## Reference files read

- `references/color.md`
