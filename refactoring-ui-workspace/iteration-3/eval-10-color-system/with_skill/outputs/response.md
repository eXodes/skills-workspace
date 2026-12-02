# SaaS dashboard color system

File: `color-system.html` (self-contained, in this folder). It defines the CSS variables and renders every swatch, a live demo, and a contrast table.

## What is in it
- **Six palettes, ten steps each (50 to 900):** blue (primary), cool grey (neutral), success (green), warning (amber), danger (red), info (sky). Each step is a custom property such as `--blue-600`.
- **Semantic roles on top:** `--color-text`, `--color-text-secondary`, `--color-surface`, `--color-border`, `--color-primary`, `--color-primary-hover`, `--color-focus-ring`, `--color-danger-bg`, and so on. Components use roles. Raw steps stay as the source of truth, so a rebrand changes one mapping.

## Principles applied

## HSL, not hex — significant
Every step is `hsl(h s% l%)`. Hue stays near-fixed within a palette, lightness steps down evenly, so the scale is readable and tweakable.

## Perceptual lightness — moderate
Light tints get more saturation (blue-50 is 100%) so they do not look washed out. Dark shades ease off. Blue hue drifts from 214 (light) to 226 (dark), warning amber from 48 to 22, so ramps feel hand-made rather than algorithmic. Amber is not simply "yellow at 50%": it needs its own lightness steps to reach readable text colors.

## Cool greys for a blue brand — moderate
Greys sit at hue 210 to 221 with 9 to 39% saturation, not pure `0%`. They match the blue, so borders, text, and surfaces feel cohesive. Ten greys cover page bg (50), borders (200 to 300), tertiary text (500), secondary (600), and primary text (900).

## Accessible without ugly — significant
Measured ratios (shown in the page table):
- Primary text grey-900 on grey-50: 17.0:1. Secondary grey-600: 7.3:1. Tertiary grey-500: 4.6:1 (AA).
- Link text blue-700: 6.4:1. White on the blue-600 primary button: 5.2:1.
- Each semantic badge uses the 800 step on the 100 step (6.4 to 6.8:1), not the vivid 500 step. Rule: bright mid-steps are for fills and icons, dark steps for text.

## Not color alone — moderate
Demo badges include a dot, and the label text states the status ("Paid", "Failed"). In real UI, pair danger/success with an icon and message.

## Skipped
Dark mode mapping and alpha/overlay tokens. Add a second set of `--color-*` roles under `prefers-color-scheme: dark` when needed (steps stay the same).

---
Reference files read: `references/color.md`.
