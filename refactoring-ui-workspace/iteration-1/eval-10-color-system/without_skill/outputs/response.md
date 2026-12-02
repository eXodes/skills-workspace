CSS variable color system: primary blue 50-900, neutral 50-900, success/warning/danger/info scales, plus semantic role aliases. The page renders swatches from the variables.

File: `colors.html`

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>SaaS Color System</title>
<style>
  :root {
    /* Primary (blue) */
    --primary-50: #eff6ff;
    --primary-100: #dbeafe;
    --primary-200: #bfdbfe;
    --primary-300: #93c5fd;
    --primary-400: #60a5fa;
    --primary-500: #3b82f6;
    --primary-600: #2563eb;
    --primary-700: #1d4ed8;
    --primary-800: #1e40af;
    --primary-900: #1e3a8a;

    /* Neutrals */
    --neutral-50: #f9fafb;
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
    --success-50: #f0fdf4;
    --success-100: #dcfce7;
    --success-500: #22c55e;
    --success-600: #16a34a;
    --success-700: #15803d;

    /* Warning */
    --warning-50: #fffbeb;
    --warning-100: #fef3c7;
    --warning-500: #f59e0b;
    --warning-600: #d97706;
    --warning-700: #b45309;

    /* Danger */
    --danger-50: #fef2f2;
    --danger-100: #fee2e2;
    --danger-500: #ef4444;
    --danger-600: #dc2626;
    --danger-700: #b91c1c;

    /* Info */
    --info-50: #ecfeff;
    --info-100: #cffafe;
    --info-500: #06b6d4;
    --info-600: #0891b2;
    --info-700: #0e7490;

    /* Semantic roles */
    --bg-app: var(--neutral-50);
    --bg-surface: #fff;
    --border: var(--neutral-200);
    --text: var(--neutral-900);
    --text-muted: var(--neutral-500);
    --link: var(--primary-600);
    --focus-ring: var(--primary-300);
  }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    padding: 40px 24px;
    background: var(--bg-app);
    color: var(--text);
    font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  }
  main { max-width: 960px; margin: 0 auto; }
  h1 { margin: 0 0 32px; }
  h2 { margin: 40px 0 12px; font-size: 1.125rem; }
  .swatches { display: grid; grid-template-columns: repeat(auto-fill, minmax(110px, 1fr)); gap: 12px; }
  .swatch {
    background: var(--bg-surface);
    border: 1px solid var(--border);
    border-radius: 8px;
    overflow: hidden;
    font-size: .75rem;
  }
  .chip { height: 56px; background: var(--c); }
  .swatch div:last-child { padding: 8px; }
  .swatch b { display: block; font-size: .8125rem; }
  .swatch code { color: var(--text-muted); }
</style>
</head>
<body>
<main>
  <h1>Color System</h1>
  <div id="out"></div>
</main>
<script>
  const groups = ["primary", "neutral", "success", "warning", "danger", "info"];
  const css = [...document.styleSheets[0].cssRules].find(r => r.selectorText === ":root").style;
  const vars = [...css].filter(v => v.startsWith("--"));
  const out = document.getElementById("out");
  for (const g of groups) {
    const names = vars.filter(v => v.startsWith(`--${g}-`));
    out.insertAdjacentHTML("beforeend",
      `<h2>${g[0].toUpperCase() + g.slice(1)}</h2><div class="swatches">` +
      names.map(n => `<div class="swatch"><div class="chip" style="--c:var(${n})"></div><div><b>${n.split("-").pop()}</b><code>${css.getPropertyValue(n).trim()}</code></div></div>`).join("") +
      `</div>`);
  }
</script>
</body>
</html>
```
