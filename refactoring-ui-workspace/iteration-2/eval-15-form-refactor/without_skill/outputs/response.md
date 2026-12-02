Saved as `component.html`.

**Color**
- Pure `#0000FF` / `#FF0000` replaced with indigo `#4f46e5` (button, links, focus) and a calmer red `#b91c1c` for the error.
- Black text and borders replaced with gray scale (`#111827`, `#374151`, `#d1d5db`).

**Typography**
- Title 14px/400 became 24px/700. Labels 14px/500. Inputs 15px, placeholders lightened.
- Helper text was black at 40% opacity (low contrast). Now solid `#6b7280` (about 4.8:1 on white). Errors and helpers are 13px.

**Layout and polish**
- 2px black borders gone. Card has radius and soft shadow; inputs have 1px borders, 8px radius, 10px/12px padding.
- Fields wrapped in `.field` for consistent 18px rhythm; card widened to 380px with 32px padding and centered.
- Focus rings on inputs and button, hover state on button, red border on the invalid input.
- "Sign up" row separated by a hairline, centered.

**Accessibility**
- Labels tied to inputs with `for`/`id`; error and helper linked via `aria-describedby`.
