Here is the self-contained HTML file (also saved as colors.html).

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

    /* Semantic */
    --success-50:  #f0fdf4;
    --success-500: #22c55e;
    --success-700: #15803d;
    --warning-50:  #fffbeb;
    --warning-500: #f59e0b;
    --warning-700: #b45309;
    --danger-50:   #fef2f2;
    --danger-500:  #ef4444;
    --danger-700:  #b91c1c;
    --info-50:     #ecfeff;
    --info-500:    #06b6d4;
    --info-700:    #0e7490;

    /* Roles */
    --color-bg:             var(--neutral-50);
    --color-surface:        var(--neutral-0);
    --color-border:         var(--neutral-200);
    --color-text:           var(--neutral-900);
    --color-text-muted:     var(--neutral-500);
    --color-primary:        var(--primary-600);
    --color-primary-hover:  var(--primary-700);
    --color-primary-subtle: var(--primary-50);
    --color-focus-ring:     var(--primary-400);
  }

  *, *::before, *::after { box-sizing: border-box; }
  body {
    margin: 0;
    padding: 40px 24px;
    font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
    background: var(--color-bg);
    color: var(--color-text);
  }
  main { max-width: 960px; margin: 0 auto; }
  h1 { margin: 0 0 4px; font-size: 28px; }
  h2 { margin: 40px 0 12px; font-size: 18px; }
  p.lead { margin: 0; color: var(--color-text-muted); }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: 12px; }
  .swatch {
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: 8px;
    overflow: hidden;
    font-size: 12px;
  }
  .chip { height: 64px; }
  .meta { padding: 8px; }
  .meta b { display: block; font-size: 12px; }
  .meta code { color: var(--color-text-muted); font-size: 11px; }
  .badges { display: flex; gap: 8px; flex-wrap: wrap; }
  .badge { padding: 4px 10px; border-radius: 999px; font-size: 13px; font-weight: 600; }
  .badge.success { background: var(--success-50); color: var(--success-700); }
  .badge.warning { background: var(--warning-50); color: var(--warning-700); }
  .badge.danger  { background: var(--danger-50);  color: var(--danger-700); }
  .badge.info    { background: var(--info-50);    color: var(--info-700); }
  .btn {
    padding: 8px 16px; border: 0; border-radius: 8px; font: inherit; font-weight: 600;
    color: #fff; background: var(--color-primary); cursor: pointer;
  }
  .btn:hover { background: var(--color-primary-hover); }
  .btn:focus-visible { outline: 3px solid var(--color-focus-ring); outline-offset: 2px; }
</style>
</head>
<body>
<main>
  <h1>Color System</h1>
  <p class="lead">Custom properties for a SaaS dashboard. Primary brand: blue.</p>

  <h2>Primary</h2>
  <div class="grid" id="primary"></div>

  <h2>Neutral</h2>
  <div class="grid" id="neutral"></div>

  <h2>Success</h2>
  <div class="grid" id="success"></div>

  <h2>Warning</h2>
  <div class="grid" id="warning"></div>

  <h2>Danger</h2>
  <div class="grid" id="danger"></div>

  <h2>Info</h2>
  <div class="grid" id="info"></div>

  <h2>In use</h2>
  <div class="badges">
    <span class="badge success">Paid</span>
    <span class="badge warning">Pending</span>
    <span class="badge danger">Failed</span>
    <span class="badge info">Draft</span>
    <button class="btn">Primary action</button>
  </div>
</main>

<script>
  const groups = {
    primary: ["50","100","200","300","400","500","600","700","800","900"],
    neutral: ["0","50","100","200","300","400","500","600","700","800","900"],
    success: ["50","500","700"],
    warning: ["50","500","700"],
    danger:  ["50","500","700"],
    info:    ["50","500","700"],
  };
  const root = getComputedStyle(document.documentElement);
  for (const [name, steps] of Object.entries(groups)) {
    document.getElementById(name).innerHTML = steps.map(s => {
      const v = `--${name}-${s}`;
      return `<div class="swatch"><div class="chip" style="background:var(${v})"></div>` +
        `<div class="meta"><b>${name}-${s}</b><code>${root.getPropertyValue(v).trim()}</code></div></div>`;
    }).join("");
  }
</script>
</body>
</html>
```
