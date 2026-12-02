# Login form refactor

Saved to `component.html` in this folder.

## Flat hierarchy: significant
**Where:** `h1`, labels, helper text, links
**Why it matters:** The title was 14px/400 black, the same as the labels and the helper text. Nothing led the eye.
**Fix:** Title 24px/700 with tight line-height (1.2) and -0.01em tracking. Labels 14px/600 in dark grey. Helper and footer text in a lighter grey. Size, weight and color now give three clear levels. The type sizes (14/16/24) come from a fixed type scale.

## Unreadable helper text: significant
**Where:** `.helper` ("Must be at least 8 characters")
**Why it matters:** Black at `opacity: 0.4` is a muddy grey that fails WCAG AA. Opacity also dims anything nested inside it, including the "Sign up" link.
**Fix:** A solid `hsl(220, 9%, 46%)` (about 4.9:1 on white) replaces the opacity trick. It still reads as secondary and now passes AA. The "Sign up" link keeps its own color.

## Garish color: significant
**Where:** `#000` borders, `#0000FF` button and links, `#FF0000` error
**Why it matters:** Pure black, blue and red are fully saturated and clash. Hex also makes it hard to build a coherent palette.
**Fix:** The palette is now HSL with cool greys and a softer blue (`hsl(221, 83%, 48%)`) to match them. The button has a darker hover shade. Error text is a deeper red (`hsl(0, 70%, 38%)`, AA on white). The page background is a faint cool grey.

## Color alone signals the error: moderate
**Where:** the "Email is required" message
**Why it matters:** Red text alone is invisible to some colorblind users.
**Fix:** An icon, a medium font weight, a red border and a tinted field background now mark the error. The message is wired up with `aria-invalid` and `aria-describedby`.

## Cramped spacing and a boxy container: moderate
**Where:** `.form-container`, inputs, button
**Why it matters:** 15px padding, 3px input padding and a 2px black border make the form look dated and tight.
**Fix:** 32px container padding, 10px/12px input padding, 20px between fields, 24px before the button. Inputs have a 1px light border and 8px radius. The container drops its black border for a two-part soft shadow (a tight ambient layer plus a diffuse one). Inputs get a visible focus ring. The button is a primary action: solid, 600 weight, larger. "Forgot password?" is a tertiary link.

## Small extras
Real `<label for>` and `<form>` markup, a system/Inter font stack replacing bare `Arial`, and `max-width` instead of a fixed 300px so it works on small screens.

## Reference files read
`references/visual-hierarchy.md`, `references/color.md`, `references/typography.md`
