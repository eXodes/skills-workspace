## Build three groups, not one blue scale

A UI needs more colors than the primary. For a fintech app, plan three groups.

| Group | Shades | Used for |
|---|---|---|
| **Greys** | 8-10 | Text, backgrounds, borders, dividers |
| **Primary blue** | 9-10 | Buttons, links, focus rings, active states |
| **Accents (semantic)** | 5-7 each | Danger (red), warning (amber), success (green), optionally info |

Greys get the most use, so people most often under-build them. Define everything up front. Do not open the color picker each time you need a lighter blue.

---

## Step 1: Pick the base blue, then work in HSL

Choose the blue that looks right as the main brand color. It sits around step 500-600. Work in HSL, not hex. Keep the hue nearly fixed and vary saturation and lightness.

For fintech, avoid a very bright, saturated blue. A slightly deeper blue (hue 215-225) reads as trustworthy and stays legible. Start with `hsl(221, 83%, 53%)` as step 500.

## Step 2: Build the 9-shade scale

| Step | HSL | Use |
|---|---|---|
| 50 | `hsl(214, 100%, 97%)` | Tinted backgrounds, hover rows |
| 100 | `hsl(214, 95%, 93%)` | Selected-row background, light badges |
| 200 | `hsl(213, 97%, 87%)` | Borders on light tints |
| 300 | `hsl(212, 96%, 78%)` | Disabled fills |
| 400 | `hsl(213, 94%, 68%)` | Subtle icons |
| 500 | `hsl(221, 83%, 53%)` | Primary buttons, links |
| 600 | `hsl(224, 76%, 48%)` | Button hover |
| 700 | `hsl(226, 71%, 40%)` | Pressed, text on light tints |
| 800 | `hsl(224, 64%, 33%)` | Dark text accents |
| 900 | `hsl(224, 64%, 22%)` | Very dark headings, dark surfaces |

These values are a starting point. Judge them by eye and adjust.

## Step 3: Fix the HSL traps

- **Perceptual lightness is uneven.** HSL lightness is not how bright a color looks. Judge shades visually and tweak, not by formula alone.
- **Light shades go grey and muddy** if only lightness changes. Raise saturation for tints (see the 50-300 rows, near 95-100%). Lower it slightly for the darkest shades.
- **Rotate hue slightly across the scale.** Move light tints toward a lighter-looking hue (cyan-ish, around 212-214) and dark shades toward a darker-looking hue (indigo-ish, around 224-226). This is why hand-tuned palettes beat algorithmic ones.

## Step 4: Cool greys to match the blue

Pure grey (0% saturation) looks clinical next to a blue. Use cool greys with a blue tint (hue about 220, saturation 8-14%):

```css
--grey-50:  hsl(220, 20%, 97%);
--grey-100: hsl(220, 16%, 94%);
--grey-200: hsl(220, 14%, 88%);
--grey-300: hsl(220, 12%, 78%);
--grey-400: hsl(220, 10%, 64%);
--grey-500: hsl(220, 9%, 46%);
--grey-600: hsl(220, 12%, 36%);
--grey-700: hsl(220, 16%, 27%);
--grey-800: hsl(220, 22%, 18%);
--grey-900: hsl(220, 30%, 11%);
```

## Step 5: Accents for fintech states

Money apps lean on semantic color: gains, losses, failed transfers, pending.

- **Danger:** red, 5-7 shades. Use for errors, failed payments, destructive actions.
- **Success:** green, 5-7 shades. Use for completed transfers and confirmations.
- **Warning:** amber, 5-7 shades. Use for pending, expiring, and review states.

Each needs at least a light tint for backgrounds, a mid value for icons and borders, and a dark shade for text. Use a dark shade for text on a light tint (e.g. red-800 on red-50), not the mid red.

## Step 6: Accessibility, especially for finance

| Level | Normal text | Large text |
|---|---|---|
| AA | 4.5:1 | 3:1 |
| AAA | 7:1 | 4.5:1 |

- White text on blue-500 is close to the limit. Check it. If it fails, use blue-600 for button fills.
- Do not use the brand blue 500 for small link text on white if it fails. Use blue-600 or 700.
- Do not signal gains and losses by red and green alone. Add an arrow or +/- sign, and for charts, labels or markers. About 8% of men have red-green color blindness.
- Check with the WebAIM Contrast Checker or browser devtools.

## Next actions

1. Lock the base blue, then generate 50-900 by eye using the table.
2. Write the greys and three accent scales as CSS variables.
3. Contrast-check the five most common pairings: body text, link, primary button, error text, success badge.
4. Use only these values from now on.

---
Reference files read: `references/color.md`
