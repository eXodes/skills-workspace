## Elevation System: One Shadow for Two Elevations, moderate

**Where:** modal dialog and tooltip

**Why it matters:** A shadow tells the user how far an element sits above the page. Closer to the user means a larger, softer shadow. A modal and a tooltip sit at different heights, so a shared shadow gives one of them the wrong depth.

## Values

**Tooltip: small/medium (low elevation).** Small, transient, close to the element it labels.

```css
.tooltip {
  box-shadow:
    0 4px 6px rgba(0, 0, 0, 0.07),
    0 2px 4px rgba(0, 0, 0, 0.06);
}
```

If your tooltip is tiny or dark, drop to small: `0 1px 3px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.06)`.

**Modal dialog: extra large (high elevation).** It is the topmost layer and must separate from the backdrop.

```css
.modal {
  box-shadow:
    0 20px 25px rgba(0, 0, 0, 0.1),
    0 10px 10px rgba(0, 0, 0, 0.04);
}
```

For a full-screen modal, `0 25px 50px rgba(0,0,0,0.25)` is the 2xl step.

## Why each shadow has two parts

Both use two layers. The ambient shadow is large and soft. The direct shadow is tight and close to the object. Combined, they look more real than one layer. The direct part gets smaller as elevation drops, and larger as it rises.

## Make it a system

Do not tune shadows case by case. Define a named scale once and use only those values:

| Name | Value | Use |
|---|---|---|
| sm | `0 1px 3px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.06)` | Buttons |
| md | `0 4px 6px rgba(0,0,0,0.07), 0 2px 4px rgba(0,0,0,0.06)` | Dropdowns, popovers, tooltips |
| lg | `0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)` | Floating cards |
| xl | `0 20px 25px rgba(0,0,0,0.1), 0 10px 10px rgba(0,0,0,0.04)` | Modals, drawers |

## Related check

Keep a consistent light source: all shadows fall downward (positive y offset). Do not add a dark overlay to the modal backdrop and expect the shadow alone to carry depth. If your shadows feel too subtle, you can also use color or overlap to imply layers.

---
Reference files read: `references/depth-and-imagery.md`
