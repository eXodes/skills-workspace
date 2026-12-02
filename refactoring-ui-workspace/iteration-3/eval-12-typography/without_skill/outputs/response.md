Here is the self-contained HTML file (also saved as typography.html).

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Typography System</title>
<style>
  :root {
    --font-sans: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;

    /* Modular scale, ratio 1.25 */
    --text-xs:  0.75rem;
    --text-sm:  0.875rem;
    --text-base: 1rem;
    --text-h3:  1.25rem;
    --text-h2:  1.563rem;
    --text-h1:  1.953rem;

    --leading-tight: 1.2;
    --leading-snug: 1.35;
    --leading-body: 1.6;

    --color-text: #111827;
    --color-text-muted: #6b7280;
    --color-border: #e5e7eb;
  }

  *, *::before, *::after { box-sizing: border-box; }
  body {
    margin: 0;
    padding: 48px 24px;
    font-family: var(--font-sans);
    font-size: var(--text-base);
    line-height: var(--leading-body);
    color: var(--color-text);
    background: #fff;
  }
  main { max-width: 680px; margin: 0 auto; }

  h1, h2, h3 { margin: 0; font-weight: 700; color: var(--color-text); }
  h1 { font-size: var(--text-h1); line-height: var(--leading-tight); letter-spacing: -0.02em; }
  h2 { font-size: var(--text-h2); line-height: var(--leading-tight); letter-spacing: -0.015em; margin-top: 2.5rem; }
  h3 { font-size: var(--text-h3); line-height: var(--leading-snug); font-weight: 600; margin-top: 2rem; }
  p  { margin: 0.75rem 0 0; max-width: 65ch; }

  .caption { font-size: var(--text-sm); color: var(--color-text-muted); line-height: var(--leading-snug); }
  .label {
    display: block;
    font-size: var(--text-xs);
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--color-text-muted);
    margin-bottom: 0.5rem;
  }
  .byline { margin-top: 0.5rem; }
  figure { margin: 2rem 0 0; padding: 1rem 1.25rem; border-left: 3px solid var(--color-border); }
  figure p { margin: 0; }
</style>
</head>
<body>
<main>
  <span class="label">Product update</span>
  <h1>Faster reports, simpler workflows</h1>
  <p class="caption byline">Posted by Dana Reyes on March 4, 2025 &middot; 5 min read</p>

  <p>This quarter we focused on making the everyday tasks in Ledgerly quicker. Reports that used to take half a minute to generate now load in under three seconds, and the new filters remember your last choice.</p>

  <h2>What changed in reporting</h2>
  <p>We rebuilt the reporting engine around incremental updates. Instead of recalculating every figure when you open a dashboard, we now refresh only the numbers that moved since your last visit.</p>

  <h3>Saved views</h3>
  <p>Pin any combination of filters as a saved view and share it with your team. Anyone with access sees the same data, always up to date.</p>

  <h3>Scheduled exports</h3>
  <p>Send a CSV or PDF summary to your inbox every Monday morning, or to any teammate who needs it.</p>

  <h2>What is next</h2>
  <p>Next on the roadmap are custom fields for invoices and a redesigned mobile experience.</p>

  <figure>
    <span class="label">Note</span>
    <p class="caption">Saved views are available on all paid plans. Scheduled exports require the Team plan or higher.</p>
  </figure>
</main>
</body>
</html>
```
