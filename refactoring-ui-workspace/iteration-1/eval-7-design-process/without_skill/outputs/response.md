# Beating design paralysis

You're second-guessing because every choice feels open-ended. **Remove choices upfront with constraints**, then pick from a short list.

## 1. Start with function, not looks

Design a feature, not a layout. Begin with the actual task a user does and the content it needs. Skip the shell (nav, sidebar). Use real content, not lorem ipsum.

## 2. Work low-fidelity first

Sketch in grayscale, even on paper. Decide structure and hierarchy before color and fonts. Details come later, and cheap changes beat expensive ones.

## 3. Predefine a small system

Make decisions once, up front, then reuse:

- **Type scale**: about 6-8 sizes, e.g. 12, 14, 16, 18, 24, 30, 36, 48.
- **Spacing scale**: 4, 8, 12, 16, 24, 32, 48, 64.
- **Colors**: one primary (9 shades), one neutral gray set (9 shades), semantic colors (red, green, amber).
- **Font**: one good sans-serif (Inter, system UI). Two weights.
- **Shadows**: 3 to 5 levels. **Radius**: pick one or two.

Now "what size should this be?" becomes "which of 8 sizes?" Much easier.

## 4. Don't aim for perfect

- Pick the first reasonable option and move on.
- Ship, then iterate. Design is not final until users touch it.
- Limit options to 2 to 3 candidates and compare them side by side.

## 5. Borrow

Study apps you like (Linear, Stripe, Notion). Copy the patterns. Use Tailwind or Radix as a baseline so the defaults are already good.

## 6. Timebox

Give each decision a short limit, such as 5 minutes. A decent choice now beats a perfect choice later.
