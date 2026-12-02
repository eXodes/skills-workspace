Saved to `component.html`.

**Palette**
- The five pure-RGB colors are replaced by five scales in Tailwind-style values: indigo (primary), emerald (success), amber (warning), red (danger) and sky (info).
- Each scale has five stops, defined as CSS variables. 50 is a tint for backgrounds, 200 a soft border, 600 the accent or solid fill, 700 text on tints and hover, 900 dark text on tints.

**Components**
- **Badges:** Pale tint background, dark text of the same hue, and a thin tinted border, in a pill shape. They were solid neon with a dark outline. Text contrast is well above 4.5:1. The old yellow and cyan badges needed black text to be readable.
- **Alerts:** Tint backgrounds with a 4px accent edge, rounded corners and dark same-hue text. The old `#8888FF`, `#88FF88` and `#FF8888` fills were loud and gave muddy contrast.
- **Buttons:** One solid fill each with white text and no heavy dark border. Success uses the darker emerald (`-700`) so white text keeps contrast of about 5:1. Hover states and focus rings are added.
- **Typography:** Badges are 12px semibold, buttons are 14px semibold, and the system font replaces Arial.
- **Note:** The warning and info colors are only used in badges, so no warning or info alert or button was added.
