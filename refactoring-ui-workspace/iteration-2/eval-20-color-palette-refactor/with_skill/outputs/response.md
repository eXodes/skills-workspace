# Color system refactor

Saved to `outputs/component.html`.

## Fully saturated hex colors: significant
**Where:** `--primary #0000FF`, `--success #00FF00`, `--warning #FFFF00`, `--danger #FF0000`, `--info #00FFFF`.
**Why it matters:** 100% saturation vibrates against white and looks like a default, not a brand. Each color is also a single value, so there is nothing to use for backgrounds, borders or hover.
**Fix:** Moved to HSL and defined shades up front, in place of five loose hex values. Each semantic color gets a lightness ladder (tint 50, fill 100, accent 500, solid 600/700, text 800) with the hue fixed. Saturation is lowered for darks and raised for lighter tints so they do not go grey. Greys use hue ~220 so they match the blue.

## Unreadable text pairs: significant
**Where:** white on `#0000FF` (fine), black on `#8888FF` / `#88FF88` / `#FF8888` alerts (garish and muddy), white on `#FF0000`, and `#000` on `#00FFFF` / `#FFFF00`.
**Why it matters:** Neon backgrounds ignore perceptual lightness. Pure yellow and cyan look far lighter than blue at the same HSL lightness.
**Fix:** Tinted-surface pattern: 50/100 tint background with a dark 800 text from the same hue. Badges and alerts all reach roughly 8-11:1. Solid buttons use 600 shades with white text (about 6-8:1). Warning badge is amber, a darker brown-gold text on cream, not black on yellow.

## Color is the only signal: moderate
**Where:** alerts distinguished only by hue.
**Fix:** Each alert gets a glyph (i, check, !) plus `role` attributes, so meaning does not depend on color alone.

## Heavy decoration: moderate
**Where:** 2px dark borders on every badge and button, `border-left` on alerts.
**Fix:** The dark outlines are gone. Badges become tinted pills (12px/600), buttons get a soft shadow and 8px radius, and alerts keep only a 4px accent border (a thin accent stripe is lighter than a full colored block). Added hover states from the next-darker shade and a focus ring. Font weight rises to 600 for badges and buttons. System font replaces `Arial`.

## Reference files read
- `SKILL.md`
- `references/color.md`
- `references/visual-hierarchy.md`
- `references/finishing-touches.md`
