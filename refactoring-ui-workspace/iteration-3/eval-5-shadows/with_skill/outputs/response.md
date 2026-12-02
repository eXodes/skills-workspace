## Why they should differ

**Shadow communicates elevation.** The closer an element is to the user, the larger and softer its shadow. A modal and a tooltip sit at very different levels, so the same shadow says the wrong thing about at least one of them.

- A **tooltip** is small and floats just above the content, so a small/medium shadow is enough.
- A **modal** is the topmost layer and takes over the screen. It needs a large, soft shadow (and usually a dim backdrop) to separate it from everything behind it.

Pick a named elevation scale once (sm, md, lg, xl) and assign levels to components. Don't invent a shadow per component.

## Values

**Tooltip: medium or small**
```css
box-shadow:
  0 4px 6px rgba(0, 0, 0, 0.07),
  0 2px 4px rgba(0, 0, 0, 0.06);
```

**Modal: extra large**
```css
box-shadow:
  0 20px 25px rgba(0, 0, 0, 0.1),
  0 10px 10px rgba(0, 0, 0, 0.04);
```
Add a backdrop (`rgba(0,0,0,0.4)`). For a full-screen takeover, 2xl is `0 25px 50px rgba(0,0,0,0.25)`.

## Why two layers
Real shadows have two parts, and combining them looks more natural than one flat blur:
- **Direct shadow:** tight radius, close to the object.
- **Ambient shadow:** softer, more spread out.

The pairs above already combine both.

## Elevation scale to adopt
| Level | Use | Value |
|---|---|---|
| sm | buttons, inputs | `0 1px 3px rgba(0,0,0,.1), 0 1px 2px rgba(0,0,0,.06)` |
| md | dropdowns, popovers, tooltips | `0 4px 6px rgba(0,0,0,.07), 0 2px 4px rgba(0,0,0,.06)` |
| lg | floating cards, sticky elements | `0 10px 15px rgba(0,0,0,.1), 0 4px 6px rgba(0,0,0,.05)` |
| xl | modals, drawers | `0 20px 25px rgba(0,0,0,.1), 0 10px 10px rgba(0,0,0,.04)` |

## Watch out for
- Keep a **consistent light source** (from above): shadows fall downward (positive y-offset), not sideways.
- Don't over-darken; opacity above ~0.25 starts to look heavy.
- On a dark UI, shadows barely show. Use lighter surface colors for elevation instead.

---
Reference files read: `references/depth-and-imagery.md`
