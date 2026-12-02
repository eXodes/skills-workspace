Shadows communicate elevation: how far an element floats above the page. A tooltip and a modal sit at very different heights, so the shadow should differ.

## Why different

- **Tooltip:** small, transient, close to the element it labels. It sits only slightly above the surface. Small, tight shadow.
- **Modal:** large, takes over the screen, sits well above everything with a backdrop. Large, soft, diffuse shadow, which signals greater distance and separates it from the page.

Using the same shadow flattens the hierarchy: either the tooltip looks too heavy or the modal looks glued to the page.

## Suggested values

**Tooltip (low elevation)**
```css
box-shadow:
  0 1px 3px rgba(0, 0, 0, 0.12),
  0 1px 2px rgba(0, 0, 0, 0.08);
```
Small y-offset, small blur.

**Modal (high elevation)**
```css
box-shadow:
  0 20px 25px -5px rgba(0, 0, 0, 0.10),
  0 10px 10px -5px rgba(0, 0, 0, 0.04);
```
Large y-offset and blur. Negative spread keeps it from looking boxy. Also dim the page behind it:

```css
.backdrop { background: rgba(17, 24, 39, 0.5); }
```

## Principles

1. **Higher elevation means larger blur and larger y-offset.** Distance from the surface grows the shadow.
2. **Keep opacity low** (4-15%). Heavy dark shadows look dated and dirty.
3. **Light comes from above:** use a positive y-offset and little or no x-offset.
4. **Layer two shadows:** a tight, darker one (contact shadow) plus a wide, soft one (ambient) looks more natural.
5. **Define a scale** and reuse it (e.g., sm / md / lg / xl) rather than hand-picking per component.

## Scale example

```css
--shadow-sm: 0 1px 2px rgba(0,0,0,.08);
--shadow-md: 0 4px 6px -1px rgba(0,0,0,.10), 0 2px 4px -2px rgba(0,0,0,.06);
--shadow-lg: 0 10px 15px -3px rgba(0,0,0,.10), 0 4px 6px -4px rgba(0,0,0,.05);
--shadow-xl: 0 20px 25px -5px rgba(0,0,0,.10), 0 8px 10px -6px rgba(0,0,0,.05);
```
Tooltip: `sm` or `md`. Modal: `xl`.

On dark themes, shadows are barely visible, so lean on lighter surface colors or borders to show elevation.
