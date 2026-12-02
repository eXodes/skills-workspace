## Handoff Spec: Mobile Checkout, Order Review Screen

**Assumptions** (flag any that are wrong, since unspecified items get guessed): No Figma link or tech stack provided, so token names and values below are proposed placeholders mapped to a typical 4px-grid system. Replace with your real tokens. Native or cross-platform is unspecified, so measurements are in dp/pt (1:1 with CSS px). Currency is formatted by locale.

### Overview
Order review is the last step before payment. The user checks items, totals and applies a promo, then confirms. The goals are confidence (everything visible, totals clear) and zero surprise (shipping and tax visible before the CTA). One-handed, thumb-reachable use is the design driver, which is why the CTA is pinned to the bottom.

### Layout
Single column, full-bleed, vertical stack. Screen structure top to bottom:

| Region | Behavior |
|--------|----------|
| Header "Review your order" | Fixed at top, 56dp tall plus status bar inset. Back button on left |
| Body | One scroll container holding cart list, order summary, promo field. Scrolls beneath the header and the CTA bar |
| CTA bar | Fixed to bottom, always visible, respects safe-area inset (home indicator) |

- Horizontal screen padding: `spacing-md` (16)
- Section gap (list to summary to promo): `spacing-lg` (24)
- Body bottom padding: CTA bar height plus `spacing-md`, so the last element is never hidden behind the bar
- Cart list is **part of the page scroll** (not a nested scroller). It grows with content. Avoid nested scrolling on mobile.
- Order of sections in body: cart items, promo code, order summary. (You listed summary before promo. The promo changes the totals, so placing it *above* the summary lets the user see the effect immediately. If design intent is summary first, the summary must still update live.)

### Design Tokens Used
Proposed. Map to your actual tokens.

| Token | Value | Usage |
|-------|-------|-------|
| `color-primary` | brand | CTA background, links |
| `color-on-primary` | white | CTA label |
| `color-text-primary` | #1A1A1A | Item names, totals |
| `color-text-secondary` | #5F6368 (>=4.5:1 on white) | Qty, labels, secondary lines |
| `color-surface` | #FFFFFF | Screen and cards |
| `color-border` | #E0E0E0 | Dividers (use 3:1 variant `color-border-strong` for field borders) |
| `color-success` | green | Applied promo, discount line |
| `color-error` | red | Invalid promo message |
| `spacing-xs / sm / md / lg` | 4 / 8 / 16 / 24 | Gaps and padding |
| `radius-sm` | 8 | Thumbnails, fields, button |
| `font-title` | 20/28, semibold | Header title |
| `font-body` | 16/24, regular | Item name, summary rows |
| `font-body-strong` | 16/24, semibold | Item price, total |
| `font-caption` | 14/20, regular | Qty, helper and error text |
| `font-total` | 18/24, bold | Total row |
| `elevation-bar` | shadow or 1dp top border | CTA bar separation |

Numerals: use tabular figures for all prices so columns align.

### Components

| Component | Variant | Props | Notes |
|-----------|---------|-------|-------|
| Header | Default with back | `title`, `onBack` | Title is a heading (level 1). Back target 48x48 |
| Cart item row | Default | `imageUrl`, `name`, `qty`, `unitPrice`, `lineTotal`, `variantText?` | Row min height 88dp. Thumbnail 64x64, `radius-sm`, object-fit cover. Name max 2 lines, then ellipsis. Qty shown as "Qty 2" in caption. Price right-aligned, never wraps. Line total = qty x unit price. Read-only here (edit happens in the cart) |
| Section divider | Hairline | none | 1dp `color-border` between item rows |
| Promo field | Collapsed / Expanded / Applied / Error / Loading | `value`, `status`, `message`, `onApply` | See states. Text field 48dp tall plus inline "Apply" button |
| Summary row | Default / Discount / Total | `label`, `amount` | Label left, amount right, 8dp between rows. Total row has top divider and `font-total` |
| Primary button (CTA) | Default / Pressed / Disabled / Loading | `label`, `onPress`, `loading` | Full width minus 2x`spacing-md`, 52dp tall, `radius-sm`. Label: "Place order" (or "Continue to payment" if payment is a separate next screen. Confirm with product) |

