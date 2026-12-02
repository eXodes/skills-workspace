## Handoff Spec: Order Review (Mobile Checkout)

Assumptions, since no Figma link or tech stack was given: token names below are placeholders, so map them to your real tokens. Exact hex and pixel values come from Figma once you share it. Currency is shown as `$`, and the flow is one step before payment/confirmation.

### Overview
The order review screen is the last check before the user commits to a purchase. The user confirms what they're buying, sees the full cost (including shipping and tax), optionally applies a promo code, and taps the primary CTA to continue. The screen should build confidence and prevent surprises at the total. Users are on a phone, typically one-handed, so the CTA stays in the thumb zone.

### Layout
Single column, full width, with 16px (`spacing-md`) horizontal page padding.

```
[Header: "Review your order"]          fixed, top
[Cart item list]                       scrolls
[Promo code field]                     in scroll content, after items
[Order summary]                        in scroll content, after promo
[Primary CTA]                          sticky footer, always visible
```

- **Header**: Fixed at top (56px height plus the safe-area inset). Back button at the left, title "Review your order" centered or left-aligned per platform convention.
- **Scroll area**: Cart items, promo field, and order summary scroll together. Item list does NOT scroll independently inside the page (nested scroll is hard to use on mobile).
- **Sticky footer**: CTA sits in a bar pinned to the bottom with a top divider, `spacing-md` padding, and the bottom safe-area inset added. Scroll content gets bottom padding equal to the footer height so nothing hides behind it.
- **Why the CTA is sticky**: Carts can be long. Pinning keeps the primary action reachable without scrolling to the end, and it lets us show the total on the button.
- **Order of sections**: Items, then promo, then summary. The promo goes before the summary so the discount is reflected in the numbers the user sees next, and it avoids a "hidden" discount step after the total.

### Design Tokens Used
| Token | Value | Usage |
|-------|-------|-------|
| `color-bg-page` | per Figma | Screen background |
| `color-text-primary` | per Figma | Item names, prices, total |
| `color-text-secondary` | per Figma (meets 4.5:1) | Quantity, labels, subtotal rows |
| `color-primary` | per Figma | Primary CTA fill |
| `color-on-primary` | per Figma (meets 4.5:1 on primary) | CTA label |
| `color-border` | per Figma | Dividers, input border (meets 3:1 for input boundary) |
| `color-success` | per Figma | Applied promo / discount line |
| `color-error` | per Figma | Invalid promo message |
| `spacing-xs` / `spacing-sm` / `spacing-md` / `spacing-lg` | 4 / 8 / 16 / 24px | Gaps within rows / between rows / page padding / between sections |
| `radius-md` | per Figma | Item image, input, button |
| `font-heading-md` | per Figma (about 20/28, semibold) | Screen title |
| `font-body-md` | per Figma (about 16/24, regular) | Item names, summary rows |
| `font-body-sm` | per Figma (about 14/20, regular) | Quantity, helper text |
| `font-body-lg-strong` | per Figma (about 18/24, semibold) | Total row |

Use tokens in code, never raw values.

### Components
| Component | Variant | Props | Notes |
|-----------|---------|-------|-------|
| `ScreenHeader` | Back + title | `title`, `onBack` | Fixed. Title text is `Review your order`. |
| `CartItemRow` | Default | `imageUrl`, `name`, `quantity`, `unitPrice`, `lineTotal`, `variant?` | Image 64x64 (`radius-md`), name max 2 lines, quantity as text ("Qty 2"), line total right-aligned. Row min height 80px. |
| `PromoCodeField` | Collapsed / Expanded / Applied | `value`, `status`, `message`, `onApply`, `onRemove` | Text input + "Apply" button inline. Applied state shows the code as a removable chip. |
| `OrderSummary` | Default | `subtotal`, `shipping`, `tax`, `discount?`, `total` | Label left, value right. Total row visually heavier, preceded by a divider. |
| `Button` | Primary, full width | `label`, `loading`, `disabled`, `onPress` | Height 48-52px, min touch target 44px. |

