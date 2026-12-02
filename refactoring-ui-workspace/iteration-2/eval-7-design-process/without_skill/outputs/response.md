# Escaping design paralysis

Paralysis comes from having unlimited options. Fix it by **removing choices up front with constraints** and deciding in systems, not one pixel at a time.

## 1. Start with a system, not a blank canvas
Define a small set of tokens once, then only pick from them:
- **Type scale**: e.g. 12, 14, 16, 20, 24, 32, 48
- **Spacing scale**: 4, 8, 12, 16, 24, 32, 48, 64
- **Colors**: 1 primary (with shades), a gray scale, and semantic colors (success, warning, danger)
- **Radii, shadows**: 2 to 3 each
- **Fonts**: one family (a system font or Inter is fine)

If a value is not in the scale, you do not use it.

## 2. Work in a sensible order
1. **Features and flows first**, not the look. Sketch low-fidelity, grayscale.
2. Design one screen or feature at a time, in the real context.
3. **Black and white first**; add color last. It forces hierarchy via size, weight, spacing.
4. Add details (shadows, borders, icons) once structure works.

## 3. Lean on proven defaults
- Copy from products you admire, borrow palettes (Tailwind, Radix), and adopt a component library or design system.
- Defaults are good enough. Convention beats originality for most UI.

## 4. Decide quickly, iterate later
- Timebox choices: pick, move on. Most decisions are reversible.
- Do not polish early. Ship a rough version and refine with real content and feedback.
- Design with real data, not lorem ipsum.

## 5. Second-guessing checklist
- Does it fit the scale? Is hierarchy clear (squint test)? Is contrast accessible? If yes, it is done.

## Next action
Write your scales (type, spacing, color) on one page today, then design your first screen using only those values.
