# Nav refactor

Saved to `component.html`. Fixes below, highest impact first.

## Fewer borders — significant
**Where:** 3px black bottom border, 2px logo divider, 1px black divider on every item, bordered CTA.
**Why it matters:** Borders everywhere make the bar rigid and noisy. Nothing stands out because everything is outlined.
**Fix:** Removed all of them. The bar is white on a faintly tinted page (`#f8fafc`) with a two-layer soft shadow (`0 1px 2px` + `0 1px 3px`, low opacity) for separation. Spacing now separates the items (4px gaps, 12px side padding).

## Font weight hierarchy — significant
**Where:** Every nav item, weight 400, all `#000`.
**Why it matters:** With no weight or color difference, the eye has no entry point.
- Inactive items: weight 500, slate-600 `#475569` (secondary color level, still above WCAG AA on white).
- Active item: weight 600, dark indigo `#4338ca`.
- Hover: darkens to `#0f172a`.

## Active state — significant
**Where:** `.nav-item.active`.
**Why it matters:** A color change alone fails users who can't distinguish hues, and blue `#0000FF` is harsh.
**Fix:** The active item now has three cues: color, heavier weight, and a 3px indigo accent bar along the bottom edge of the nav (tab-style accent border). Also added `aria-current="page"` for assistive tech.

## Personality and logo — moderate
**Where:** `.nav-logo`, 14px weight 400.
**Fix:** 20px, weight 800, tight letter-spacing (-0.02em), plus a 28px gradient indigo rounded-square mark drawn in CSS. Swap the mark for a real icon when one exists. Indigo is the single brand color, reused on the active state and the CTA.

## Button semantics — moderate
**Where:** "Upgrade" CTA, previously an outlined box like a nav link.
**Fix:** Primary action, so it is a solid indigo button, white text, 8px radius, pushed right with `margin-left: auto`. It is now the only filled element in the bar.

## Related fixes
- **Spacing and sizing:** 64px bar height, 24px side padding, 1120px max-width container, values on a 4/8px scale. The cramped 10px/14px padding is gone.
- **Page content:** `opacity: 0.5` text replaced with a solid grey (`#475569`), which keeps contrast. The h1 goes from 14px to 30px bold, so the page has a real title.
- **Typography:** `Arial` replaced with the system UI font stack.
- **Accessibility:** `:focus-visible` outline and `aria-label` on the nav.

Not changed: item labels, order, and markup structure.

**References read:** `references/visual-hierarchy.md`, `references/finishing-touches.md`