### States and Interactions

| Element | State | Behavior |
|---------|-------|----------|
| CTA button | Default | `color-primary` bg, `color-on-primary` label |
| CTA button | Pressed | Background darkened ~12%, scale 0.98 |
| CTA button | Loading | Label replaced by spinner, button disabled and keeps its width, `aria-busy`. Prevents double submit |
| CTA button | Disabled | Shown when cart is empty or a blocking error exists (out of stock, shipping unavailable). Always show *why* in a message above the bar. Never leave it disabled with no explanation |
| Promo field | Collapsed (optional) | "Add promo code" text link, tap expands the field and focuses input. Use when promo use is low, otherwise show the field open |
| Promo field | Default | Placeholder "Promo code". Apply button disabled while empty |
| Promo field | Focus | 2dp primary border, keyboard opens, field scrolls into view above the keyboard. CTA bar hides or sits above the keyboard (do not cover the field) |
| Promo field | Loading | Apply becomes spinner, field read-only |
| Promo field | Applied | Green check, "SAVE10 applied" with a Remove action. A "Discount" row appears in the summary, totals update |
| Promo field | Error | `color-error` border, icon plus message under field: "That code isn't valid or has expired." Keep the entered text. Error clears on edit |
| Summary totals | Updating | Subtle skeleton or opacity 0.5 on amounts during recalculation. Never show stale totals as final |
| Cart item | Tap | No action (read-only). Optional: tap image or name goes to the product page. Specify yes/no before build |
| Pull to refresh | none | Not supported on this screen |

Summary row logic:
- **Subtotal** = sum of line totals
- **Discount** (only if promo applied): shown as negative, `color-success`, e.g. "-$5.00"
- **Shipping**: amount, or "Free", or "Calculated at next step" if the address is not yet known. Do not show $0.00 for unknown
- **Tax**: amount or "Calculated at next step" under the same rule
- **Total** = subtotal - discount + shipping + tax. Always the last row, bold, with currency

### Responsive Behavior
Mobile-first screen. Adjust for device size, not breakpoints in the web sense.

| Breakpoint | Changes |
|------------|---------|
| Small phone (<=360dp wide) | Thumbnail shrinks to 56x56. Horizontal padding stays 16. Item name wraps to 2 lines max |
| Standard phone (361-428dp) | Default layout described above |
| Large phone / small tablet (>=600dp) | Constrain content to a max width of 560dp, centered. CTA bar stays full-width with content centered inside |
| Landscape | Keep single column. CTA bar is 48dp tall to save vertical space. Body scrolls. No side-by-side layout in this release |
| Dynamic type / font scale up to 200% | All text scales. Item rows grow in height (no fixed row height). Summary labels may wrap. CTA label wraps to 2 lines rather than truncate |

