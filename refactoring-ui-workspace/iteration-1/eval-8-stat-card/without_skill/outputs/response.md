Stat card with icon, muted label, large tabular-nums value, and a green pill showing +8.2% with an up arrow and a "vs last month" cue.

File: `stat-card.html`

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Stat Card</title>
<style>
  :root {
    --bg: #f3f4f6;
    --card: #fff;
    --text: #111827;
    --muted: #6b7280;
    --border: #e5e7eb;
    --green-bg: #dcfce7;
    --green-fg: #15803d;
    --accent: #4f46e5;
  }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    min-height: 100vh;
    display: grid;
    place-items: center;
    background: var(--bg);
    font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
    color: var(--text);
  }
  .stat-card {
    width: 320px;
    padding: 24px;
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: 16px;
    box-shadow: 0 1px 2px rgb(0 0 0 / .05), 0 4px 12px rgb(0 0 0 / .05);
  }
  .stat-card header {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 16px;
  }
  .icon {
    display: grid;
    place-items: center;
    width: 40px;
    height: 40px;
    border-radius: 10px;
    background: color-mix(in srgb, var(--accent) 12%, white);
    color: var(--accent);
  }
  .icon svg { width: 20px; height: 20px; }
  .label {
    margin: 0;
    font-size: .875rem;
    font-weight: 500;
    color: var(--muted);
  }
  .value {
    margin: 0 0 12px;
    font-size: 2.25rem;
    font-weight: 700;
    letter-spacing: -.02em;
    font-variant-numeric: tabular-nums;
  }
  .change {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: .8125rem;
    color: var(--muted);
  }
  .badge {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 2px 8px;
    border-radius: 999px;
    background: var(--green-bg);
    color: var(--green-fg);
    font-weight: 600;
  }
  .badge svg { width: 12px; height: 12px; }
</style>
</head>
<body>
  <article class="stat-card">
    <header>
      <span class="icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
      </span>
      <h2 class="label">Monthly Revenue</h2>
    </header>
    <p class="value">$12,450</p>
    <div class="change">
      <span class="badge">
        <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 10V2M2.5 5.5 6 2l3.5 3.5"/></svg>
        <span><span class="sr-only" style="position:absolute;left:-9999px">Up </span>+8.2%</span>
      </span>
      vs last month
    </div>
  </article>
</body>
</html>
```
