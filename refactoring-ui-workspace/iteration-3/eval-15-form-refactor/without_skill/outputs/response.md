Refactored login form saved as `component.html`.

**Colors**
- Dropped pure `#0000FF`/`#FF0000`/black for a calm palette: indigo `#4f46e5` primary, red-700 `#b91c1c` error text, slate grays for text.
- Page background is soft gray, card is white.

**Typography**
- System font stack instead of Arial.
- Title is 24px bold (was 14px regular); labels are 14px semibold; inputs 15px.

**Helper text**
- Was black at 40% opacity. Now solid `#6b7280` at 13px, readable and clearly secondary.

**Layout and polish**
- Card: 32px padding, 12px radius, soft shadow, replacing the 2px black border. Fluid width up to 380px.
- Inputs: 1px gray border, 8px radius, 10px/12px padding, indigo focus ring, red border on the error field.
- Button: taller, rounded, semibold, with hover and focus states.
- Fields grouped with consistent spacing. "Sign up" separated by a divider and centered.

**Accessibility**
- Labels linked via `for`/`id`; error and helper text tied with `aria-describedby`; `aria-invalid` on the email field; added `lang` and viewport meta.
