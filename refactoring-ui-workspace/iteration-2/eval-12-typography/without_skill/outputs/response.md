Here is the single self-contained HTML file (also saved as `typography.html`).

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Typography System</title>
<style>
  :root {
    --font-sans: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", sans-serif;

    /* Scale (1.25 ratio, 16px base) */
    --text-xs:   0.75rem;
    --text-sm:   0.875rem;
    --text-base: 1rem;
    --text-lg:   1.25rem;
    --text-xl:   1.5rem;
    --text-2xl:  2rem;
    --text-3xl:  2.5rem;

    --leading-tight: 1.2;
    --leading-snug:  1.35;
    --leading-body:  1.65;

    --color-heading: #111827;
    --color-body:    #374151;
    --color-muted:   #6b7280;
  }

  *, *::before, *::after { box-sizing: border-box; }
  body {
    margin: 0;
    padding: 64px 24px;
    background: #fff;
    font-family: var(--font-sans);
    font-size: var(--text-base);
    line-height: var(--leading-body);
    color: var(--color-body);
    -webkit-font-smoothing: antialiased;
  }
  article { max-width: 680px; margin: 0 auto; }

  h1, h2, h3 { color: var(--color-heading); margin: 0; }
  h1 { font-size: var(--text-3xl); line-height: var(--leading-tight); font-weight: 800; letter-spacing: -0.025em; margin-bottom: 16px; }
  h2 { font-size: var(--text-2xl); line-height: var(--leading-tight); font-weight: 700; letter-spacing: -0.02em; margin: 48px 0 12px; }
  h3 { font-size: var(--text-xl);  line-height: var(--leading-snug);  font-weight: 600; letter-spacing: -0.01em; margin: 32px 0 8px; }
  p  { margin: 0 0 1.25em; max-width: 65ch; }
  .lead { font-size: var(--text-lg); line-height: 1.55; color: var(--color-muted); }
  .label {
    display: block;
    margin-bottom: 8px;
    font-size: var(--text-xs);
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #2563eb;
  }
  .caption { font-size: var(--text-sm); line-height: 1.5; color: var(--color-muted); }
</style>
</head>
<body>
  <article>
    <span class="label">Product update</span>
    <h1>Faster reports, clearer insights</h1>
    <p class="lead">This release rebuilds our reporting engine so your team can answer questions in seconds instead of minutes.</p>

    <h2>What changed</h2>
    <p>Reports now load incrementally, so you see the first rows while the rest of the data is still being calculated. Large workspaces with several million events see the biggest improvement, often cutting wait times by more than half.</p>
    <p>We also rewrote the filter bar. Filters can be combined, saved, and shared with a single link, which means fewer one-off exports and fewer questions in chat.</p>

    <h3>Saved views</h3>
    <p>Pin any combination of filters, columns, and date ranges as a saved view. Teammates with access see the same data without any setup.</p>

    <h3>Scheduled delivery</h3>
    <p>Send a report to your inbox or a Slack channel every Monday morning. Delivery times respect each recipient's timezone.</p>

    <p class="caption">Figures based on internal benchmarks across 120 workspaces, measured in October.</p>
  </article>
</body>
</html>
```
