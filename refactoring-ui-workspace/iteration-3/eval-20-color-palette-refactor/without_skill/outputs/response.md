Refactored color system saved as `component.html`.

**Palette**
- Replaced the five fully saturated colors with tonal scales in CSS variables: indigo (primary), emerald (success), amber (warning), red (danger), cyan (info). Each has light (50/100), mid (500) and dark (700-800) shades.
- Naming is `--<role>-<shade>`, so new components pick shades instead of inventing colors.

**How shades are used**
- **Badges:** light tinted background (100) with dark text (800), as pills. No black borders. Contrast is well above 4.5:1; the old yellow, green and cyan fills with black text were harsh, and white on `#FF0000` was weak.
- **Alerts:** very light tint (50), mid-tone left bar (500), dark text of the same hue (800). The old `#8888FF`/`#88FF88`/`#FF8888` fills are gone.
- **Buttons:** solid 600/700 shades with white text, darker on hover, no dark outline borders. Success uses 700 so white text keeps enough contrast.

**Other**
- System font, 500/600 weights, rounded corners, focus-visible ring on buttons.
- Class names and markup unchanged.
