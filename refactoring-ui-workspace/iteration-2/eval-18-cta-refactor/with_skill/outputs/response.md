# CTA refactor

Saved to `outputs/component.html`.

## No action hierarchy: significant
**Where:** every button in both cards (white background, 1px outline, 14px/400).
**Why it matters:** Identical buttons force the user to read each label to find the main path. Delete, Save and Cancel carry equal visual weight.
**Fix:** Three tiers, applied by importance rather than by semantics:
- **Primary** (`Save Changes`, `Add Profile Info`): solid blue, white 600-weight text, subtle shadow, hover/focus states.
- **Secondary** (`Cancel`): white outline, grey text.
- **Tertiary** (`Skip for now`): plain text-link look, no border.

## Destructive does not mean prominent: significant
**Where:** `Delete Account`.
**Why it matters:** A bright red outline made delete look as important as saving. In this card, Save is the main action and delete is a rare, secondary one.
**Fix:** Delete is a borderless red-text button (`hsl(0,70%,36%)`, about 7:1 contrast), pushed to the opposite edge from Save and Cancel so it is hard to hit by accident. It still reads as dangerous through color, with a light red tint on hover. If this card were a confirmation dialog whose only purpose is deleting, the delete button would become the solid primary instead.

## Weak heading and low-contrast text: moderate
**Where:** `h2` (16px/400) and `p` (`opacity: .6`).
**Fix:** Heading 18px/600 in near-black navy. Body 14px in solid grey `hsl(220,10%,38%)` (about 7:1) instead of opacity. Hierarchy now comes from size, weight and color.

## Heavy borders and cramped layout: moderate
**Fix:** Cards drop the outline for white-on-grey flat depth plus a soft two-part shadow, 12px radius, 24px padding. 24px gap above the actions and 12px between buttons. Buttons get 8px 16px padding, 8px radius, 20px line-height.

## Markup bug fixed
The onboarding buttons carried `class="onboarding ..."`, which applied the 20px card padding, border and `max-width` to the buttons themselves. A single shared `.btn` class with modifiers replaces the four near-duplicate button rules.

## Reference files read
- `SKILL.md`
- `references/visual-hierarchy.md`
- `references/color.md`
- `references/depth-and-imagery.md`
