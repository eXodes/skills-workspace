I'm using the code-review guidance for this (security, performance, correctness, maintainability).

## No diff came through

Only the description made it, so I can't give line-level findings yet. Paste the diff or a PR URL (or the file paths) and I'll return a full review. In the meantime, here's what I'll check for a user-preferences cache endpoint. You can self-audit against it now.

## Security

- **AuthN/AuthZ (IDOR).** The endpoint must derive the user from the session or token. It must not trust a `userId` in the path, query, or body. Test that user A can't read or write user B's preferences.
- **Cache key scoping.** Keys must include the user ID, and the tenant ID if the app is multi-tenant. A key like `prefs` or `prefs:{locale}` leaks data across users.
- **Shared-cache headers.** For HTTP caching, check `Cache-Control: private` (never `public`) and `Vary: Authorization` or `Vary: Cookie`. Otherwise a CDN or proxy can serve one user's preferences to another.
- **Write-path validation.** Validate the preferences payload against a schema with an allowlist of keys, size limits, and types. Reject unknown keys. This blocks mass assignment, prototype pollution (`__proto__`), and oversized payloads.
- **CSRF.** If auth is cookie-based and the endpoint mutates state, confirm CSRF protection (SameSite, token).
- **Injection and XSS.** If preference values are rendered later (theme names, display names), check that they are escaped or sanitized. Never build cache keys or queries by string concatenation with user input.
- **Sensitive data.** Don't cache PII or secrets in preferences, and don't log full payloads. Check the TTL against how stale a preference is allowed to be.
- **Rate limiting.** Apply it to both read and write paths.

## Performance and correctness

- **Invalidation on write.** Update or delete the cache entry in the same code path as the DB write. Writing the DB and then failing to invalidate leaves stale preferences.
- **Race conditions.** Look for read-modify-write races. Two concurrent updates should not let a stale value overwrite a newer one. Consider versioning or invalidating rather than writing the cache.
- **Cache stampede.** On a miss for a hot key, many requests hit the DB at once. Use single-flight or request coalescing, or a TTL with jitter.
- **Negative caching.** Decide what happens for users with no stored preferences. Cache defaults deliberately, or you re-query on every request.
- **Bounded size and TTL.** An in-memory cache needs a max size and eviction (LRU), or it leaks memory. Every entry needs a TTL.
- **Multi-instance consistency.** An in-process cache goes stale across instances after a write. Use Redis, short TTLs, or pub/sub invalidation.
- **Failure mode.** If the cache is down, fall back to the DB. Don't return a 500.
- **N+1 and indexes.** The DB lookup should be a single indexed query on user ID. Don't fetch preferences per item in a loop.
- **Payload size.** Return only what the client needs. Add ETag or `If-None-Match` support if clients poll.
- **Tests.** Cover cache hit, miss, invalidate-on-write, cross-user isolation, and the cache-down fallback.

## Output format when you send the diff

Summary, Critical Issues table (file, line, issue, severity), Suggestions table, What Looks Good, and a verdict (Approve, Request Changes, or Needs Discussion).

**Next step:** paste the diff. If it's a hot path or handles PII, say so and I'll weight the review accordingly.

---
Reference files read: `references/code-review.md` (via `SKILL.md` routing).
