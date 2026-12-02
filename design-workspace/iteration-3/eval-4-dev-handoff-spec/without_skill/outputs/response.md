# Dev Handoff Spec: Order Review (Mobile Checkout)

Spec is derived from your description. Values marked **(proposed)** are my defaults. Confirm against your design tokens before build. Spacing uses an 8pt grid; dp = pt = CSS px.

## 1. Overview

- **Screen:** Order review, final step before payment confirmation.
- **Goal:** Let the user check items, apply a promo code, see the final total, and place the order.
- **Entry:** From cart/checkout step. **Exit:** Primary CTA (success to confirmation, failure stays on screen), back to previous step.

## 2. Layout (top to bottom)

```
┌──────────────────────────┐
│ Header: Review your order│  fixed
├──────────────────────────┤
│ Cart items (scrollable)  │
│ [img] name   qty  price  │
│ ...                      │
├──────────────────────────┤
│ Promo code field         │
│ Order summary            │
│  Subtotal / Shipping /   │
│  Tax / Total             │
├──────────────────────────┤
│ [ Primary CTA ]          │  sticky bottom
└──────────────────────────┘
```

- **Header:** fixed top. Respects top safe area.
- **Body:** a single vertical scroll container holding items, promo field and summary. This avoids a nested scroll (list inside page), which behaves badly on mobile.
- **CTA bar:** sticky at bottom, above the home indicator (bottom safe area), with top divider or shadow when content scrolls beneath.
- Body bottom padding = CTA bar height + 16, so the last element is never hidden.

> **Decision needed:** you described a "scrollable list of cart items". I recommend the whole body scrolls rather than a fixed-height inner list. If a fixed-height list is intended, specify its max height.

## 3. Components and specs

### Header
| Property | Value |
|---|---|
| Title | "Review your order" |
| Height | 56 (proposed) + safe area |
| Back | Back arrow, 44x44 touch target, label "Back" |
| Type | Title, 20/28, semibold (proposed) |
| Heading | Mark as heading for screen readers |

### Cart item row
| Property | Value |
|---|---|
| Layout | Horizontal: image, text block, price column |
| Row padding | 16 vertical, 16 horizontal |
| Image | 64x64, 8 radius, `object-fit: cover`, placeholder if missing/loading |
| Gap image to text | 12 |
| Name | 16/22 regular, max 2 lines, truncate with ellipsis |
| Qty | "Qty: 2", 14/20, secondary color |
| Price | 16/22 semibold, right-aligned, tabular figures, line total (qty x unit) |
| Divider | 1px between rows, inset to align with text |

- Variant text (size, color), if it exists, goes below name at 14/20 secondary. Confirm whether needed.
- Qty is read-only on this screen unless specified. If editable, see open questions.

### Promo code field
| Property | Value |
|---|---|
| Layout | Text input + "Apply" button, inline, 8 gap |
| Input | Height 48, 8 radius, 16 horizontal padding, label "Promo code" |
| Apply button | Secondary style, 48 height, min width 80 |
| Keyboard | `autocapitalize: characters`, no autocorrect, `returnKeyType: done` |

### Order summary
| Row | Style |
|---|---|
| Subtotal | 16/22 regular, label left, value right |
| Discount (when applied) | Same, value in success color with minus sign, label shows code |
| Shipping | Value, or "Free" |
| Tax | Value; show "Calculated at next step" if unknown |
| Total | 18/24 semibold, 1px divider above, 12 spacing |

- Values right-aligned, tabular figures, currency per locale.
- Section container 16 padding, background subtle surface color (proposed).

### Primary CTA
| Property | Value |
|---|---|
| Label | **"Place order"**, optionally with total: "Place order · $84.20" (proposed) |
| Size | Full width minus 16 margin each side, height 52 (min 48) |
| Radius | 8-12 (match tokens) |
| Type | 16/24 semibold |

## 4. States

