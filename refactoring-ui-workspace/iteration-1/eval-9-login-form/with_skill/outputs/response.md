# Login form

Deliverable: `login-form.html` (single file, embedded CSS).

## Design decisions

- **Primary action is obvious.** "Sign In" is the only solid, full-width, brand-blue button (white on `blue-600`, about 6:1 contrast). "Forgot your password?" is a tertiary action, so it is a plain link, not a button.
- **No ambiguous spacing.** Label to input is 8px. Between field groups is 24px. Each label clearly belongs to its input.
- **Link placement.** The forgot link sits on the baseline of the password label row, right-aligned, where users look when they are stuck. It is not a heavy block under the button.
- **Max-width, not a fluid fraction.** The card is `max-width: 400px; width: 100%`, so it does not stretch on wide screens.
- **Generous padding.** 40px inside the card, and a 32px gap between the intro and the first field.
- **Hierarchy by color and weight.** Heading is 24px/700. The intro is 14px grey. Labels are 14px/600. Input text is 16px, which also avoids iOS zoom.
- **Depth.** The card gets a medium two-part shadow, with no border, on a tinted grey page. Inputs get a subtle inset shadow (darker on top) so they read as recessed. The button gets a top highlight plus a small drop shadow, so it reads as raised.
- **Focus states, not color alone.** Inputs show a border change plus a 4px tinted ring on `:focus-visible`. The link gets an underline on hover and focus.
- **Accessibility.** Real `<label for>`, correct `type` and `autocomplete` values, `required`. Placeholder grey is darkened to pass contrast.
- **Cool greys.** All greys use hue 220, which matches the blue brand color.

## Reference files read
- `references/visual-hierarchy.md`
- `references/layout-spacing.md`
- `references/typography.md`
- `references/color.md`
- `references/depth-and-imagery.md`
- `references/finishing-touches.md`
