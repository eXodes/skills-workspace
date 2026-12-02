# Layout Critique: Finance Dashboard Overview

I'm working from your description only, so this is structural feedback rather than visual polish (color, type, spacing).

## What works

- **KPI row on top.** Revenue, expenses, burn rate and runway are the right four numbers. They are the answer to "are we okay?", and they sit where the eye lands first.
- **Chart above table.** Trend first, detail second. This is the correct reading order for finance.
- **Familiar shell.** Top nav plus left sidebar is a convention finance users already know.

## Main problems

### 1. The chart is too big for what it does (high)
At 60% of the page, the chart pushes the transactions table below the fold. Users who come to act (review, reconcile, flag) must scroll past a chart they've already read.
- Cut the chart to roughly 35-40% of the viewport height.
- Or keep it large and make the table a dedicated tab or page.

### 2. KPI cards show a number but no context (high)
Four cards in a row usually means four big numbers. Finance users need the delta.
- Add change vs. prior period (value and %), with direction and color **and** an icon or sign (not color alone).
- Add a sparkline if space allows.
- **Runway** and **burn rate** are related. Consider visually pairing them, or showing runway as "14 months at current burn".
- Make cards clickable so they filter the chart below.

### 3. Chart ambiguity (high)
A single "line chart" is undefined. What does it plot?
- If it plots several metrics (revenue, expenses, burn), lines will tangle. Limit to 2-3 series, or let the selected KPI card drive the chart.
- Needs: date-range picker, granularity toggle (day/week/month), labelled axes with currency and units, tooltips with exact values, and a legend that can toggle series.
- Direct-label lines rather than relying on a legend.

### 4. Eight sidebar items is borderline (medium)
Eight is workable but at the edge. Flat lists get ignored.
- Group into 2-3 labelled sections (e.g. Overview / Reporting / Settings).
- Collapse to icon-only to reclaim width for the data. Dense screens need the horizontal space.
- Highlight the active item clearly.

### 5. Transactions table at the bottom (medium)
Tables in data-dense screens fail on controls, not on rows.
- Needs: sticky header, sortable columns, search, filters (date, category, status, amount), pagination or virtual scroll, and a clear empty and loading state.
- **Right-align numeric columns** and use tabular (monospaced) figures so decimals line up.
- Show negatives consistently (minus sign or parentheses, not color alone).
- Cap the visible rows, with "View all transactions" linking to a full page.
- Consider dense/comfortable row-height toggle.

### 6. Density without hierarchy (medium)
"Data-dense" is fine for finance. The risk is everything having equal weight.
- Pick one primary focal point (the KPI row or the chart, not both at equal strength).
- Use whitespace and grouping to separate the three zones (KPIs, trend, detail) instead of borders everywhere.
- Limit type sizes and weights to a short scale. KPI value large, labels small and muted.
- Reduce chrome: light borders, minimal shadows, no decorative fills.

### 7. Top nav is underused (low)
Logo plus avatar leaves the top bar mostly empty. This is prime space for:
- Global search
- Date range / entity / currency selector (applies to the whole page)
- Notifications, help

Moving the global date range here frees space in the chart header.

## Things not covered by your description

- **Responsive behavior.** Dense dashboards break at tablet widths. Decide: KPI cards 4 to 2x2 to stacked, sidebar collapses, table scrolls horizontally with a pinned first column.
- **States.** Loading (skeletons), empty (new account), error, and stale data (show "last updated").
- **Accessibility.** Chart needs a text or table alternative, contrast on muted labels, keyboard access to tooltips, no color-only meaning.
- **Export / share.** Finance teams will want CSV/PDF export on the chart and table.
- **Trust.** Show data source, currency, and timestamp. Finance users distrust numbers they can't trace.

## Suggested revised structure

```
[Top nav: logo | global search | date range + entity | notifications | avatar]
[Sidebar: grouped, collapsible] | [KPI x4 with deltas + sparklines]
                                 | [Chart ~35-40%, driven by selected KPI]
                                 | [Transactions: filters + sortable table, ~8-10 rows, "View all"]
```

## Priorities

1. Shrink the chart and surface the table.
2. Add deltas and context to KPI cards.
3. Define chart behavior (series, range, tooltips).
4. Add table controls and right-aligned tabular numbers.
5. Group or collapse the sidebar.

If you share a screenshot or Figma link, I can get specific on spacing, contrast and type.
