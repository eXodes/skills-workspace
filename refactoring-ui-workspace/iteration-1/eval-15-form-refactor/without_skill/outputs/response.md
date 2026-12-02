Saved to `component.html`.

**Changes**
- **Color:** Dropped pure black/blue/red. Neutral grays for text and borders, one indigo accent (`#4f46e5`) for button, links and focus ring, and a softer red (`#b91c1c`) for the error.
- **Typography:** Title is now 24px bold (was 14px regular). Labels are 14px medium. Font is the system stack instead of Arial.
- **Helper text:** It was black at 40% opacity. It is now solid `#6b7280` (about 4.8:1 on white), so it is readable and still clearly secondary.
- **Layout:** Card has 32px padding, 12px radius and a soft shadow in place of the 2px black border. Fields are grouped with consistent 20px spacing.
- **Inputs:** 1px gray border, 8px radius, 16px text, comfortable padding. There is a visible focus ring and a red border for the invalid state.
- **Button:** Taller, bolder, with a hover state and a focus-visible ring.
- **Footer:** "Forgot password?" is centered under the button. The sign-up prompt sits below a light divider.
- **Accessibility:** Labels are tied to inputs with `for`/`id`, and messages are linked with `aria-describedby`. The email field has `aria-invalid="true"` because the error is displayed.
