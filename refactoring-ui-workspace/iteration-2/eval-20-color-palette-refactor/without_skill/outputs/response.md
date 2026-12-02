Saved as `component.html`.

**Palette:** each pure hue became a small shade ramp as CSS variables (50/100/600/700/800), built on the Tailwind-style scales: indigo (primary), emerald (success), amber (warning), red (danger), cyan (info).

**Pattern**
- **Badges and alerts:** pale tinted background (50 or 100) with dark same-hue text (800). Saturated colors are reserved for the alert left border (600) and solid buttons. This keeps contrast high (all text pairs at or above 4.5:1) without neon fills.
- **Buttons:** solid 600/700 fills with white text and darker hover. Success uses 700 so white text passes contrast.
- **Removed** the dark 2px borders, `#8888FF`/`#88FF88`/`#FF8888` alert fills and black text.

**Polish:** badges are pills at 13px/600, alerts have radius and padding, buttons are borderless, 600 weight, with focus outlines. No markup changes.
