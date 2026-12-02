# Pro plan pricing card

File: `pricing-card.html` (self-contained HTML and CSS, in this folder).

## Hierarchy: price first, plan name second
**Where:** price, plan name, features
**Why it matters:** A pricing card is scanned for "what is it" and "how much".
**Fix applied:** `$49` is 48px / 700, the only large element. "/month" is 16px grey on the same baseline (`align-items: baseline`), so it reads as a unit of the number. The plan name is a small 14px uppercase label with 0.05em letter-spacing (all-caps needs the tracking), tinted blue-700 as the accent. No "Price:" label, since the $ format already says it.

## Primary action is the only solid element
**Where:** Get Started
**Fix applied:** One solid blue-600 button with white text (5.2:1 contrast), full width, 12px/16px padding, a top highlight plus soft shadow so it reads as raised. Reassurance text under it ("14-day free trial. Cancel anytime.") is tertiary: 14px grey.

## Features: de-emphasized, scannable
**Where:** feature list
**Fix applied:** Five items at 16px in grey-700 (not black, so the price keeps the lead), 12px gaps, left-aligned. Green check icons (green-600 is for the icon only, text stays grey) are 20px, aligned to the first line. A hairline divider separates the list from the price. Spacing is on a 4/8/12/24/32 scale. Price to features is 32px and the card has 32px padding, so groups are clear.

## Depth and accent
- A large two-part shadow (direct + ambient) lifts the card off the grey page. A 4px blue top accent border marks it as the featured plan without a "popular" badge you did not ask for.
- `max-width: 22rem` with `width: 100%`, so it never stretches.

## Accessibility
Real `<h2>`, `<ul>`, and a link. Icons are `aria-hidden`. Focus ring is visible. Checks are paired with text, so there is no meaning in color alone.

## Skipped
Annual toggle, "most popular" ribbon, comparison to other plans. Add when there is more than one card.

---
Reference files read: `references/visual-hierarchy.md`, `references/typography.md`, `references/depth-and-imagery.md`.
