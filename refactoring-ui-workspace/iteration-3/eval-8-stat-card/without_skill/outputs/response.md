Here is the self-contained HTML file (also saved as stat-card.html).

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Stat Card</title>
<style>
  *, *::before, *::after { box-sizing: border-box; }
  body {
    margin: 0;
    min-height: 100vh;
    display: grid;
    place-items: center;
    background: #f3f4f6;
    font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
    color: #111827;
  }
  .stat-card {
    width: 320px;
    padding: 24px;
    background: #fff;
    border: 1px solid #e5e7eb;
    border-radius: 12px;
    box-shadow: 0 1px 3px rgb(0 0 0 / .08), 0 1px 2px rgb(0 0 0 / .04);
  }
  .stat-label {
    margin: 0;
    font-size: 14px;
    font-weight: 500;
    color: #6b7280;
  }
  .stat-value {
    margin: 8px 0 16px;
    font-size: 36px;
    font-weight: 700;
    letter-spacing: -0.02em;
    line-height: 1.1;
    font-variant-numeric: tabular-nums;
  }
  .stat-footer {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 13px;
    color: #6b7280;
  }
  .stat-change {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 2px 8px;
    border-radius: 999px;
    background: #dcfce7;
    color: #15803d;
    font-weight: 600;
  }
  .stat-change svg { width: 12px; height: 12px; }
</style>
</head>
<body>
  <article class="stat-card">
    <h2 class="stat-label">Monthly Revenue</h2>
    <p class="stat-value">$12,450</p>
    <div class="stat-footer">
      <span class="stat-change">
        <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 10V2M2.5 5.5 6 2l3.5 3.5"/></svg>
        <span><span class="visually-hidden" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">Up </span>+8.2%</span>
      </span>
      <span>vs last month</span>
    </div>
  </article>
</body>
</html>
```
