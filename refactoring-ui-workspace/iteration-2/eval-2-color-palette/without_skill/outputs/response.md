# Building a blue-based fintech palette

You need more than one blue. A usable system has **primary + neutrals + semantic colors**, each with a scale of shades.

## 1. Pick the base blue
Choose a mid-tone blue that looks right on buttons, e.g. `#2563EB`. For fintech, trust-signaling, slightly deep blues work well. Avoid fully saturated neon blue.

## 2. Build a 9 to 10 step scale (50 to 900)
Generate lighter and darker shades of the base. Example:

| Step | Hex | Use |
|---|---|---|
| 50 | #EFF6FF | tinted backgrounds |
| 100 | #DBEAFE | hover backgrounds, badges |
| 200 | #BFDBFE | borders on tinted areas |
| 300 | #93C5FD | disabled / decorative |
| 400 | #60A5FA | icons, secondary accents |
| 500 | #3B82F6 | accents, focus rings |
| 600 | #2563EB | **primary buttons, links** |
| 700 | #1D4ED8 | hover / pressed |
| 800 | #1E40AF | text on light tints |
| 900 | #1E3A8A | dark headings, dark surfaces |

Tips:
- Work in **HSL/OKLCH**. Tweak lightness for steps, and shift hue slightly (lighter shades toward cyan, darker toward indigo) so it does not look muddy.
- Reduce saturation at the extremes.
- Tools: Tailwind palette, Radix Colors, Leonardo, Coolors, Huetone.

## 3. Neutrals (essential for fintech: lots of tables and numbers)
A 9 to 10 step gray scale. Slightly blue-tinted grays (slate/cool gray) harmonize with the primary.

## 4. Semantic colors
Each with ~3 to 5 shades (light bg, border, main, dark text):
- **Success** (green): positive balance, completed
- **Danger** (red): errors, failed, negative
- **Warning** (amber): pending, caution
- **Info**: can reuse blue

Do not rely on color alone for meaning (add icons or text) for accessibility.

## 5. Accessibility
- Body text vs background: **4.5:1** minimum. Large text and UI components: 3:1.
- White text on 600 blue passes; verify each pairing with a contrast checker.
- Dark mode needs its own mapping, not just inverted.

## 6. Usage rules
- Primary blue only for main actions and key interactive elements, so it keeps meaning.
- Define as design tokens (`--color-primary-600`) and use semantically (`--color-action`).
- Optionally add one accent color, but start without it.

## Steps
1. Pick base (600).
2. Generate the scale.
3. Add neutrals + semantic scales.
4. Check contrast.
5. Tokenize.
