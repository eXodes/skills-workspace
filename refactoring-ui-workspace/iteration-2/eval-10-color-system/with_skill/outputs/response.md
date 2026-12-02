# CSS color system

Deliverable: `color-system.html` (single self-contained file, same folder). It defines the variables in `:root` and renders swatches with labels and variable names.

## What's in it

- **HSL, not hex.** Every shade is `hsl()`, so scales are built by holding hue roughly fixed and varying lightness and saturation.
- **Primary blue, 10 shades (50 to 900).** Saturation is nudged up in the light tints (so they don't go grey and washed out) and down in the darkest shades. Hue drifts from 214 to 226 as it darkens. Lightness runs about 97% to 24%. Brand color is 500; 600 is used for buttons and links because white on 600 passes 4.5:1.
- **Neutral greys, 10 shades.** Cool-tinted (hue 220) to match the blue, not pure grey. Assigned roles: 50 backgrounds, 200 to 300 borders, 900 / 600 / 500 for primary, secondary and tertiary text.
- **Semantic colors.** Success (green), Danger (red), Warning (amber) and Info (sky), each with 6 shades from 50 to 900. Every status gets a `-bg` / base / `-text` role (for example light tint, strong accent, dark text) so text on tinted backgrounds has enough contrast.
- **Role tokens.** `--color-primary`, `--color-primary-hover`, `--color-primary-active`, `--color-focus-ring`, `--color-bg`, `--color-surface`, `--color-border`, `--color-text`, `--color-text-secondary`, `--color-text-tertiary`, `--color-text-disabled`, plus the status roles. Components should use these, not raw shades.
- **Accessible, not color-alone.** The demo alerts pair color with an icon, bold lead word, and an accent border. Amber warns that 500 is not for text (use 700 on 50).
- **Demo.** Buttons show default, hover, active, focus ring and disabled states from the same variables.

## Reference files read

- `references/color.md`
