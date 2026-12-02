Here is the single self-contained HTML file (also saved as `stat-card.html`).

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
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    color: #111827;
  }
  .stat-card {
    width: 320px;
    padding: 24px;
    background: #fff;
    border: 1px solid #e5e7eb;
    border-radius: 12px;
    box-shadow: 0 1px 3px rgba(0,0,0,.08), 0 1px 2px rgba(0,0,0,.04);
  }
  .stat-card__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .stat-card__label {
    margin: 0;
    font-size: 14px;
    font-weight: 500;
    color: #6b7280;
  }
  .stat-card__icon {
    width: 36px;
    height: 36px;
    display: grid;
    place-items: center;
    border-radius: 8px;
    background: #eef2ff;
    color: #4f46e5;
  }
  .stat-card__icon svg { width: 20px; height: 20px; }
  .stat-card__value {
    margin: 16px 0 12px;
    font-size: 36px;
    font-weight: 700;
    letter-spacing: -0.02em;
    line-height: 1.1;
    font-variant-numeric: tabular-nums;
  }
  .stat-card__footer {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 13px;
    color: #6b7280;
  }
  .badge {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 2px 8px;
    border-radius: 999px;
    font-size: 13px;
    font-weight: 600;
  }
  .badge--up { background: #dcfce7; color: #15803d; }
  .badge svg { width: 12px; height: 12px; }
</style>
</head>
<body>
  <article class="stat-card">
    <div class="stat-card__header">
      <h2 class="stat-card__label">Monthly Revenue</h2>
      <div class="stat-card__icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
      </div>
    </div>
    <p class="stat-card__value">$12,450</p>
    <div class="stat-card__footer">
      <span class="badge badge--up">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>
        <span><span class="visually-hidden" style="position:absolute;left:-9999px">Up </span>+8.2%</span>
      </span>
      <span>vs last month</span>
    </div>
  </article>
</body>
</html>
```
