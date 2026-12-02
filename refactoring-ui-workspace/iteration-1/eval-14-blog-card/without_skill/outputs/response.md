Blog card with gradient image placeholder, category tag, title, excerpt, avatar-initials author with date, and a Read More link.

File: `blog-card.html`

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Blog Card</title>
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
  .card {
    width: 100%;
    max-width: 380px;
    overflow: hidden;
    background: #fff;
    border-radius: 16px;
    box-shadow: 0 1px 3px rgb(0 0 0 / .08), 0 8px 24px rgb(0 0 0 / .06);
    transition: transform .2s, box-shadow .2s;
  }
  .card:hover { transform: translateY(-3px); box-shadow: 0 2px 6px rgb(0 0 0 / .08), 0 16px 32px rgb(0 0 0 / .1); }
  .image {
    aspect-ratio: 16 / 9;
    background: linear-gradient(135deg, #6366f1, #ec4899);
  }
  .body { padding: 24px; }
  .tag { font-size: .75rem; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; color: #4f46e5; }
  h2 { margin: 8px 0; font-size: 1.25rem; line-height: 1.3; }
  .excerpt { margin: 0 0 20px; color: #4b5563; line-height: 1.6; font-size: .9375rem; }
  footer { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
  .author { display: flex; align-items: center; gap: 10px; }
  .avatar {
    display: grid;
    place-items: center;
    width: 36px;
    height: 36px;
    border-radius: 50%;
    background: #e0e7ff;
    color: #4338ca;
    font-size: .8125rem;
    font-weight: 700;
  }
  .name { font-size: .875rem; font-weight: 600; }
  .date { font-size: .75rem; color: #6b7280; }
  .more { font-size: .875rem; font-weight: 600; color: #4f46e5; text-decoration: none; }
  .more:hover { text-decoration: underline; }
  .more:focus-visible { outline: 2px solid #4f46e5; outline-offset: 3px; border-radius: 2px; }
</style>
</head>
<body>
  <article class="card">
    <div class="image" role="img" aria-label="Featured image placeholder"></div>
    <div class="body">
      <span class="tag">Design</span>
      <h2>Five habits of teams that ship consistent interfaces</h2>
      <p class="excerpt">Consistency is rarely about tooling. We look at the small, repeatable habits that keep design and code in step as a product grows.</p>
      <footer>
        <div class="author">
          <span class="avatar" aria-hidden="true">AR</span>
          <div>
            <div class="name">Amara Reyes</div>
            <div class="date">Mar 12, 2025 · 6 min read</div>
          </div>
        </div>
        <a class="more" href="#">Read More &rarr;</a>
      </footer>
    </div>
  </article>
</body>
</html>
```
