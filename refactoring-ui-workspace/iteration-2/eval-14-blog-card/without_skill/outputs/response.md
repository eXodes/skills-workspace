Here is the single self-contained HTML file (also saved as `blog-card.html`).

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Blog Card</title>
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
  .card {
    width: 100%;
    max-width: 360px;
    overflow: hidden;
    background: #fff;
    border-radius: 12px;
    box-shadow: 0 1px 3px rgba(0,0,0,.08), 0 8px 24px -8px rgba(0,0,0,.12);
    transition: transform .2s, box-shadow .2s;
  }
  .card:hover { transform: translateY(-2px); box-shadow: 0 2px 4px rgba(0,0,0,.08), 0 16px 32px -8px rgba(0,0,0,.18); }
  .card__image {
    aspect-ratio: 16 / 9;
    display: grid;
    place-items: center;
    background: linear-gradient(135deg, #6366f1, #06b6d4);
    color: rgba(255,255,255,.8);
  }
  .card__image svg { width: 48px; height: 48px; }
  .card__body { padding: 20px 24px 24px; }
  .card__tag { font-size: 12px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; color: #4f46e5; }
  .card__title { margin: 8px 0; font-size: 20px; line-height: 1.3; letter-spacing: -0.01em; }
  .card__excerpt { margin: 0 0 20px; font-size: 15px; line-height: 1.6; color: #4b5563; }
  .card__footer { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
  .author { display: flex; align-items: center; gap: 10px; min-width: 0; }
  .author__avatar {
    flex: none;
    width: 36px;
    height: 36px;
    display: grid;
    place-items: center;
    border-radius: 50%;
    background: #e0e7ff;
    color: #4338ca;
    font-size: 13px;
    font-weight: 600;
  }
  .author__name { font-size: 14px; font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .card__link { flex: none; font-size: 14px; font-weight: 600; color: #4f46e5; text-decoration: none; }
  .card__link:hover { text-decoration: underline; }
  .card__link:focus-visible { outline: 3px solid rgba(79,70,229,.4); outline-offset: 2px; border-radius: 4px; }
</style>
</head>
<body>
  <article class="card">
    <div class="card__image" role="img" aria-label="Featured image placeholder">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>
    </div>
    <div class="card__body">
      <span class="card__tag">Design</span>
      <h2 class="card__title">Building design systems that scale with your team</h2>
      <p class="card__excerpt">Lessons from rolling out shared components across five product teams, and the small decisions that kept everything consistent.</p>
      <div class="card__footer">
        <div class="author">
          <span class="author__avatar" aria-hidden="true">JD</span>
          <span class="author__name">Jane Doe</span>
        </div>
        <a class="card__link" href="#">Read More &rarr;</a>
      </div>
    </div>
  </article>
</body>
</html>
```