### Screen
| State | Behavior |
|---|---|
| Loading | Skeleton rows for items and summary. CTA disabled. |
| Loaded | As designed. |
| Empty cart | Should not occur here. Redirect to cart with message. |
| Error loading | Inline error with "Try again". CTA disabled. |
| Offline | Banner "No connection". CTA disabled. |

### Promo code
| State | Behavior |
|---|---|
| Default | Empty input, Apply disabled until 1+ character |
| Focused | 2px focus border |
| Applying | Apply shows spinner, input disabled |
| Success | Field collapses to chip "SAVE10 ✓ Remove". Discount row appears and total updates. |
| Error | Inline message under field, e.g. "That code isn't valid or has expired." Input keeps value, error border. |

### CTA
| State | Behavior |
|---|---|
| Default | Enabled |
| Pressed | Darker fill |
| Submitting | Spinner, label stays visible or changes to "Placing order...", button disabled to prevent double submit |
| Disabled | Loading, offline or invalid state. Reduced emphasis, still meets contrast for the label where possible. |
| Failure | Re-enable, show error banner or toast: "Payment couldn't be processed. Try again." |

## 5. Interactions

- Promo apply: tap Apply or keyboard "done". Request, then update summary and total. Animate the total change (150-200ms), and respect reduced motion.
- Keyboard open: scroll promo field into view. The CTA bar should hide or sit above the keyboard (decide platform behavior).
- Tapping an item: no action (confirm). Tapping image could open detail (optional).
- Back: preserve promo input and applied code.
- Prevent double-submit with an idempotency key on the order request.

## 6. Edge cases

- **Long product names:** 2-line clamp, ellipsis.
- **Many items (20+):** page scroll with virtualization if native list; no pagination.
- **Single item:** no layout change.
- **Missing image:** neutral placeholder.
- **Price changes or out-of-stock since cart:** show notice at top, update totals, require confirmation before CTA is enabled.
- **Discounts exceeding subtotal:** total never below 0.
- **Free shipping, zero tax:** show "Free" or $0.00, not blank.
- **Large text (200% dynamic type):** rows grow, price may wrap below name. No truncation of totals.
- **Currency/locale:** format with locale APIs. Support RTL by mirroring layout.
- **Small screens (320 wide):** image 56, price may wrap.
- **Landscape/tablet:** constrain content width (max ~600) and center.

## 7. Accessibility

- Touch targets at least 44x44 (iOS) / 48x48 (Android).
- Each item row reads as one unit: "Blue Mug, quantity 2, $24.00".
- Header is a heading. Summary rows read "Subtotal, $80.00".
- Promo error announced via live region and linked to input.
- Text contrast 4.5:1 (3:1 for large text and UI borders). Discount shown with sign and text, not only green.
- Focus order: back, items (if interactive), promo input, Apply, CTA.
- Visible focus indicators for external keyboard / switch control.
- Total updates announced politely after promo apply.
- Respect reduced motion.

## 8. Content

| Element | Copy |
|---|---|
| Title | Review your order |
| Qty | Qty: {n} |
| Promo label | Promo code |
| Apply | Apply |
| Promo error | That code isn't valid or has expired. |
| Promo applied | {CODE} applied |
| CTA | Place order |
| Submit error | We couldn't place your order. Try again. |

## 9. Data and analytics (suggested)

- **Needs:** items (id, name, image URL, qty, unit price), subtotal, shipping, tax, discount, total, currency.
- Totals come from the server, not the client, so promo and tax logic isn't duplicated.
- **Events:** `order_review_viewed`, `promo_applied` (success/failure), `place_order_tapped`, `place_order_failed`.

## 10. Open questions

1. Is quantity editable or removable on this screen?
2. Where is payment method and shipping address shown? (Not in your description. Often expected on the review screen.)
3. Is tax known at this step or estimated?
4. CTA label, and should it include the total?
5. Can multiple promo codes stack?
6. Fixed-height inner scroll list, or whole-page scroll?
7. Design tokens for color, type and radius to replace the proposed values above.
