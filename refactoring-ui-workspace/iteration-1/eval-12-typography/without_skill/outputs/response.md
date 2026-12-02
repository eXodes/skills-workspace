Typography system via custom properties: size scale, line heights, colors; demo shows label, h1-h3, lead and body paragraphs, and a caption.

File: `typography.html`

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
    --text-xs: .75rem;
    --text-sm: .875rem;
    --text-base: 1rem;
    --text-xl: 1.25rem;
    --text-2xl: 1.5rem;
    --text-4xl: 2.25rem;
    --leading-tight: 1.2;
    --leading-snug: 1.35;
    --leading-normal: 1.65;
    --color-heading: #111827;
    --color-body: #374151;
    --color-muted: #6b7280;
    --color-accent: #4f46e5;
  }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    padding: 64px 24px;
    background: #fff;
    color: var(--color-body);
    font-family: var(--font-sans);
    font-size: var(--text-base);
    line-height: var(--leading-normal);
  }
  article { max-width: 65ch; margin: 0 auto; }
  h1, h2, h3 { color: var(--color-heading); margin: 0; }
  h1 { font-size: var(--text-4xl); font-weight: 800; line-height: var(--leading-tight); letter-spacing: -.025em; margin-bottom: 16px; }
  h2 { font-size: var(--text-2xl); font-weight: 700; line-height: var(--leading-snug); letter-spacing: -.015em; margin: 48px 0 12px; }
  h3 { font-size: var(--text-xl); font-weight: 600; line-height: var(--leading-snug); margin: 32px 0 8px; }
  p { margin: 0 0 1.25em; }
  .lead { font-size: var(--text-xl); line-height: 1.5; color: var(--color-muted); margin-bottom: 32px; }
  .label {
    display: block;
    margin-bottom: 8px;
    font-size: var(--text-xs);
    font-weight: 600;
    letter-spacing: .08em;
    text-transform: uppercase;
    color: var(--color-accent);
  }
  .caption { font-size: var(--text-sm); line-height: 1.5; color: var(--color-muted); }
</style>
</head>
<body>
  <article>
    <span class="label">Product update</span>
    <h1>Faster reports, fewer clicks</h1>
    <p class="lead">Our March release rebuilds the reporting workflow around the questions teams ask most.</p>

    <h2>What changed in reporting</h2>
    <p>Reports now load in under two seconds for datasets of up to a million rows. Filters stay applied when you switch between views, and saved views can be shared with a single link.</p>
    <p>We also removed three screens from the export flow. Choosing a format and a date range now happens in one dialog, so a scheduled report takes about half a minute to set up.</p>

    <h3>Scheduled delivery</h3>
    <p>Send any report to your inbox or a Slack channel daily, weekly, or monthly. Recipients without an account see a read-only version.</p>
    <p class="caption">Figure 1. Median report load time dropped from 6.4s to 1.8s across all workspaces.</p>

    <h3>Getting started</h3>
    <p>Open any existing report and choose Share to try the new delivery options. Nothing changes for current schedules, and they continue to run as before.</p>
  </article>
</body>
</html>
```