### States and Interactions
| Element | State | Behavior |
|---------|-------|----------|
| Primary CTA | Default | Full-width, `color-primary`. Label: "Continue to payment" (or the actual next step; see note). |
| Primary CTA | Pressed | Darken fill about 10%, scale not required. |
| Primary CTA | Loading | Spinner replaces label, button disabled, width does not change. Screen reader announces "Loading". |
| Primary CTA | Disabled | When the cart is empty or a required value (shipping address) is missing. Reduced emphasis, explain why in helper text above the button. |
| Promo field | Default | Empty input, placeholder "Promo code", "Apply" button disabled until text is entered. |
| Promo field | Focused | Visible focus ring (2px, `color-primary`). Keyboard type: text, autocapitalize characters, no autocorrect. |
| Promo field | Validating | "Apply" shows a spinner, input is read-only. |
| Promo field | Applied | Success chip with the code and a remove (x) button. A "Discount" row appears in the summary with a negative amount. Announce "Promo code applied". |
| Promo field | Error | Red border plus message under field (for example "That code isn't valid or has expired."). Input stays editable. Error is not shown by color alone. |
| Cart item row | Default | Not tappable by default. Tapping the image or name may open the product (confirm with product). |
| Cart item row | Quantity | Read-only on this screen (per the spec given). If edit is wanted, add a stepper in a follow-up. Ask product. |
| Order summary | Updating | When the promo or shipping changes, show a skeleton on affected values for the duration of the request. Total never shows a stale value as final. |
| Whole screen | Pull to refresh | Not needed. |

Note on the CTA label: the screen as described doesn't name the next step. Use a label that states the outcome ("Continue to payment" or "Place order" if this is the final step). Avoid "Submit" and "Next." If this is the final step, include the total: "Place order - $84.20."

### Responsive Behavior
| Breakpoint | Changes |
|------------|---------|
| Small phone (<360px) | Item image 56x56. Allow item name to wrap to 2 lines. Reduce page padding to `spacing-sm` + 4px only if needed. |
| Phone (360-599px) | Default layout as specified. |
| Large phone / small tablet (600-767px) | Content column max width 560px, centered. CTA footer matches that width. |
| Tablet and up (>=768px) | Out of scope for this sprint unless told otherwise. If needed: two columns, items at left, summary + promo + CTA at right. |
| Landscape | Footer stays sticky. Consider a non-sticky CTA if height is under about 400px so content doesn't get squeezed. |
| Safe areas | Respect top and bottom insets (notch, home indicator). Footer padding includes the bottom inset. |
| Dynamic type / font scaling | Support up to 200%. Rows grow in height, labels wrap, nothing is clipped. |

### Edge Cases
- **Empty cart**: Don't show this screen. Redirect to the cart with the message "Your cart is empty." If reached anyway, show an empty state with a "Back to shop" button, CTA disabled.
- **1 item vs. many items**: One item: still show the full layout. 50+ items: the list renders virtualized (lazy), the page remains one scroll, and the CTA stays pinned.
- **Long product name**: Truncate at 2 lines with an ellipsis. Never push the price off the row.
- **Long variant text** (size, color): 1 line, ellipsis, secondary color.
- **Large prices** (for example $12,345.67): Price column must not wrap. Use tabular numerals and right align. Allow the row layout to shrink the name before the price.
- **Missing image**: Show a neutral placeholder, same 64x64 size. Show alt text as the item name.
- **Image loading**: Gray skeleton box, then fade in (150ms).
- **Out-of-stock or price changed since the cart**: Show an inline warning in the row ("Only 1 left" / "Price updated"). Disable the CTA if an item can't be bought. Explain why in text above the CTA.
- **Free shipping**: Show "Free" in the shipping row (not $0.00). In `color-success` only if contrast passes.
- **Shipping/tax not yet known**: Show "Calculated at next step" instead of $0.00. Never imply that a cost is zero when it's unknown.
- **Promo greater than subtotal**: Cap the discount so the total doesn't go negative.
- **Promo error cases**: Invalid, expired, not applicable to these items, minimum spend not met. Each gets its own specific message.
- **Loading (initial)**: Skeleton rows (3) for items, skeleton summary. The header and CTA show immediately, CTA disabled.
- **Error (load fails)**: Inline error panel "We couldn't load your order. Check your connection and try again." with a "Try again" button.
- **Slow connection**: Keep the previous values on screen with a subtle loading indicator. Show a timeout error after about 10s.
- **Offline**: Banner "You're offline. Reconnect to place your order." CTA disabled.
- **Double tap on CTA**: Disable after the first tap until the response returns, to prevent duplicate orders.
- **Localization**: German/French strings are around 30% longer. Currency formatting, decimal separators, and symbol position follow the locale (use `Intl.NumberFormat` or the platform equivalent). RTL: mirror layout, but keep numerals and the currency per locale convention.

