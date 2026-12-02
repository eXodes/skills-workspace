# Why your UI feels flat

Almost certainly a **hierarchy problem**: everything has the same size, weight, and color, so the eye has nowhere to land.

## Fixes, in order of impact

1. **Make the title earn its spot.** Larger (28-32px), bold, dark. One clear page anchor.
2. **Make stat values the heroes.** Big number (24-36px, semibold/bold, dark). Label small (12-14px), muted gray, regular weight. The number matters, the label is context.
3. **De-emphasize the table.** Table is reference data. Mute header row (small, uppercase or gray, medium weight), light row dividers, body text at 14px. Emphasize only the key column (name/status).
4. **Use 2-3 text colors, not one.** Dark for primary, mid-gray for secondary, light gray for tertiary. Don't rely on size alone.
5. **Use 2 font weights**, e.g. 400 and 600. Avoid weights under 400 for UI text.
6. **Add depth sparingly.** Stat cards on a white surface over a light gray page background separate sections without heavy borders.
7. **Cut borders.** Replace with spacing, background tints, or subtle shadows. Fewer lines means less visual noise.
8. **One primary action.** Solid color for the main button, outline or text-only for secondary.

## Quick test

Squint at the page (or blur it). You should see: title, then stats, then table. If it's a uniform gray blob, keep pushing contrast between levels.

## Rule of thumb

Hierarchy comes from **contrast between things**, not from making everything bigger. To emphasize one thing, de-emphasize its neighbors.
