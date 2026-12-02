# Critique: Finance Dashboard Overview

Without seeing a mockup I'm critiquing the structure you described. Flag anything I've assumed wrong.

## What works
- **KPI row above the chart** follows the right order: glance at numbers, then dig into the trend, then the detail.
- **Revenue / expenses / burn / runway** is a coherent set. Finance teams read them together.
- **Table last** is correct: it is reference material, not a headline.

## Main issues

### 1. Hierarchy is flat
Four equal KPI cards say all four matter equally. For most finance teams, **runway** (and burn) is the number that drives decisions. Make it visually dominant, or give it a status colour when it crosses a threshold (e.g. under 6 months).

### 2. KPI cards carry too little
A bare number is not actionable. Each card should have:
- Delta vs previous period (value and %), with direction and colour **plus** an icon or sign (do not rely on colour alone)
- A small sparkline
- Period label ("Last 30 days") so the number is unambiguous

### 3. The chart is too big for its job
60% of the page for one line chart pushes the transactions table below the fold, and it adds little if it shows a single series.
- Shrink it to roughly 35-40% of the viewport height.
- Say what it plots. Revenue vs expenses with burn as a derived gap is more useful than one line.
- Add a date-range control, hover tooltips with exact values, and a comparison overlay (prior period).
- If it plots several series, limit to 3-4 and label lines directly instead of using a legend.

### 4. Eight sidebar items is too many
Group them under 3-4 headings, or demote rarely used ones (Settings, Help) to the bottom or the avatar menu. Consider a collapsible rail so the data gets the width. Highlight the active item clearly.

### 5. Density without structure
Data-dense is fine for finance users, but only with clear structure:
- Use a consistent spacing scale (8px grid) and larger gaps **between** sections than within them.
- Right-align numeric columns and use tabular (monospaced) figures so digits line up.
- Use one number format (thousands separators, currency symbol, decimals) everywhere.
- Limit emphasis: at most one bold/colour accent per card.

### 6. Transactions table
- Sticky header, sortable columns, search and filters (date, category, status).
- Pagination or virtual scrolling; do not render hundreds of rows.
- Show 8-10 rows with a "View all" link rather than the full list.
- Row density toggle (compact/comfortable) suits power users.
- Negative amounts: use a minus sign plus colour, not colour only.

### 7. Top nav is nearly empty
Logo + avatar leaves room for useful things: global search, date/entity selector, and notifications. Put the **global date range** here so it drives the KPIs, chart and table together. Mismatched ranges between components are a common finance-dashboard error.

## States you should design
- Loading (skeletons, not spinners)
- Empty (new account with no transactions)
- Error / stale data ("Updated 2 min ago")
- Zero or negative values (negative cash, runway "N/A")

## Accessibility
- Check contrast of grey secondary text and chart lines (4.5:1 text, 3:1 graphics).
- Provide a data-table alternative or summary text for the chart.
- Keyboard-navigable sidebar, cards and table; visible focus states.

## Responsive
Sidebar collapses to icons or a drawer on tablet. KPI row goes 4 -> 2x2 -> stacked. Table scrolls horizontally with a pinned first column.

## Priority order
1. Make runway/burn the hero, add deltas and sparklines to the KPIs
2. Shrink the chart and let the table appear above the fold
3. Add a global date range in the top nav
4. Group or trim the sidebar
5. Fix number formatting and table behaviour
6. Design loading/empty/error states

## Questions that would sharpen this
- Who is the primary user: CFO, finance analyst, or founder? That changes which KPI leads.
- What does the chart plot?
- Is the desktop width fixed (e.g. 1440) or fluid?
