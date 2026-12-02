Recent Transactions empty state with an icon, a clear headline, an explanatory sentence, and primary and secondary actions.

File: `empty-state.html`

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Recent Transactions</title>
<style>
  * { box-sizing: border-box; }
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
    border-radius: 16px;
    box-shadow: 0 1px 3px rgb(0 0 0 / .06);
  }
  .panel > header { padding: 20px 24px; border-bottom: 1px solid #e5e7eb; }
  h2 { margin: 0; font-size: 1.0625rem; }
  .empty { padding: 48px 32px 40px; text-align: center; }
  .art {
    display: grid;
    place-items: center;
    width: 72px;
    height: 72px;
    margin: 0 auto 20px;
    border-radius: 50%;
    background: #eef2ff;
    color: #4f46e5;
  }
  .art svg { width: 32px; height: 32px; }
  h3 { margin: 0 0 8px; font-size: 1.125rem; }
  p { margin: 0 auto 24px; max-width: 36ch; color: #6b7280; line-height: 1.55; }
  .actions { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }
  .btn {
    padding: 10px 18px;
    font: inherit;
    font-weight: 600;
    font-size: .9375rem;
    border-radius: 8px;
    text-decoration: none;
    cursor: pointer;
    transition: background .15s;
  }
  .primary { color: #fff; background: #4f46e5; border: 1px solid #4f46e5; }
  .primary:hover { background: #4338ca; }
  .secondary { color: #4f46e5; background: #fff; border: 1px solid #c7d2fe; }
  .secondary:hover { background: #eef2ff; }
  .btn:focus-visible { outline: 3px solid #a5b4fc; outline-offset: 2px; }
</style>
</head>
<body>
  <section class="panel" aria-labelledby="title">
    <header><h2 id="title">Recent Transactions</h2></header>
    <div class="empty">
      <div class="art" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7h15a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V7Zm0 0 2-3h10l1 3M16 14h2"/></svg>
      </div>
      <h3>No transactions yet</h3>
      <p>Once you send, receive, or spend money, your latest activity will show up here.</p>
      <div class="actions">
        <a class="btn primary" href="#">Add funds</a>
        <a class="btn secondary" href="#">Link a bank account</a>
      </div>
    </div>
  </section>
</body>
</html>
```
