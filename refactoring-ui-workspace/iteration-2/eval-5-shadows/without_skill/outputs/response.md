# Shadows for a modal vs a tooltip

They should differ because shadows signal **elevation**: how far an element floats above the page. A modal is high and large. A tooltip is small and close to its trigger.

## Modal (high elevation)
Large offset, large blur, soft, layered. Plus a backdrop dim.

```css
.modal {
  box-shadow:
    0 20px 25px -5px rgb(0 0 0 / 0.10),
    0 8px 10px -6px rgb(0 0 0 / 0.10);
}
.backdrop { background: rgb(0 0 0 / 0.4); }
```

## Tooltip (low elevation)
Small offset and blur, tight.

```css
.tooltip {
  box-shadow:
    0 4px 6px -1px rgb(0 0 0 / 0.10),
    0 2px 4px -2px rgb(0 0 0 / 0.10);
}
```

## Why different
- **Hierarchy/depth**: bigger y-offset and blur means higher above the surface. A modal sits above everything, so it needs a large soft shadow. A tooltip is just above its anchor.
- **Same shadow breaks the mental model**: a tooltip that looks as elevated as a modal feels heavy and distracting. A modal with a tooltip shadow does not separate from the page.
- **Scale**: a large shadow on a tiny element looks like a smudge.
- **Realism**: use two layers (a tight, darker contact shadow plus a larger ambient one). Keep opacity low (8 to 15%), and shift the y-offset more than x (light from above).

## A small scale to reuse
| Level | Use | Value |
|---|---|---|
| 1 | cards, buttons | `0 1px 3px rgb(0 0 0/.1), 0 1px 2px rgb(0 0 0/.06)` |
| 2 | dropdowns, tooltips | `0 4px 6px -1px rgb(0 0 0/.1), 0 2px 4px -2px rgb(0 0 0/.1)` |
| 3 | popovers | `0 10px 15px -3px rgb(0 0 0/.1), 0 4px 6px -4px rgb(0 0 0/.1)` |
| 4 | modals | `0 20px 25px -5px rgb(0 0 0/.1), 0 8px 10px -6px rgb(0 0 0/.1)` |

On dark themes, shadows are less visible, so rely on lighter surface colors for elevation.
