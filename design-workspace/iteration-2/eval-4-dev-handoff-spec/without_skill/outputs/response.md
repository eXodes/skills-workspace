# Dev Handoff Spec: Order Review Screen (Mobile Checkout)

Dimensions below are proposed defaults (iOS/Android, 8pt grid). Swap in your design tokens where you have them.

## 1. Overview
- **Purpose:** final confirmation before payment.
- **Entry:** from Cart/Shipping step. **Exit:** primary CTA goes to the next step (payment/place order); back arrow returns to the previous step.
- **Layout:** fixed header, scrollable content, fixed bottom CTA bar.

## 2. Layout (top to bottom)

| Region | Behaviour | Spec |
|---|---|---|
| Header | Fixed | 56pt high + safe area. Back button (44x44), title "Review your order", centered or left per platform |
| Content | Scrolls vertically | Horizontal padding 16. Contains items list, promo, summary |
| CTA bar | Fixed to bottom | Padding 16, plus bottom safe area. Top divider or shadow when content scrolls beneath |

Content bottom padding must equal CTA bar height so nothing is hidden under it.

## 3. Components

### 3.1 Header
- Title: "Review your order", 20/28 semibold, single line, truncates.
- Back button: 44x44 touch target, accessibility label "Back".

### 3.2 Cart item row
- Row height: min 88, grows with text. Vertical padding 12, divider between rows.
- Image: 64x64, radius 8, aspect-fill, placeholder while loading, fallback icon on failure.
- Name: 16/22 regular, max 2 lines, ellipsis. Gap 12 from image.
- Quantity: "Qty 2", 14/20 secondary colour, under name.
- Price: 16/22 semibold, right-aligned, line total (unit price x qty). Tabular figures. Does not wrap.
- Optional variant line (size/colour), 14/20 secondary, max 1 line.
- Row is not tappable unless product specifies (default: static; edit happens in cart).

### 3.3 Promo code field
- Collapsed default: "Add promo code" text link (optional, reduces drop-off).
- Expanded: text input (height 48, radius 8) + "Apply" button (height 48, min width 80).
- Input: auto-capitalise off, autocorrect off, return key "Done", submit on return.
- States:

| State | Visual | Message |
|---|---|---|
| Default | Neutral border | Placeholder "Promo code" |
| Focused | 2pt accent border | |
| Loading | Apply button shows spinner, input disabled | |
| Success | Green check, field replaced by chip "SAVE10  Remove" | "Promo applied. You saved $X" |
| Error | Red border, message under field | "That code isn't valid or has expired." |

- Applying updates the summary with a discount line (negative amount).

### 3.4 Order summary
Rows, label left and value right, 16/22:
1. Subtotal
2. Discount (only when promo applied, shown negative, success colour)
3. Shipping ("Free" when 0; "Calculated at next step" if unknown)
4. Tax
5. **Total** (18/24 bold, separated by a divider, top margin 12)

- Currency formatted by locale; tabular figures; values right-aligned.
- Values update with no layout jump (skeleton or fixed row height while recalculating).

### 3.5 Primary CTA
- Full width minus 32 margin, height 52, radius 12, accent background, white label 16/24 semibold.
- Label: "Continue to payment" (or "Place order" if this is the last step). Optionally include total: "Place order - $84.20".
- States:

| State | Behaviour |
|---|---|
| Default | Enabled |
| Pressed | Darker 10%, scale 0.98 |
| Loading | Spinner replaces label, disabled, width unchanged |
| Disabled | 40% opacity. Used when cart is empty or totals are unresolved |

## 4. Screen states
- **Loading:** skeleton rows for items and summary; CTA disabled.
- **Empty cart:** message "Your cart is empty" with "Back to shop" button; hide summary, promo, CTA.
- **Error loading totals:** inline banner "Couldn't update totals. Retry", CTA disabled.
- **Offline:** banner, CTA disabled.
- **Item unavailable / price changed:** inline warning on the row, require acknowledgement before CTA enables.
- **Long list (20+ items):** list virtualised; summary reachable by scroll.

## 5. Interactions
- Scroll: header and CTA stay fixed. CTA bar shows divider/shadow only when content is scrolled under it.
- Keyboard open (promo field): scroll field into view above keyboard; CTA bar moves above keyboard or hides. Pick one and apply consistently.
- Dismiss keyboard on scroll drag or tap outside.
- Haptic: light on promo success, error haptic on failure (optional).
- Transitions: promo field expand 200ms ease-out; summary value change cross-fade 150ms.

## 6. Accessibility
- Touch targets at least 44x44 (iOS) / 48x48dp (Android).
- Contrast 4.5:1 for text, 3:1 for UI components. Never use colour alone for errors or discounts.
- Screen reader: header marked as heading. Each item row reads as one element: "Product name, quantity 2, $40.00". Summary rows read "Subtotal, $80.00".
- Promo errors announced via live region (polite/assertive per platform).
- Support dynamic type to at least 200%: rows grow, price may move below name, no truncation of totals.
- Focus order: back, items, promo, summary, CTA.
- Respect reduced motion.

## 7. Data and logic
- Item line total = unit price x qty; subtotal = sum of line totals.
- Total = subtotal - discount + shipping + tax. Round once at the end per currency rules; use integer minor units, not floats.
- Promo validation is server-side; client sends code + cart ID, receives updated totals.
- Totals come from the server; the client never computes the authoritative total.
- Prevent double submit on CTA (disable and idempotency key).

## 8. Analytics (suggested)
`review_viewed`, `promo_applied` (success/fail), `cta_tapped`, `review_error`.

## 9. Design tokens (map to your system)
Spacing 4/8/12/16/24. Radius 8/12. Text styles: title 20/28, body 16/22, caption 14/20, total 18/24. Colours: accent, text primary/secondary, border, success, error, surface.

## 10. Edge cases checklist
- Very long product names, no image, price with 6+ digits
- Multiple currencies / RTL layouts (mirror layout; keep numbers formatted per locale)
- Free shipping threshold messaging
- Tax unknown until address is confirmed
- 100% discount (total 0): CTA label still valid, payment step may skip
- Small screens (320pt wide): price must not wrap, name takes remaining width

## 11. Open questions for design/product
1. Is this the final step ("Place order") or does payment follow?
2. Can users edit quantity or remove items on this screen, or only in the cart?
3. Should the promo field be expanded by default?
4. Is shipping method/address shown on this screen? (Not in the current scope.)
5. Which tax display rule applies (inclusive vs added)?
