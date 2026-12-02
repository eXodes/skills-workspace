# CTA hierarchy refactor

Saved as `component.html` next to this file.

## Button hierarchy — significant
**Where:** Every button in both components (`.btn`, `.btn-primary`, `.btn-danger`, `.btn-cta`, `.btn-skip`) was a white outline, weight 400.
**Why it matters:** Identical styling gives users no way to tell the main action from the escape hatch. In the delete card, "Delete Account" and "Cancel" carried the same weight.
**Fix:** Three tiers, applied the same way in both components.
- **Primary** is a solid, high-contrast fill with weight 600. In the delete card that is `.btn-danger` (solid `hsl(0, 70%, 42%)`). The card exists only to delete, so delete is the primary action in this flow and red is justified. In onboarding it is `.btn-cta` (solid `hsl(224, 76%, 48%)`).
- **Secondary** is an outline: "Save Changes" in white with a `hsl(220, 13%, 81%)` border and dark grey text.
- **Tertiary** is a plain text button, no border or fill: "Cancel" and "Skip for now", in grey with a subtle hover background. Cancel is pushed to the trailing edge with `margin-left: auto`.

## Destructive does not always mean loudest — noted
Red is only made the primary here because the delete card is a confirmation-style flow. If "Delete Account" were a rare side action next to a main "Save Changes", I would make it a secondary outline (red text) and let Save be solid. Flip `.btn-danger` and `.btn-primary` styles if the real UI is that case. Having Delete and Save in the same card is also a content smell; they likely belong in separate sections.

## Color — moderate
**Where:** Pure `#0000FF` and `#FF0000` outlines.
**Fix:** Palette-based HSL values: primary `hsl(224, 76%, 48%)` (hover `hsl(226, 71%, 40%)`), danger `hsl(0, 70%, 42%)` (hover `hsl(0, 72%, 34%)`). White on both passes 4.5:1. Hover and `:focus-visible` states added.

## Container, spacing, type — moderate
**Where:** 1px grey boxes, 20px padding, `opacity: 0.6` body text, 400-weight headings.
**Fix:** Cards use a soft shadow and 12px radius instead of borders, 24px padding, 24px above the button row, 12px gaps. Headings are 18px/700 in near-black. Body text is a real grey (`hsl(220, 9%, 46%)`, about 4.8:1) instead of opacity. Duplicated per-button CSS is replaced by one shared `button` rule plus tier modifiers. The `onboarding` class that was wrongly put on the buttons is removed.

## Reference files read
- `references/visual-hierarchy.md`
- `references/color.md`
- `references/typography.md`
- `references/layout-spacing.md`
- `references/depth-and-imagery.md`
- `references/finishing-touches.md`
