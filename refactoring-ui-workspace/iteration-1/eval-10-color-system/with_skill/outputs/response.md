# CSS color system

Deliverable: `color-system.html` (single file; variables in `:root`, swatches rendered from the live computed values).

## What it defines

- **Primary (blue), 10 steps, 50 to 900.** Brand color is 500. Filled buttons use 600 (white text passes AA). Links use 700. Tints and focus rings use 50 to 200.
- **Neutral (cool grey), 10 steps.** Hue 220 matches the blue brand, which keeps the greys cohesive. Text hierarchy is 900 (primary), 600 (secondary), 500 (tertiary), all AA on white. Borders use 200 and the page uses 50.
- **Semantic scales, 10 steps each.** Danger (red), warning (amber), success (green), and info (teal). Info is teal so it is not confused with primary actions.
- **Role aliases.** `--bg-page`, `--text-secondary`, `--action`, `--focus-ring` and others. Components consume these, so re-theming is one edit.
- **Demo.** Alerts and buttons use the system.

## Principles applied

- **HSL, not hex.** The scales are easy to read and adjust.
- **Saturation rises toward light tints.** Light shades stay vivid instead of going grey and muddy.
- **Hue shifts across the scale.** Blue drifts from 214 toward 226 as it darkens. Warning shifts from yellow toward orange as it darkens. This avoids the flat look of purely algorithmic palettes (perceptual lightness).
- **More colors than you think.** A full scale per color, not a single brand color plus a couple of greys.
- **Accessibility.** Light warning and success mid-shades are flagged as unsuitable for white text. The alerts use the 900 shade on the 50 background for contrast.
- **Not color alone.** Alerts pair color with a left accent border and a bold title. The note on each semantic scale says to add an icon and text.
- **Spacing scale and shadow.** Swatch cards use 4/8/12/24/48px steps and one small shadow, not borders.

## Caveats

- Contrast ratios were reasoned from lightness values and not machine-checked. Verify pairs in a contrast checker before shipping.
- A dark-mode set is not included. Add it by remapping the role aliases.

## Reference files read
- `references/color.md`
- `references/layout-spacing.md`
- `references/depth-and-imagery.md`
- `references/finishing-touches.md`
- `references/visual-hierarchy.md`
- `references/typography.md`
