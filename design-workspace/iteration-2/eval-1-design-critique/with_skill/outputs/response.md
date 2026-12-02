## Design Critique: Finance Overview Dashboard

I'm working from your description, not a screenshot, so some findings are conditional. Assumed stage: refinement. Audience: finance teams who scan this daily.

### Overall Impression
The structure is the right one for a finance overview: KPIs first, trend second, detail third. The biggest opportunity is that the chart takes 60% of the page, which pushes the transactions table below the fold. The chart and the 8-item sidebar are also competing with the KPIs for attention.

### Usability
| Finding | Severity | Recommendation |
|---------|----------|----------------|
| Chart takes ~60% of the page, so the transactions table starts below the fold. Finance users often scan transactions to reconcile or investigate a number. | 🔴 Critical | Cut the chart to roughly 30-35% of the viewport height (about 280-320px). Show 5-8 table rows above the fold, or make the chart collapsible. |
| KPI cards show a number but, as described, no comparison. Burn rate and runway mean little without a delta or target. | 🔴 Critical | Add a delta vs. the previous period (for example "+4.2% vs. last month") plus a status cue (up/down arrow, not color alone). Add a sparkline only if it helps. |
| Burn rate and runway are related, but they're presented as 4 equal cards. Runway is the number that triggers action. | 🟡 Moderate | Group them visually (revenue/expenses, then burn/runway), or give runway slightly more weight. |
| One chart with no stated controls. Users will want a date range, comparison period, and metric toggle. | 🟡 Moderate | Put a date-range picker and metric toggle in the chart header. Keep the range synced with the KPI row so the two always agree. |
| 8 sidebar items is at the upper edge of scannable. Items without grouping slow lookup. | 🟡 Moderate | Group into 2-3 labeled sections. Allow collapse to an icon rail so the data area gets back ~200px of width. |
| No mention of table tools: sort, filter, search, export. In a transactions table these are core tasks. | 🟡 Moderate | Add a sticky header, column sorting, a search/filter bar, and CSV export. |
| Top nav holds only logo and avatar. | 🟢 Minor | Consider using the empty space for global search, a date range, or a notifications icon. |

### Visual Hierarchy
- **What draws the eye first**: Most likely the large chart, because of its size. That's the wrong target. The KPI row should win, since it answers "how are we doing?" in two seconds.
- **Reading flow**: Top-left logo, then KPI row, then down into the chart, then the table. This is a clean F-pattern. The risk is that the sidebar's 8 items pull the eye left before the KPIs get read.
- **Emphasis**: Give KPI values the largest type on the page (for example 28-32px semibold) with the label small and muted above. Keep the chart's gridlines and axes quiet so the line itself carries the emphasis. In dense layouts, use weight and color contrast for hierarchy, not extra borders on every container.
- **Density**: Data-dense is fine for this audience, but density needs rhythm. Use a consistent spacing scale (for example 8/16/24px) and larger gaps between the KPI row, chart, and table than within each section. Without that, the page reads as one block.

### Consistency
| Element | Issue | Recommendation |
|---------|-------|----------------|
| Numbers | Financial figures in KPIs, chart tooltips, and table can drift in format. | Use one format everywhere: same currency symbol, thousands separators, decimal places, and negative notation (minus sign or parentheses, not both). |
| Number alignment | Mixed alignment in the table makes columns hard to compare. | Right-align numeric columns and use tabular figures (`font-variant-numeric: tabular-nums`). |
| Card styling | KPI cards, chart container, and table can end up with different radii, borders, and padding. | Use the same surface style for all three, or none, and one padding value. |
| Color semantics | Red/green for negative/positive can conflict with brand or chart colors. Note that for expenses, "up" is not necessarily "good." | Define semantic colors once. Make "good/bad" depend on the metric, not on the direction of the arrow. |

### Accessibility
- **Color contrast**: Check that muted labels and gridlines meet 4.5:1 for text and 3:1 for chart lines and UI components. Light-gray secondary text on cards is the usual failure in dense dashboards.
- **Color alone**: Red/green deltas fail for color-blind users (about 8% of men). Add an icon or +/- sign.
- **Chart**: A line chart is not accessible to screen readers by default. Provide a text summary (for example "Revenue rose 12% over the last 6 months") and a data table alternative, and ensure tooltips work on keyboard focus, not hover only.
- **Touch targets / click targets**: Sidebar items, table row actions, and filter chips should be at least 24x24px (WCAG 2.2 minimum) and ideally 32-44px.
- **Text readability**: Dense tables tempt 11-12px text. Keep 13-14px as the floor, with row height of at least 40px (a compact toggle can go to 32px).
- **Keyboard**: Provide a skip-to-content link so users bypass the 8 nav items, visible focus rings, and sortable headers that are real buttons.

### What Works Well
- The information order (summary, trend, detail) matches how finance users think: overview first, drill down second.
- Four KPIs is a good number. It's few enough to scan without effort.
- Choosing a line chart for time-series trend data is correct.
- A persistent left sidebar suits a product with many sections.

### Priority Recommendations
1. **Shrink the chart and bring the table up** — Resize the chart to about 30-35% of the viewport and make sure part of the transactions table is visible without scrolling. This directly restores the table as a working tool.
2. **Make the KPI row carry the story** — Give each card a delta vs. the previous period, a status cue that isn't color-only, and the biggest type on the page. Treat runway as the headline number.
3. **Control the density with structure, not removal** — Group the sidebar into labeled sections (collapsible to icons), unify number formatting and alignment, and use a consistent spacing scale with larger gaps between the three main sections.

Questions that would sharpen this: Is this a laptop-first experience (typical width 1440px)? Do users mostly monitor (glance) or investigate (drill in)? A monitoring-first screen should push harder on the KPI row and keep the chart small. An investigation-first screen should give more room to the table and filters.

---
Reference files read: `design/SKILL.md`, `design/references/design-critique.md`.
