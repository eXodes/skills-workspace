# Login form

File: `login-form.html` (self-contained HTML and CSS, in this folder).

## Grouping through spacing
**Where:** labels, inputs, field groups
**Why it matters:** Ambiguous spacing makes it unclear which label owns which input.
**Fix applied:** Label to input is 6px. Field to field is 20px. Heading block to form is 32px. Each label sits closer to its own input than to anything else.

## Button hierarchy
**Where:** Sign In and Forgot your password?
**Fix applied:** Sign In is the only solid, high-contrast control (blue-600, white text, 44px tall, full width). "Forgot your password?" is a tertiary action, so it is a plain text link, small (14px) and set on the same row as the Password label. That puts it where users look when they get stuck, and it takes no extra vertical space.

## Max-width, not a fluid width
**Where:** card
**Fix applied:** `max-width: 24rem; width: 100%`. The form never stretches on wide screens and still fits phones. Padding is generous (40px/32px).

## Type and color
- Title is 24px bold. The supporting line is 14px grey (`#6b7280`). Labels are 14px/500 in grey-700. Weight and color do the hierarchy work.
- Inputs use 16px text so iOS Safari does not zoom on focus. 44px height gives a comfortable touch target.
- Placeholder is an example (`you@company.com`), not a replacement for the label. Labels stay visible. Placeholder color `#6b7280` has enough contrast on white.

## Usability and accessibility
- Real `<label for>` pairs, `autocomplete` values for password managers, `type="email"`, `required`.
- Visible focus: a blue border plus a 3px soft ring on inputs, an outline on the link and button. Nothing relies on the browser default.
- Border `#d1d5db` is subtle but visible. The card has a soft two-part shadow instead of a heavy border.

## Skipped
Show-password toggle, error states, remember-me. Add them when the flow needs them.

---
Reference files read: `references/visual-hierarchy.md`, `references/layout-spacing.md`.
