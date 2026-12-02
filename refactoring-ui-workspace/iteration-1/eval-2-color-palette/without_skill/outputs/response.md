# Building a fintech palette around blue

You need three groups, each with about 9 shades. Don't try to get by with one "blue" and a darker "blue".

## 1. Primary: blue, 9 shades (50 to 900)

Pick a base around 500, then derive the rest by eye, not by mechanical lightening.

| Shade | Use | Example |
|---|---|---|
| 50 | tinted backgrounds, hover rows | `#EFF6FF` |
| 100 | subtle fills, badges | `#DBEAFE` |
| 200 | borders on tinted areas | `#BFDBFE` |
| 300 | disabled, decorative | `#93C5FD` |
| 400 | secondary accents | `#60A5FA` |
| 500 | base: buttons, links | `#3B82F6` |
| 600 | button hover, text links on white | `#2563EB` |
| 700 | pressed, strong text | `#1D4ED8` |
| 800 | dark accents | `#1E40AF` |
| 900 | headings on tint, dark surfaces | `#1E3A8A` |

For fintech trust, shift slightly toward a deeper, less saturated blue (base around `#2563EB` or `#1D4ED8`).

## 2. Neutrals: grays, 9 to 10 shades

Text, borders, backgrounds. Tint them slightly blue (cool grays) so they harmonize with the primary. Roughly: 50 page background, 100 to 200 borders/dividers, 400 placeholder, 500 to 600 secondary text, 800 to 900 body and headings.

## 3. Semantic colors, 5 shades each

- **Green**: positive, gains, success
- **Red**: negative, losses, errors
- **Amber/yellow**: warnings, pending
- Optionally a second accent (teal, violet) for charts and categories

Fintech note: don't rely on red/green alone for gain/loss. Add +/- signs or icons for colorblind users.

## How to build the scale

1. Choose the base (500) and the darkest (900), then fill in the middle.
2. When lightening, **raise lightness and slightly shift hue toward cyan/warmer**, and keep saturation from washing out. When darkening, raise saturation a bit and shift hue toward purple/indigo.
3. Check **contrast**: body text needs at least 4.5:1 (WCAG AA). White text on 600 or darker passes. 500 on white is borderline for small text.
4. Name by number (`blue-500`), not by role (`primary`), so you can reuse shades.
5. Define your palette up front, then **only use values from it**. No ad hoc hex codes.

## Tools

Tailwind's default palette is a good starting point. Use a contrast checker (WebAIM) and a generator (Coolors, Radix Colors) to tune.