### Animation / Motion
| Element | Trigger | Animation | Duration | Easing |
|---------|---------|-----------|----------|--------|
| Summary values | Promo applied or removed | Cross-fade of the changed numbers, discount row slides down and fades in | 200ms | ease-out |
| Promo chip | Applied | Fade and scale in from 0.95 to 1 | 150ms | ease-out |
| Promo error message | Error | Fade in, 4px slide down | 150ms | ease-out |
| CTA | Press | Fill color change | 100ms | linear |
| CTA | Loading begins | Label cross-fades to spinner | 150ms | ease-in-out |
| Item image | Loaded | Fade in | 150ms | ease-out |
| Footer shadow | Content scrolled behind it | Shadow fades in | 100ms | linear |

Respect "reduce motion": replace slides and scales with an instant change or a plain fade.

### Accessibility Notes
- **Focus / reading order**: Back button, title, each cart item (one focus stop per item, reading name, quantity, price in one phrase: "Blue T-shirt, quantity 2, $40.00"), promo input, Apply, order summary rows, CTA.
- **Header**: Title is a heading (`aria-level` 1 / platform heading trait). Back button label: "Back".
- **Cart list**: Semantic list (`role="list"` / list trait), items as list items. Item image has empty alt (decorative) because the name is already in the row.
- **Promo field**: Visible label or an accessible name ("Promo code"). The error message is linked to the input (`aria-describedby`) and `aria-invalid="true"` is set. Announce success and error via a polite live region (`aria-live="polite"`), not a focus jump.
- **Order summary**: Use a description list or table semantics so a screen reader reads "Subtotal, $80.00". The total row is announced as "Total, $84.20."
- **Discount line**: Read as "Discount, minus $10.00". Don't rely on color or a minus sign alone.
- **CTA**: Real button element. Label states the outcome. In loading state: `aria-busy="true"` and an announced "Loading".
- **Touch targets**: At least 44x44pt (iOS) / 48x48dp (Android) for the back button, Apply, chip remove, and CTA. 8px spacing minimum between adjacent targets.
- **Contrast**: Body text 4.5:1, large text and input borders 3:1, CTA label on primary 4.5:1.
- **Text scaling**: Layout must hold at 200% font size without truncating price or total.
- **Keyboard (for external keyboards and switch users)**: Enter in the promo input triggers Apply. When the on-screen keyboard opens, the promo field scrolls into view above the keyboard and the sticky footer hides or sits above the keyboard (don't cover the input).
- **Reduce motion**: Honored as above.

### Open Questions for Product and Design
1. Final CTA label and what it leads to (payment vs. place order)?
2. Is quantity editable on this screen, or read-only?
3. Is the promo field always visible, or collapsed behind an "Add promo code" link? (A collapsed field reduces coupon-hunting drop-off; confirm with product.)
4. Do we show the total on the CTA?
5. Tech stack (React Native, native, web)? Knowing it lets me convert this into component and prop names and platform-specific notes.
6. Figma link, so the placeholder token values can be replaced with exact ones.

---
Reference files read: `design/SKILL.md`, `design/references/design-handoff.md`.
