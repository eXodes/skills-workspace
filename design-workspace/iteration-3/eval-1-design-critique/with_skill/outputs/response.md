## Design Critique: Finance SaaS Overview Dashboard

**Assumptions** (tell me if wrong): working from your description, no screenshot. Stage is refinement. Users are finance people (analysts, controllers, CFO) who check this daily and want the answer to "are we okay?" fast. Desktop-first.

### Overall Impression
Solid, conventional structure: KPIs on top, trend in the middle, detail at the bottom. That is the right information order for finance. The biggest opportunity is that data density is currently *uniform*. Four equal KPI cards, an oversized chart and a full table all compete, so nothing says "look here first".

### First Impression (2 seconds)
- Likely first draw: the large chart (60% of the page, most ink). Probably wrong. For finance teams the first glance should be on runway and burn rate, which are the "are we safe?" numbers.
- Four equal-weight cards read as four equal facts. Runway is a derived, decision-driving number, not peer to revenue.
- Purpose is clear from structure alone, which is good.

### Usability
| Finding | Severity | Recommendation |
|---------|----------|----------------|
| Chart takes 60% of the page, pushing the transactions table below the fold. Users who come to reconcile or investigate must scroll past a chart every time. | 🔴 Critical | Cut chart to roughly 35-40% height. Keep the table's header and first 5-8 rows visible on a 1080p viewport. |
| Unclear whether the single line chart is revenue, expenses, burn or runway. One line cannot show the relationships between your four KPIs. | 🔴 Critical | Make the chart respond to the KPI cards: clicking a card sets the chart metric (card = tab). Default to the metric that matters most (net burn or cash balance). Allow a compare overlay (revenue vs expenses). |
| 8 sidebar items with no grouping is a lot to scan, and a permanent sidebar eats horizontal width a data-dense screen needs. | 🟡 Moderate | Group into 2-3 labelled sections (Overview, Transactions/Reports, Settings). Allow collapse to an icon rail. Cap primary items at about 5-6, push rest into groups or "More". |
| Global date range, currency and entity controls are not mentioned. Every number on the page depends on them. | 🟡 Moderate | One date-range control top-right of the content area that drives KPIs, chart and table together, shown with a clear "comparing to" period. |
| Table likely needs sort, filter, search and export, none of which were mentioned. | 🟡 Moderate | Add a sticky header, column sort, a search/filter bar above, and CSV export. Right-align numeric columns. |
| Top nav only has logo and avatar, so it is nearly empty. | 🟢 Minor | Use that space for global search, the date range, and notifications. It saves a toolbar row elsewhere. |

### Visual Hierarchy
- **What draws the eye first**: the chart, by size. Should be the KPI row, specifically runway and burn.
- **Reading flow**: top-left to bottom-right Z-pattern works (nav, KPIs, chart, table). Fine, as long as KPIs are visually "louder" than the chart's chrome (grid lines, legends, axis labels).
- **Emphasis**: 
  - KPI cards need a clear internal hierarchy: label (small, muted) < value (large, bold, tabular figures) < delta (colored, with arrow and period, e.g. "+4.2% vs last month").
  - Differentiate cards by meaning. Give runway a status treatment (e.g. green >12 months, amber 6-12, red <6) so it carries the page's single most important signal.
  - Do not use red/green alone for good/bad. Expenses *rising* is not always "red" and revenue rising is not always "green"; define semantics per metric.
- **Density, not clutter**: "Data-dense" is fine for finance users. Control it with spacing rhythm (a 4/8px scale), consistent alignment and few borders, not with more whitespace. Separate groups with space and light background shifts rather than boxes around everything.

### Consistency
| Element | Issue | Recommendation |
|---------|-------|----------------|
| Numbers | Mixed formats (1.2M vs 1,200,000, currency symbols, negative as -$ vs parentheses) are the most common finance-UI trust killer | One format spec: abbreviation rules for cards, full precision in the table, one negative style, tabular (monospaced) numerals everywhere |
| Time periods | Cards, chart and table may each imply a different period | Single shared period, labelled once, visible in each component's subtitle |
| Color | Chart series, status colors and brand color can collide | Reserve red/amber/green for status only. Use a separate neutral-to-blue categorical palette for chart series |
| Cards | 4 cards of identical structure is good, but runway (a duration) and burn (a rate) are unlike revenue (a total) | Keep the same frame, vary the unit display, and ensure each shows the same slots: label, value, delta, optional sparkline |

### Accessibility
- **Color contrast**: Muted gray labels and axis text are the usual failure. Verify 4.5:1 for text under 18px, 3:1 for chart lines and UI borders against the background.
- **Charts**: Line color must not be the only identifier. Add direct labels or distinct markers/dash styles, and provide a "view as table" toggle or accessible data table for screen readers.
- **Status colors**: Pair every red/green with an icon or text ("Down 8%"), for color-blind users (about 8% of men).
- **Touch/pointer targets**: Table row actions and sidebar items at least 24x24 CSS px (WCAG 2.2) and ideally 32-40px on a dense page. Do not drop below that to gain density.
- **Text readability**: Do not go below 12px for table body. Use 14px for data, 12px only for secondary labels. Keep row height at least 40px (comfortable) or 32px (compact toggle).
- **Keyboard**: Sidebar, KPI cards (if clickable), chart tooltip data and table sort headers need visible focus states and logical tab order.

### What Works Well
- Information order (summary, trend, detail) matches how finance users think: "how are we doing, why, show me the rows".
- Exactly four KPIs. Resisting a fifth or sixth keeps the top row scannable.
- Burn rate plus runway together is the right pairing, since runway is the consequence of burn.
- A real table for transactions (not a card list) suits scanning and comparison.

### Priority Recommendations
1. **Rebalance the vertical space** — Shrink the chart from about 60% to about 35-40% and surface the first rows of the table above the fold. Why: users act on the table (investigate, reconcile) as often as they read the trend. Test at 1440x900, the real-world laptop size.
2. **Make KPIs the hero and link them to the chart** — Establish hierarchy inside the cards (value > delta > label), give runway a status treatment, and make each card select what the chart shows. Why: one chart can't tell four stories, and linking removes the need for more charts.
3. **Add a global date range and consistent number formatting** — One period control driving everything, plus one number-format spec with tabular figures. Why: trust. Finance users will abandon a dashboard the moment two numbers look inconsistent.
4. *(Follow-up)* Collapse and group the sidebar, add table tooling (sort, filter, export), and run the accessibility fixes for chart and status colors.

**Next step options**: share a screenshot or Figma link and I will make the findings pixel-specific, or I can run a full WCAG 2.1 AA audit on it.

---
**Reference files read:** `design/SKILL.md`, `design/references/design-critique.md`
