Here is the self-contained HTML file (also saved as empty-state.html).

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Recent Transactions</title>
<style>
  *, *::before, *::after { box-sizing: border-box; }
  body {
    margin: 0;
    min-height: 100vh;
    display: grid;
    place-items: center;
    padding: 16px;
    background: #f3f4f6;
    font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
    color: #111827;
  }
  .panel {
    width: 100%;
    max-width: 560px;
    background: #fff;
    border: 1px solid #e5e7eb;
    border-radius: 12px;
    box-shadow: 0 1px 3px rgb(0 0 0 / .08);
  }
  .panel header { padding: 20px 24px; border-bottom: 1px solid #e5e7eb; }
  .panel h2 { margin: 0; font-size: 16px; }
  .empty { padding: 48px 24px; text-align: center; }
  .icon {
    width: 64px; height: 64px;
    margin: 0 auto 20px;
    display: grid; place-items: center;
    border-radius: 50%;
    background: #eff6ff;
    color: #2563eb;
  }
  .icon svg { width: 28px; height: 28px; }
  .empty h3 { margin: 0 0 8px; font-size: 18px; }
  .empty p { margin: 0 auto 24px; max-width: 36ch; color: #6b7280; font-size: 14px; line-height: 1.6; }
  .actions { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }
  .btn {
    padding: 10px 16px;
    font: inherit; font-size: 14px; font-weight: 600;
    border-radius: 8px;
    text-decoration: none;
    cursor: pointer;
  }
  .btn.primary { color: #fff; background: #2563eb; border: 1px solid #2563eb; }
  .btn.primary:hover { background: #1d4ed8; }
  .btn.secondary { color: #374151; background: #fff; border: 1px solid #d1d5db; }
  .btn.secondary:hover { background: #f9fafb; }
  .btn:focus-visible { outline: 3px solid #93c5fd; outline-offset: 2px; }
</style>
</head>
<body>
  <section class="panel" aria-labelledby="rt">
    <header><h2 id="rt">Recent Transactions</h2></header>
    <div class="empty">
      <div class="icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/></svg>
      </div>
      <h3>No transactions yet</h3>
      <p>When you send, receive, or move money, your activity will show up here.</p>
      <div class="actions">
        <a class="btn primary" href="#">Add funds</a>
        <a class="btn secondary" href="#">Learn how it works</a>
      </div>
    </div>
  </section>
</body>
</html>
```
