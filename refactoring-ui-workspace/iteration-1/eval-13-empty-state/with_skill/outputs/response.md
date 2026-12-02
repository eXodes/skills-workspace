# Empty state: Recent Transactions

Deliverable: `empty-state.html` (single file, embedded CSS).

## What the empty state contains

1. **Acknowledgement.** The headline says "No transactions yet". It is a state, not a failure like "No items found."
2. **Explanation.** One sentence says what will appear here: "When you send or receive money, your latest activity will show up here so you can track it at a glance."
3. **Clear primary CTA.** "Add your first transaction" is the single solid blue button.
4. **Secondary path.** "Import from a bank account" is a plain link (tertiary styling), so it does not compete with the primary button.
5. **Illustration.** A faded "ghost list" of three skeleton rows previews what the populated section will look like. It is built from CSS shapes, not an icon scaled up beyond its intended size. It fades out row by row and is marked `aria-hidden`.

## Design decisions

- **Panel stays intact.** The "Recent Transactions" header and "View all" link remain visible, so the empty state sits inside the real layout.
- **Hierarchy.** The headline is 20px/700 in near-black. The description is 16px in grey, limited to `max-width: 40ch` so the centered copy stays short. Centering is used only for this short block of text.
- **Spacing.** Scale values only (8/12/16/24/32/48/64px). Illustration to headline is 32px, headline to text is 8px, and text to CTA is 32px. Related items sit close, and unrelated items sit apart. The generous vertical padding (48px above, 64px below) gives it room.
- **Depth.** The panel uses a small shadow. The ghost rows are white on a light grey well, which gives flat depth without borders. The only border is one divider under the panel header.
- **Accessibility.** The primary button is white on `blue-600` (about 6:1). Focus rings are visible. Text greys pass AA.
- **Width.** `max-width: 640px; width: 100%`.

## Reference files read
- `references/finishing-touches.md`
- `references/visual-hierarchy.md`
- `references/layout-spacing.md`
- `references/typography.md`
- `references/color.md`
- `references/depth-and-imagery.md`