### Edge Cases
- **Empty cart**: Should not be reachable. If it is, show empty state "Your cart is empty" with a "Continue shopping" button, and hide the CTA bar and summary
- **1 item**: no dividers needed. **Many items (50+)**: render lazily (virtualized list) and keep totals correct. Consider capping the visible list at ~5 with "Show all (N items)" if the summary is pushed too far below. Decide with design
- **Long product name**: 2 lines then ellipsis (full text available through accessibility label). Unbroken long strings (no spaces) must truncate, not overflow
- **Missing image / load failure**: show neutral placeholder (`color-surface-variant` with icon). Reserve the space to avoid layout shift. Lazy-load images with a skeleton shimmer
- **Large quantities / prices**: Price column min width fits "$99,999.99". Never wrap price onto two lines. Name shrinks first
- **Out of stock or price changed since added**: Show inline notice on the row ("Only 1 left" / "Price updated"), recompute totals, and block or warn on the CTA as decided with product
- **Discounted items**: show original price struck through plus the new price if the item has its own sale price (confirm if in scope)
- **Currency and locale**: Format with the locale (symbol position, separators, decimal places, e.g. JPY has none). Allow RTL mirroring (layout, back icon, price alignment flips)
- **International text**: assume +40% length for German and similar. "Review your order" must wrap to 2 lines or shrink gracefully rather than clip
- **Loading (screen)**: skeleton rows for items and summary. Header and CTA bar visible, CTA disabled
- **Network error on load or on totals**: inline error with Retry. CTA disabled. Keep the data already on screen
- **Slow or lost connection on tap of CTA**: loading state, 10s timeout then error toast "Couldn't place your order. Check your connection and try again." Never charge twice (idempotency key on the order request)
- **Promo edge cases**: codes are case-insensitive, trim whitespace, max 32 chars, one code at a time (a new code replaces the old). Expired, ineligible and minimum-spend errors each need distinct message text
- **Session expiry / app backgrounded**: restore the screen and re-validate prices and stock on return

### Animation / Motion

| Element | Trigger | Animation | Duration | Easing |
|---------|---------|-----------|----------|--------|
| Promo field expand | Tap "Add promo code" | Height expands, fade in | 200ms | ease-out |
| Totals update | Promo applied or removed | Cross-fade amount text, brief highlight on changed rows | 150ms | ease-in-out |
| Discount row | Promo applied | Slide down and fade in (collapse on removal) | 200ms | ease-out |
| CTA press | Touch down/up | Scale 0.98 and darken | 100ms | ease-out |
| CTA to loading | Tap | Label cross-fades to spinner, width stays fixed | 150ms | linear for spinner rotation (1s loop) |
| Error message | Promo invalid | Fade in, field gets a small horizontal shake (4dp, 2 cycles) | 200ms | ease-out |
| Skeleton shimmer | Loading | Left-to-right gradient sweep | 1200ms loop | linear |

Respect "Reduce motion": replace slides and shakes with simple fades or none. Keep spinners.

### Accessibility Notes
- **Focus and reading order**: header back, header title, cart items (top to bottom), promo field, Apply, summary rows, CTA. Matches visual order
- **Roles and labels**:
  - Header title is a heading (level 1). The section "Order summary" is a heading (level 2)
  - Each cart row is one grouped element. Label: "{name}, quantity {qty}, {lineTotal}"
  - Thumbnails are decorative (empty alt) because the name carries the information
  - Summary rows read as "Subtotal, $45.00". The total is "Total, $52.40"
  - Promo field: visible label (not placeholder only), `autocapitalize` all, `autocorrect` off, `autocomplete` off
  - CTA label states the outcome and the total, e.g. accessible label "Place order, $52.40"
- **Announcements**: when totals change after a promo, announce via a polite live region ("Promo SAVE10 applied. New total $47.40"). Announce promo errors with `role=alert` and link to the field via `aria-describedby`
- **Touch targets**: minimum 48x48dp for Back, Apply, Remove promo and CTA, with 8dp spacing between targets
- **Contrast**: text >=4.5:1, field borders and focus rings >=3:1. Success and error colors paired with an icon or text, never color alone
- **Keyboard**: on promo field, the keyboard's "Done" key triggers Apply. Screen resizes so the focused field stays visible. External keyboard: Tab follows the focus order, Enter activates buttons
- **Zoom and font scaling**: layout works to 200% with no clipped text or lost functionality

### Open Questions for Design/Product (to resolve before sprint start)
1. CTA label and action: "Place order" or "Continue to payment"? Where does payment happen?
2. Are shipping and tax known on this screen, or "calculated at next step"?
3. Can items be edited or removed here, or only in the cart?
4. Is the promo field always visible or collapsed behind a link?
5. Cart-length cap or "Show all" for long carts?
6. Real tokens and a Figma link to replace the placeholder values above.

---
**Reference files read:** `design/SKILL.md`, `design/references/design-handoff.md`
