# Recent Transactions empty state

File: `empty-state.html` (self-contained HTML and CSS, in this folder).

## What it includes (the three jobs of an empty state)
1. **Acknowledges the blank:** headline "No transactions yet". The section header "Recent Transactions" stays in place so the user knows where they are.
2. **Explains what will appear:** "Payments, transfers, and refunds will show up here as they happen, so you can see where your money is going at a glance."
3. **Offers the next step:** a solid primary button "Add your first transaction", and a lower-weight link "Import from CSV".

A small hint ("Connected a bank account? New activity can take up to 24 hours to appear.") covers the most likely reason an account looks empty.

## Principles applied

## Hierarchy — significant
Illustration, then 20px/600 headline (near-black), then 16px grey-600 body, then actions. Only the primary button is solid. The secondary action is a plain link (tertiary styling, per primary/secondary/tertiary action rules). The hint is 14px grey-500, set off by a hairline.

## Illustration at its intended size — moderate
The visual is a purpose-drawn 112px SVG (receipt on a soft blue disc with a "+" badge), not a 24px UI icon scaled up, which would look fuzzy and sparse. Colors come from the blue ramp (50 to 600) so it matches the primary button, and the "+" badge ties the picture to the action.

## Copy — significant
Friendly and specific, no "No items found." It says what the section is for and what to do.

## Spacing and layout — moderate
Content is centered and capped at 28rem so lines stay near 55 characters (centering is fine for a short block like this). Gaps: art to headline 24px, headline to text 8px, text to actions 24px, so the headline and its sentence group. Generous 48/56px vertical padding. The panel has a soft shadow, with one hairline under the header and one above the hint, and no other borders.

## Accessibility
`<section aria-labelledby>`, real headings, `aria-hidden` art, visible focus outlines. The button text (white on blue-600) is 5.2:1.

## Skipped
Dark mode and a loading skeleton. Add a skeleton if data loads asynchronously, so the empty state does not flash before the list.

---
Reference files read: `references/finishing-touches.md`, `references/visual-hierarchy.md`, `references/depth-and-imagery.md`.
