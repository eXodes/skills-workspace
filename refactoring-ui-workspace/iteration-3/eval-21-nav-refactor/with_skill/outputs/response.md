# Navigation refactor

Saved to `component.html` in this folder.

## Borders everywhere: significant
**Where:** 3px black bar border, 2px logo divider, 1px black rule between every item, 2px black Upgrade box
**Why it matters:** Heavy black lines make the bar look like a table and fight the labels. Fewer borders means a lighter interface.
**Fix:** All of them are gone. The bar is white and lifts off the page with a soft two-part shadow instead of a rule. Items are separated by padding and a 4px gap, not lines. The only line left is the 2px accent under the active item.

## Active state signalled by color alone: significant
**Where:** `.nav-item.active a`
**Why it matters:** A blue text change on otherwise identical items is easy to miss. Also, `#0000FF` against black text is close to indistinguishable for some users.
**Fix:** Inactive items are 500 weight in muted grey (`hsl(220, 9%, 46%)`, AA on white). The active item is darker (near-black), 600 weight and has a 2px blue underline. That is three signals (color, weight, accent line), a tab-style indicator that sits on the bar's bottom edge. `aria-current="page"` is added for assistive tech. Navigation links use weight and an indicator instead of blue text, since in dense navigation a link doesn't need to be blue.

## Flat hierarchy among items: moderate
**Where:** logo, five nav items, Upgrade
**Why it matters:** Seven items at 14px/400 all compete equally.
**Fix:** Three levels: the logo is the strongest, the current page next, other pages quiet. Upgrade is the one promotional action, so it gets a solid blue 8px-radius button with a small shadow, pushed to the far right with `margin-left: auto` so it is separate from the navigation links.

## Logo with no personality: moderate
**Where:** `.nav-logo`
**Fix:** A 14px/400 plain word becomes an 18px/700 wordmark with slightly negative letter-spacing, preceded by a 28px rounded gradient mark (blue to violet) with the initial. It is now a link, as a logo normally is. Swap the mark for the real SVG logo when you have one.

## Spacing and layout: minor
**Fix:** The 10px/14px padding became 20px vertical and 12px horizontal. The bar's contents are centered at `max-width: 1200px` with 24px side padding, with 32px between the logo and the items. The sample page content below gets a 24px/700 heading and a solid-grey subline, replacing the 14px/400 heading and the `opacity: 0.5` text.

## Reference files read
`references/visual-hierarchy.md`, `references/typography.md`, `references/finishing-touches.md`
