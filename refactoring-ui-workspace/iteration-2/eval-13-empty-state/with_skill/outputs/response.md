# Empty state: Recent Transactions

Deliverable: `empty-state.html` (single self-contained file, same folder).

## What it includes

An empty state should do three things: acknowledge that nothing is here, explain what will appear, and offer a clear first action.

- **Illustration.** A custom inline SVG (card with a plus badge) at 96px, in the brand blue tints. It is a purpose-built illustration, not a scaled-up 16px icon.
- **Friendly headline.** "No transactions yet" (20px / 600, primary text color).
- **Explanation of what will appear.** "When you send, receive, or pay for something, your activity will show up here. Add money to your account to get started." Body is 16px, line-height 1.6, grey-600, capped at 38ch so it stays short and centered.
- **One primary action.** "Add funds" is a solid blue button with a plus icon (44px tall). It is the only filled element.
- **Tertiary action.** "Learn how transactions work" is styled as a plain link, so the primary path stays obvious.

## Design decisions

- **Decorated background.** A faint dot grid (grey-200 on grey-50), faded out behind the content with a radial mask. It reads as texture, not as a graphic.
- **Fewer borders.** The panel is separated from the page by a subtle shadow and a white vs. tinted-grey surface, with no outline borders.
- **Hierarchy.** Headline over supporting text over actions, with spacing at 8px (headline to text), 24px (illustration to headline), and 32px (text to actions). The section title "Recent Transactions" stays visible so the context is clear.
- **Scales.** Type 14/16/18/20; spacing 8/16/24/32/48/56. `max-width: 560px`.

## Reference files read

- `references/finishing-touches.md`
- `references/visual-hierarchy.md`
- `references/depth-and-imagery.md`
- `references/layout-spacing.md`
