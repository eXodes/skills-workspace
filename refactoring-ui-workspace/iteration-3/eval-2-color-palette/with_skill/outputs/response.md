## Short answer

Build **three groups** of colors, each with a defined scale, in **HSL**, then only ever use those values. Don't pick shades ad hoc with a color picker.

## 1. Plan for more colors than you think

| Group | Shades | Used for |
|---|---|---|
| **Greys** | 8-10 | text, backgrounds, borders, dividers |
| **Primary (blue)** | 9-10 | buttons, links, focus rings, active states |
| **Semantic accents** | 3-7 each | danger (red), warning (amber), success (green), info |

For a fintech app, greens and reds also carry meaning (gain/loss). Give them full scales too, not just one hex each.

## 2. Work in HSL, not hex
Keep the hue fixed (about 217 for a trustworthy blue) and vary saturation and lightness. In hex you'd be guessing.

## 3. Build the 9-shade blue scale
Pick the shade that looks right as your brand button color first (that's your 500), then build outward.

```css
:root {
  --blue-50:  hsl(214, 100%, 97%);  /* hover tints, light backgrounds */
  --blue-100: hsl(214, 95%, 93%);
  --blue-200: hsl(213, 95%, 85%);   /* borders on light bg */
  --blue-300: hsl(212, 92%, 74%);
  --blue-400: hsl(217, 90%, 64%);
  --blue-500: hsl(221, 83%, 53%);   /* primary button */
  --blue-600: hsl(224, 76%, 46%);   /* hover */
  --blue-700: hsl(226, 71%, 38%);   /* pressed */
  --blue-800: hsl(226, 64%, 30%);   /* dark text on light */
  --blue-900: hsl(224, 64%, 22%);
}
```

Notes on those numbers:
- **Light shades:** lightness alone makes tints look grey and muddy, so saturation is nudged up toward the light end.
- **Dark shades:** slightly lower saturation, and the hue drifts toward indigo (blues look darker perceptually). This is what makes a hand-made palette look better than an algorithmic one.
- **HSL lightness isn't perceptual.** Eyeball the scale: if two steps look too close, move one further away.

## 4. Use tinted greys, not pure grey
Your brand is cool (blue), so use **cool greys** with a slight blue hue (about 220, 8-15% saturation) so greys and blue feel related.

```css
--grey-50:  hsl(220, 20%, 98%);
--grey-100: hsl(220, 16%, 95%);
--grey-200: hsl(220, 14%, 90%);
--grey-300: hsl(218, 12%, 82%);
--grey-400: hsl(218, 11%, 65%);
--grey-500: hsl(220, 9%, 46%);
--grey-600: hsl(220, 12%, 36%);
--grey-700: hsl(220, 16%, 27%);
--grey-800: hsl(221, 20%, 18%);
--grey-900: hsl(222, 28%, 11%);
```

## 5. Add semantic colors
Give each of red, amber, green (and teal/blue for info) at least light (50-100 backgrounds), medium (500), and dark (700-800 text). Pattern: light tinted background plus dark same-hue text for alerts and badges.

## 6. Accessibility
- Normal text needs 4.5:1 (AA); large text 3:1.
- Blue-500 on white is fine for a button with white text, but a medium blue is often too light for **small body-size link text**. Use 600 or 700 there.
- Don't use color alone for gain/loss. Pair green/red with +/- signs and arrow icons, since red-green color blindness is common.

## 7. Process tips
- Define the whole palette once in CSS variables or your design tokens.
- You rarely need all 9 shades of every hue, but build them anyway; you will reach for the in-between ones.
- Avoid pure saturated primaries (#0000FF, #FF0000); they look garish.

---
Reference files read: `references/color.md`
