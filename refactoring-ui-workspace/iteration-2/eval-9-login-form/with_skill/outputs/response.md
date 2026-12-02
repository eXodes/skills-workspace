# Login form

Deliverable: `login-form.html` (single self-contained file, same folder).

## Design decisions

- **Unambiguous spacing.** Label to input is 8px; field to field is 20px; last field to button is 32px. Each label sits closer to its own input than to anything else.
- **Button hierarchy.** "Sign In" is the only solid, high-contrast element (blue-600, white text, about 6:1). "Forgot your password?" is a tertiary action, styled as a plain link, not a button.
- **Link placement.** The forgot link sits on the password label row, on the baseline. It shows up where users need it without adding a row or competing with the button.
- **Max-width, not a fluid fraction.** The card is `max-width: 400px; width: 100%`, padded 40px.
- **Inputs read as inset.** Inset shadow, 44px height, 16px text, light 1px border. The 16px size also stops iOS zoom on focus. Focus gets a 4px blue-100 ring plus a blue border, not just a color change, so it is clearly visible.
- **Labels kept.** There are only two fields and they are ambiguous without a label, so labels stay; they are 14px / 600 in grey-700 (secondary). The subtitle is grey-500, tertiary.
- **Raised card.** White on a cool tinted grey page, with a two-part medium shadow.
- **Scales.** Type 14/16/24; spacing 8/20/24/32/40. The blue and grey palettes share a cool hue.

## Reference files read

- `references/visual-hierarchy.md`
- `references/layout-spacing.md`
- `references/depth-and-imagery.md`
- `references/color.md`
