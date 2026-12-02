Here is the single self-contained HTML file (also saved as `colors.html`).

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>SaaS Dashboard Color System</title>
<style>
  :root {
    /* Primary (blue) */
    --primary-50:  #eff6ff;
    --primary-100: #dbeafe;
    --primary-200: #bfdbfe;
    --primary-300: #93c5fd;
    --primary-400: #60a5fa;
    --primary-500: #3b82f6;
    --primary-600: #2563eb;
    --primary-700: #1d4ed8;
    --primary-800: #1e40af;
    --primary-900: #1e3a8a;

    /* Neutral greys */
    --neutral-0:   #ffffff;
    --neutral-50:  #f9fafb;
    --neutral-100: #f3f4f6;
    --neutral-200: #e5e7eb;
    --neutral-300: #d1d5db;
    --neutral-400: #9ca3af;
    --neutral-500: #6b7280;
    --neutral-600: #4b5563;
    --neutral-700: #374151;
    --neutral-800: #1f2937;
    --neutral-900: #111827;

    /* Success */
    --success-50:  #f0fdf4;
    --success-100: #dcfce7;
    --success-500: #22c55e;
    --success-600: #16a34a;
    --success-700: #15803d;

    /* Warning */
    --warning-50:  #fffbeb;
    --warning-100: #fef3c7;
    --warning-500: #f59e0b;
    --warning-600: #d97706;
    --warning-700: #b45309;

    /* Danger */
    --danger-50:  #fef2f2;
    --danger-100: #fee2e2;
    --danger-500: #ef4444;
    --danger-600: #dc2626;
    --danger-700: #b91c1c;

    /* Info */
    --info-50:  #ecfeff;
    --info-100: #cffafe;
    --info-500: #06b6d4;
    --info-600: #0891b2;
    --info-700: #0e7490;

    /* Semantic aliases */
    --color-bg:            var(--neutral-50);
    --color-surface:       var(--neutral-0);
    --color-border:        var(--neutral-200);
    --color-text:          var(--neutral-900);
    --color-text-muted:    var(--neutral-500);
    --color-primary:       var(--primary-600);
    --color-primary-hover: var(--primary-700);
    --color-link:          var(--primary-600);
    --color-focus-ring:    var(--primary-300);
  }

  *, *::before, *::after { box-sizing: border-box; }
  body {
    margin: 0;
    padding: 40px 24px;
    background: var(--color-bg);
    color: var(--color-text);
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  }
  main { max-width: 960px; margin: 0 auto; }
  h1 { margin: 0 0 4px; font-size: 28px; }
  h2 { margin: 40px 0 12px; font-size: 18px; }
  p.lead { margin: 0; color: var(--color-text-muted); }
  .row { display: grid; grid-template-columns: repeat(auto-fill, minmax(110px, 1fr)); gap: 12px; }
  .swatch { background: var(--color-surface); border: 1px solid var(--color-border); border-radius: 8px; overflow: hidden; font-size: 12px; }
  .swatch__chip { height: 64px; }
  .swatch__meta { padding: 8px; }
  .swatch__name { font-weight: 600; display: block; }
  .swatch__hex { color: var(--color-text-muted); font-family: ui-monospace, Menlo, monospace; }
  .alerts { display: grid; gap: 8px; margin-top: 12px; }
  .alert { padding: 10px 14px; border-radius: 8px; border: 1px solid; font-size: 14px; }
  .alert--success { background: var(--success-50); border-color: var(--success-100); color: var(--success-700); }
  .alert--warning { background: var(--warning-50); border-color: var(--warning-100); color: var(--warning-700); }
  .alert--danger  { background: var(--danger-50);  border-color: var(--danger-100);  color: var(--danger-700); }
  .alert--info    { background: var(--info-50);    border-color: var(--info-100);    color: var(--info-700); }
  .btn { margin-top: 12px; padding: 9px 16px; border: 0; border-radius: 8px; background: var(--color-primary); color: #fff; font-weight: 600; cursor: pointer; }
  .btn:hover { background: var(--color-primary-hover); }
</style>
</head>
<body>
<main>
  <h1>Color System</h1>
  <p class="lead">CSS custom properties for a SaaS dashboard, blue primary.</p>

  <h2>Primary</h2>
  <div class="row" id="primary"></div>
  <button class="btn">Primary action</button>

  <h2>Neutral</h2>
  <div class="row" id="neutral"></div>

  <h2>Success</h2>
  <div class="row" id="success"></div>
  <h2>Warning</h2>
  <div class="row" id="warning"></div>
  <h2>Danger</h2>
  <div class="row" id="danger"></div>
  <h2>Info</h2>
  <div class="row" id="info"></div>

  <h2>Semantic in use</h2>
  <div class="alerts">
    <div class="alert alert--success">Payment received successfully.</div>
    <div class="alert alert--warning">Your trial ends in 3 days.</div>
    <div class="alert alert--danger">Could not connect to the billing service.</div>
    <div class="alert alert--info">A new version is available.</div>
  </div>
</main>

<script>
  const css = getComputedStyle(document.documentElement);
  const names = [...document.styleSheets[0].cssRules[0].style].filter(n => /^--(primary|neutral|success|warning|danger|info)-/.test(n));
  for (const name of names) {
    const group = name.slice(2).split('-')[0];
    const value = css.getPropertyValue(name).trim();
    document.getElementById(group).insertAdjacentHTML('beforeend',
      `<div class="swatch"><div class="swatch__chip" style="background:var(${name})"></div>` +
      `<div class="swatch__meta"><span class="swatch__name">${name.slice(2)}</span><span class="swatch__hex">${value}</span></div></div>`);
  }
</script>
</body>
</html>
```
