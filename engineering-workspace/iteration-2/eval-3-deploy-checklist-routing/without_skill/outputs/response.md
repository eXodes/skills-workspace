# Production Launch: Pre-Flight Checks and Rollback Plan

## Pre-flight checklist

**Code and build**
- CI green on the exact commit being deployed (build, unit, integration, lint, type checks).
- Artifact is immutable and versioned (image tag or SHA, never `latest`).
- Dependency and container vulnerability scan clean; no critical CVEs.
- PR approved, merged to the release branch, changelog written.

**Config and secrets**
- Every env var, secret, and feature flag exists in prod (diff against staging).
- Secrets come from a secret manager, not baked into the image or repo.
- Prod points at prod dependencies (DB, queues, third-party APIs), not staging.
- Resource requests/limits, replica count, and autoscaling set from load test numbers.

**Data**
- Migrations tested against a prod-sized copy.
- Migrations are backward compatible (expand/contract): old code must still work on the new schema, since that is what makes rollback possible.
- Fresh backup taken and restore verified.
- Rollout order decided: migrate first, then deploy code.

**Reliability**
- Health/readiness/liveness probes implemented and accurate (readiness checks dependencies, liveness does not).
- Graceful shutdown handles SIGTERM and drains in-flight requests.
- Timeouts, retries with backoff, and circuit breakers on all outbound calls.
- Idempotency for anything retried (payments, writes, message consumers).
- Load tested at expected peak plus headroom.
- Rate limiting and request size limits in place.

**Security**
- AuthN/AuthZ enforced on every endpoint; service-to-service auth (mTLS or tokens).
- Network policies or security groups are least privilege.
- No sensitive data in logs.
- TLS, CORS, and security headers configured.

**Observability**
- Structured logs with request/trace IDs, shipped to central logging.
- Dashboards: request rate, error rate, latency (p50/p95/p99), saturation (CPU, memory, connections), queue depth.
- Alerts on error rate, latency, and crash loops, routed to a real on-call.
- Distributed tracing wired up.
- Synthetic or smoke check on the critical path.

**Ops readiness**
- Runbook exists: what it does, dependencies, common failures, how to restart.
- On-call knows the launch time. Avoid Friday afternoon and peak traffic windows.
- Stakeholders and dependent teams notified; support has a heads-up.
- Deploy owner, rollback decider, and comms owner named.

## Rollout strategy (reduces how often you need rollback)

1. Deploy dark (no traffic), run smoke tests against it.
2. Canary at 1-5% traffic, watch for 10-15 minutes.
3. Ramp 25% then 50% then 100%, with a hold at each step.
4. Keep the old version running until the new one has proven stable.

Put risky behavior behind a feature flag so you can turn it off without a deploy.

## Rollback plan

**Triggers (agree on these before launch, not mid-incident)**
- Error rate above baseline by a set margin (for example 5xx > 1-2% for 5 minutes).
- p95 latency above X ms, or SLO burn rate exceeded.
- Crash loops, OOM kills, failing readiness.
- Data corruption or wrong results on a critical path.
- Any security issue.

**Decision rule:** if triggered and the cause is not obvious within about 10 minutes, roll back first and diagnose after. Do not debug in prod while users are failing.

**Mechanics (pick what fits your platform)**

| Layer | Action |
|---|---|
| Traffic | Shift weight back to the old version (load balancer, service mesh, ingress) |
| Feature flag | Disable the flag, fastest option, no deploy |
| Deployment | Redeploy previous artifact tag (`kubectl rollout undo deployment/<svc>` or your pipeline's rollback job) |
| Config | Revert the config/secret change; restart if needed |
| Database | Prefer forward-fix. Because migrations are backward compatible, old code runs on the new schema. Down-migrations and restores are last resort and can lose data. |
| Queues/async | Pause consumers, check for poison messages or partially processed work, replay after |

**After rollback**
- Verify: error rate and latency back to baseline, smoke test passes.
- Communicate status to stakeholders.
- Preserve logs, traces, and the failing artifact for diagnosis.
- Write a blameless postmortem; fix, then redeploy through the same staged rollout.

## Common gotchas
- Irreversible migrations (dropped columns, type changes) make rollback impossible. Split them across releases.
- Cache or message formats changed by the new version can break the old one on rollback.
- Rollback never rehearsed. Test it in staging once.
- Alerts exist but nobody gets paged.
- Staging config differs from prod in a way that matters (limits, TLS, auth).

## Quick go/no-go
Go only if: CI green, config verified, migration safe, backup taken, dashboards and alerts live, rollback rehearsed, owners named, and the rollback triggers are written down.

If you share the stack (Kubernetes, serverless, VM), DB, and whether migrations are included, I can tighten this into exact commands.
