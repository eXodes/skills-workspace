Here is the single self-contained HTML file (also saved as `empty-state.html`).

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
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    color: #111827;
  }
  .panel {
    width: 100%;
    max-width: 560px;
    background: #fff;
    border: 1px solid #e5e7eb;
    border-radius: 12px;
    box-shadow: 0 1px 3px rgba(0,0,0,.06);
  }
  .panel__header { padding: 20px 24px; border-bottom: 1px solid #e5e7eb; }
  .panel__header h2 { margin: 0; font-size: 16px; font-weight: 600; }
  .empty { padding: 48px 32px 56px; text-align: center; }
  .empty__icon {
    width: 72px;
    height: 72px;
    margin: 0 auto 20px;
    display: grid;
    place-items: center;
    border-radius: 50%;
    background: #eff6ff;
    color: #2563eb;
  }
  .empty__icon svg { width: 32px; height: 32px; }
  .empty h3 { margin: 0 0 8px; font-size: 18px; font-weight: 600; }
  .empty p { margin: 0 auto 24px; max-width: 360px; font-size: 14px; line-height: 1.6; color: #6b7280; }
  .actions { display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; }
  .btn {
    padding: 10px 18px;
    border-radius: 8px;
    font: inherit;
    font-size: 14px;
    font-weight: 600;
    text-decoration: none;
    cursor: pointer;
    transition: background .15s;
  }
  .btn--primary { background: #2563eb; color: #fff; border: 1px solid #2563eb; }
  .btn--primary:hover { background: #1d4ed8; }
  .btn--secondary { background: #fff; color: #374151; border: 1px solid #d1d5db; }
  .btn--secondary:hover { background: #f9fafb; }
  .btn:focus-visible { outline: 3px solid rgba(37,99,235,.4); outline-offset: 2px; }
  .help { margin-top: 20px; font-size: 13px; color: #6b7280; }
  .help a { color: #2563eb; text-decoration: none; }
  .help a:hover { text-decoration: underline; }
</style>
</head>
<body>
  <section class="panel" aria-labelledby="tx-title">
    <div class="panel__header"><h2 id="tx-title">Recent Transactions</h2></div>
    <div class="empty">
      <div class="empty__icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/></svg>
      </div>
      <h3>No transactions yet</h3>
      <p>Once you send or receive money, your activity will show up here so you can keep track of it.</p>
      <div class="actions">
        <a class="btn btn--primary" href="#">Add funds</a>
        <a class="btn btn--secondary" href="#">Send money</a>
      </div>
      <p class="help">Need a hand getting started? <a href="#">Read the guide</a></p>
    </div>
  </section>
</body>
</html>
```
