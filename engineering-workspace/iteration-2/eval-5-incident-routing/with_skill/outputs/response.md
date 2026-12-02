**Reference files read:** `references/incident-response.md` (plus `SKILL.md` for routing). No others.

---

# Cache outage: act now, investigate after

Half of requests failing means **SEV2, likely SEV1** if it is getting worse. Treat it as SEV1 until you know otherwise. Mitigate first. Root cause comes after.

## Next 15 minutes

1. **Declare the incident.** Open a channel or war room and page on-call.
2. **Assign roles.**
   - **IC:** one person who decides and does not debug.
   - **Comms:** one person who writes updates.
   - **Responders:** the people investigating.
3. **Post a first update.** Don't wait for full facts. Use this shape:
   - **Severity:** SEV1/2 | **Status:** Investigating
   - **Impact:** about 50% of requests failing, cache layer down
   - **Actions:** the team is engaged and looking at the cache
   - **Next update:** in 15 to 30 minutes
4. **Start a timeline** (UTC) in the channel. Log every action with a time. The postmortem depends on it.

## Mitigate (stop the bleeding)

- **Check whether the cache is really down.** Look at the process or node, the network, memory (OOM or eviction storm) and connection limits.
- **Restart or fail over.** Promote a replica or restart the node if that is safe.
- **Protect the database.** A cold or missing cache sends every read to the DB, so the DB may be the next thing to fall over.
  - Rate-limit or shed load.
  - Serve stale data or degrade non-critical features.
  - Warm the cache gradually after recovery. Do not let all traffic hit it cold at once.
- **Roll back** if a deploy or config change preceded the failure.
- **Bypass the cache** with a flag, if the app can run without it and the DB can take the load.
- **Confirm recovery** with error rate, latency and cache hit ratio. Keep the status at "Monitoring" before you call it "Resolved".

## Find out what went wrong (while mitigating, then after)

**Gather evidence right now, before restarts wipe it.**
- Cache logs, metrics (memory, CPU, connections, evictions, hit rate, latency) and the exact time errors began.
- Recent deploys, config changes, infra or provider events, and traffic spikes in the hour before.
- Application errors: timeouts, connection pool exhaustion, retry storms.

**Ask these questions.**
- What changed just before the first error?
- Did the cache fail first, or did something upstream push it over (a hot key, a stampede, a bad deploy)?
- Why did a cache failure take out half the requests? That points to missing timeouts, no fallback, no circuit breaker, or the DB being unable to absorb the load.

**After resolution, write a blameless postmortem.**
- Summary, impact (who, how long, business cost), timeline, root cause.
- **5 whys:** symptom, then each cause, down to the systemic root.
- What went well, what went poorly.
- Action items, each with an owner, a priority (P0 to P2) and a due date.

Focus on systems and process, not on people.

## Things to keep in mind

- Updates stay factual: what we know, what we did, what is next, and when the next update is. No speculation.
- Don't hunt for root cause while users are still failing, unless the cause is also the fix.

**Tell me:** what the cache is (Redis, Memcached, managed), what you see in its metrics, and whether anything deployed recently. I can draft the status updates or work through the diagnosis with you.
