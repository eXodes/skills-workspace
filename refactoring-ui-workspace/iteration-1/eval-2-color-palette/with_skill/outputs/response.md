## Build the palette in HSL, with defined shades up front

**Why it matters:** Picking colors ad hoc from a picker gives inconsistent shades. Hex also hides structure. In HSL you fix the hue and tune saturation and lightness, so building a scale is predictable.

### 1. Plan three categories (you need more colors than you think)

| Category | Shades | Use |
|---|---|---|
| **Greys** | 8-10 | text, backgrounds, borders, dividers |
| **Primary (blue)** | 5-10 | buttons, links, active states, focus rings |
| **Accents / semantic** | 3 minimum, ideally 5-7 each | danger (red), warning (amber), success (green), info |

For fintech, success green and danger red matter early (balances, transfers, errors).

### 2. Pick your base, then build a 9-shade scale

Choose the blue that feels right as your main brand color (usually 500), then build lighter and darker steps around it:

| Step | ~Lightness | Use |
|---|---|---|
| 50 | 95% | tinted backgrounds, hover |
| 100 | 90% | light backgrounds |
| 200 | 80% | borders on light surfaces |
| 300 | 70% | disabled, subtle fills |
| 400 | 60% | subtle icons, placeholders |
| 500 | 50% | primary brand |
| 600 | 40% | primary button hover |
| 700 | 30% | pressed / active |
| 800 | 20% | dark text |
| 900 | 10% | very dark text |

```css
--blue-50:  hsl(217, 91%, 95%);
--blue-500: hsl(217, 91%, 60%);
--blue-900: hsl(217, 91%, 20%);
```

Define the whole scale once, then use only those values.

### 3. Fix the lightness trap

HSL lightness isn't perceptual, and changing only lightness yields muddy tints.
- Nudge **saturation up** for lighter tints and **down** slightly for dark shades, so every step reads as a real version of the color.
- Rotate hue slightly: toward brighter hues (cyan-ish) as you lighten, toward purple-ish as you darken. This is why hand-tuned palettes beat algorithmic ones.

### 4. Use cool greys with blue

Pure grey (0% saturation) looks clinical. A blue primary pairs with cool greys, for example `hsl(220, 9%, 46%)` for a mid grey. Cohesion with the brand color makes the UI feel intentional.

### 5. Check accessibility

WCAG AA needs 4.5:1 for normal text and 3:1 for large text.
- Mid-blue (500) may fail as text on white or as a button background with white text. Use 600-700 for text and button fills where needed.
- Don't rely on color alone: pair red/green with icons and text, which matters for gain/loss figures in fintech. Add arrows or +/- signs.

### Start here
Pick the 500 blue, generate 50-900, build a cool-grey scale of 8-10 steps, add red/green/amber at 3-5 shades each, and verify text pairings with a contrast checker.

---
Reference files read: `references/color.md`
