# Cache outage: act now, diagnose after

Consulting the incident-response reference (live incident, triage and comms first) and the debug reference (root-cause method once stable).

## Right now (first 15 minutes)

**1. Triage**
- Provisional severity: **SEV1 if the cache is still down. SEV2 if it is degraded and half of requests are failing.** Raise it if you are unsure. You can downgrade later.
- Name an **Incident Commander** (coordinates, does not debug), a **comms lead**, and **responders** (one or two people on the cache and the services that depend on it).
- Open a war room (a chat channel plus a call). Start a timeline now, even if it is rough.

**2. Mitigate before you diagnose**
- Is the cache still down? Restart or fail over to a replica. Scale it up if it is capacity-bound.
- If you can't restore it quickly, **degrade gracefully**: bypass the cache and read from the source of truth. Check the DB first, because a cold or missing cache usually sends a thundering herd to it.
- Protect the backend: rate limit or shed load, disable non-critical features, and serve stale data where that is safe.
- Check whether a deploy, config change, or flag flip happened shortly before the outage. If so, **roll it back first and ask questions later**.
- When the cache comes back, **warm it gradually** (staged traffic, request coalescing). Otherwise an empty cache can trigger a second outage.

**3. Communicate**
Post the first update within minutes and repeat it on a fixed cadence (every 15-30 minutes). Say what is happening, who is affected, what you are doing, and when the next update is. Keep it factual and don't speculate.

```markdown
## Incident Update: Cache layer outage
**Severity:** SEV[1/2] | **Status:** Investigating
**Impact:** ~50% of requests failing/erroring
**Last Updated:** [HH:MM UTC]

### Current Status
Cache layer is unavailable. About half of requests are affected. Cause not yet known.

### Actions Taken
- Incident declared, IC and responders assigned
- [Restart / failover / bypass in progress]

### Next Steps
- Restore cache service, confirm error rates recover
- Next update at [HH:MM]

### Timeline
| Time | Event |
|------|-------|
| [HH:MM] | Alerts fire / outage detected |
| [HH:MM] | Incident declared |
```

Send a customer-facing note if users can see the impact.

**4. Confirm resolution**
Watch error rate, latency, cache hit rate, and DB load until they have been normal for a sustained window. Then mark the status **Monitoring**, then **Resolved**.

## Then: find out what went wrong

**Preserve evidence first.** Before restarts or autoscaling erase it, capture logs, metrics, heap or core dumps, and config snapshots. Save the timeline.

**Work the debug loop**, with hypotheses tested one at a time:
1. **Reproduce and scope.** When did it start? Which requests failed (cache-dependent paths only)? Which nodes or regions?
2. **Isolate.** Check recent changes first: deploys, config, dependency or version upgrades, infra or network changes, traffic spikes.
3. **Diagnose.** Likely cache failure modes:
   - Memory exhaustion or eviction storm
   - Node crash or OOM kill
   - Connection limit or pool exhaustion
   - Network partition or DNS failure
   - Expired certs or credentials
   - Hot key or traffic surge
   - Failover that didn't work
   - Cascading failure: why did a cache loss take out half of requests? Likely missing timeouts, retries without backoff, or no fallback path.
4. **Find the root cause, not just the trigger.**

**Postmortem (blameless).** Write it within a few days, while memory is fresh. Focus on systems and process, not people.
- Summary, impact (users, duration, business), and a UTC timeline
- Root cause and **5 Whys**, e.g.:
  1. Why did half of requests fail? The cache went down.
  2. Why did that cause failures? Services had no fallback, or the DB couldn't absorb the load.
  3. Why no fallback? Cache was treated as a hard dependency.
  4. Why wasn't that caught? Not covered by failure testing.
  5. Why not? No resilience requirement for dependencies (adjust to your actual findings).
- What went well, what went poorly
- **Action items with owner, priority (P0/P1/P2), and due date.** Likely candidates are timeouts and circuit breakers, graceful degradation, cache HA and failover tests, alerting on cache health and memory, and a runbook for this failure.

## What I need from you
- Is the cache still down?
- Error messages or alert text (exact wording)
- Any deploy or config change in the last day
- Which cache (Redis, Memcached, managed service)?

I can draft the next update or start the postmortem as soon as you share details.

---
**Reference files read:** `references/incident-response.md`, `references/debug.md`
