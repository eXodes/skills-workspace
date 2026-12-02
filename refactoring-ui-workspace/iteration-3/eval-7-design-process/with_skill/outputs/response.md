## What's happening

This is **decision fatigue**. Choosing from unlimited values (any color, any font size) means every decision is open-ended, so you second-guess each one. The fix is not better taste; it's **fewer choices**.

## Approach

### 1. Limit your choices with systems
Define a small set of values up front and only use those. Candidate systems:
- Font sizes (type scale)
- Font weights
- Line heights
- Colors (a palette with defined shades)
- Spacing (margin/padding scale)
- Widths and heights
- Shadows (elevation scale)
- Border radii and widths
- Opacity

You don't need all of them on day one. Introduce each one when you first need it, and avoid making the same low-level decision twice.

### 2. Decide with a comparison window
1. Make your best guess (say a 16px icon).
2. Compare with the neighbors on the scale (12px and 24px).
3. If the middle looks best, done. If an outer one looks better, shift the window and repeat.

Options are few and clearly different, so the right one stands out.

### 3. Start with a feature, not the shell
Don't start by designing the nav, sidebar, and logo. Design one real piece of functionality (e.g. "search for a flight") with the fields and actions it needs. You'll learn what the navigation must hold afterward.

### 4. Hold off on detail
- Sketch in low fidelity first (even a thick marker makes fine details impossible to obsess over).
- **Design in grayscale.** Without color you have to use size, spacing, and contrast for hierarchy, which gives a stronger layout.
- Add color, shadows, and fonts later.

### 5. Pick a personality once
Decide the feel early so it settles many choices at once:
- **Font:** serif for elegant/trustworthy; rounded sans for playful; neutral sans for clean.
- **Color:** blue for safe and trusted, green for money/health, dark for serious.
- **Border radius:** none for formal, large for friendly. Pick one and be consistent.
- **Copy tone** should match.

Use these as a gut check, not a formula.

### 6. Don't design too much up front
Design a simple version of the next feature, build it, fix real problems in the working UI, then move on. Skip nice-to-haves you're not ready to build, and leave edge cases (empty states, errors) until you meet them.

## Next actions
- Pick a type scale and a spacing scale today (10 minutes).
- Choose one brand color and build its shade scale.
- Sketch one feature in grayscale.

---
Reference files read: `references/design-process.md`
