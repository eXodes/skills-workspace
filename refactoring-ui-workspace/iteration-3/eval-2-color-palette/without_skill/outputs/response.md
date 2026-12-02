You need roughly 9-10 shades of blue, plus greys and a few semantic colors. A single blue is not enough.

## 1. Primary blue ramp (50-900)

Pick a base around 500-600 (the one you'd use for buttons), then build lighter and darker steps.

| Step | Use | Example |
|---|---|---|
| 50 | Tinted backgrounds | #eff6ff |
| 100 | Hover bg, subtle badges | #dbeafe |
| 200 | Borders on tinted areas | #bfdbfe |
| 300 | Disabled/secondary accents | #93c5fd |
| 400 | Icons, secondary accents | #60a5fa |
| 500 | Focus rings, charts | #3b82f6 |
| 600 | Primary button, links | #2563eb |
| 700 | Button hover, link hover | #1d4ed8 |
| 800 | Text on tinted bg | #1e40af |
| 900 | Dark headings/accents | #1e3a8a |

Tips:
- For fintech, lean to a slightly deeper, less saturated blue (trust, calm) instead of electric blue.
- Check contrast: white text on 600+ passes WCAG AA (4.5:1). Blue text on white needs 600+.
- When adjusting by eye, shift hue slightly (lighter shades toward cyan, darker toward indigo) so ramps look natural, not just washed out or muddy.
- Tools: Tailwind palette, Radix Colors, Leonardo (contrast-based), or the HSL/OKLCH approach (fix hue, step lightness).

## 2. Neutrals (greys), 9-10 shades

Tint them slightly blue (e.g., slate/cool grey) so they harmonize. They'll carry most of your UI: text, borders, backgrounds.
- 50-100: page and card backgrounds
- 200-300: borders, dividers
- 400-500: placeholder, muted text
- 600-700: secondary text
- 800-900: primary text

## 3. Semantic colors (5-6 shades each is enough)

- Success (green): positive balances, completed.
- Danger (red): errors, overdrafts, destructive actions.
- Warning (amber): pending, caution.
- Info can reuse the primary blue.

In fintech, don't rely on color alone for gains/losses. Add icons, +/- signs, and text (accessibility, and color-blind users).

## 4. Process

1. Choose your base (500/600) and check it against white for contrast.
2. Generate the lightest (50) and darkest (900), then fill in the middle.
3. Test in real components: buttons, inputs, alerts, tables, charts.
4. Define as tokens (CSS variables) so you use `--primary-600`, not hex codes.

```css
:root {
  --blue-50:#eff6ff; --blue-100:#dbeafe; --blue-200:#bfdbfe;
  --blue-300:#93c5fd; --blue-400:#60a5fa; --blue-500:#3b82f6;
  --blue-600:#2563eb; --blue-700:#1d4ed8; --blue-800:#1e40af; --blue-900:#1e3a8a;
}
```

## 5. Usage rule

Don't use every shade everywhere. Primary actions: 600. Backgrounds: 50-100. Text: neutrals. Keep blue for actions and emphasis so it stays meaningful.
