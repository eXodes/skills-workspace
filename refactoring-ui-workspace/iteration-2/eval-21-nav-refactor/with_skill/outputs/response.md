# Navigation refactor

Saved to `outputs/component.html`.

## Border overload: significant
**Where:** 3px black bottom border, 2px black rule after the logo, a 1px black rule after every nav item, 2px black outline on Upgrade.
**Why it matters:** Black lines cut the bar into boxes and feel heavy and dated.
**Fix:** All dividers removed. The bar is white with a hairline two-part shadow (fewer-borders principle), and spacing (4px gaps, 12px item padding, 32px logo gap) separates the groups instead.

## Active state relies on color alone: significant
**Where:** `.nav-item.active a` changes only to `#0000FF`.
**Why it matters:** Color-only cues are weak, especially for colorblind users, and the hierarchy between pages is flat (all 14px/400).
**Fix:** Active item gets three signals: darker text, weight 600, and a 2px blue accent underline in tab style. Inactive items are muted grey at weight 500, which makes the active one stand out by de-emphasizing the others. `aria-current="page"` added for assistive tech. Hover shows a faint underline, which stays clear of the active style.

## Logo has no personality: moderate
**Where:** `.nav-logo`, 14px/400 plain text.
**Fix:** 18px/800 with `letter-spacing: -0.02em` (tight tracking on display text) and a small gradient mark in the brand blue, added with a CSS `::before`, so no extra asset is needed. This is the only strong brand moment in the bar.

## The Upgrade CTA is just another boxed link: moderate
**Where:** `.cta`.
**Fix:** A solid blue pill-ish button (8px radius, 600 weight, white text, about 7:1) pushed to the right with `margin-left: auto`. It is the single primary action. Other items are plain text, so there is a clear primary/tertiary split.

## Smaller fixes
- Page heading goes from 14px/400 to 30px/700 with 1.2 leading; subtitle is solid grey `hsl(220,10%,38%)` instead of `opacity: .5` (which fell below AA).
- Content is centered with a 1120px max-width, so the bar and page align on wide screens.
- 60px bar height with 14px labels and focus-visible rings.
- Palette is HSL with cool-tinted greys, system font stack, no pure black.

## Reference files read
- `SKILL.md`
- `references/visual-hierarchy.md`
- `references/finishing-touches.md`
- `references/typography.md`
- `references/color.md`
