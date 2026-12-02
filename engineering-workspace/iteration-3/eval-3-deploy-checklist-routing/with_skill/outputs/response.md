Consulting the deploy-checklist reference: you're about to ship and asked what to verify and how to roll back.

## Deploy Checklist: New Microservice (Production)
**Date:** [date] | **Deployer:** [name]

### Pre-Deploy
- [ ] All tests passing in CI (unit, integration, contract tests against upstream/downstream services)
- [ ] Code reviewed and approved, all PRs merged
- [ ] No known critical bugs in the release
- [ ] Database migrations tested on a prod-like copy (if applicable). Make them backward compatible so the old version can still run against the new schema
- [ ] Feature flags configured (if applicable). Default off, with a kill switch
- [ ] Config, secrets, env vars, and service accounts exist in prod
- [ ] Health/readiness endpoints, dashboards, and alerts are in place. A new service has no baseline yet
- [ ] Resource limits, autoscaling, and dependency timeouts/retries set
- [ ] Rollback plan documented (below) and rollback tested at least once in staging
- [ ] On-call team notified, runbook linked

### Deploy
- [ ] Deploy to staging and verify
- [ ] Run smoke tests
- [ ] Deploy to production, canary if available (start at 1-5% of traffic, or dark launch)
- [ ] Monitor error rates and latency for 15 min before widening
- [ ] Verify key user flows end to end

### Post-Deploy
- [ ] Confirm metrics are nominal (error rate, latency, saturation, dependency health)
- [ ] Update release notes / changelog
- [ ] Notify stakeholders
- [ ] Close related tickets

## Rollback Plan

**Decide triggers now, not mid-incident.** Fill in thresholds from your staging/canary baseline:
- Error rate exceeds **[X]%**
- P50 latency exceeds **[X]ms**
- A critical user flow fails
- Health checks failing or crash loops

**Steps**
1. Flip the feature flag off, or shift traffic back to the previous version or the old path (fastest, no deploy needed).
2. If that is not enough, redeploy the previous known-good artifact or version. Have the exact command or pipeline link ready.
3. Confirm recovery: error rate and latency back to baseline, key flows pass.
4. Notify on-call and stakeholders, then open an incident and write a blameless postmortem.

**Gotchas**
- Migrations: rollback only works if the schema change is backward compatible (expand, then contract later). Never ship a destructive migration in the same release.
- Brand-new service: "rollback" may mean routing traffic away from it, not reverting to a prior version. Make sure callers can fall back.
- Messages/events already published or data already written by the new service may need cleanup. Note who owns that.

## Next Steps
Tell me your stack (flags? DB migration? breaking API change? consumers?) and I will tailor the checklist and fill in the threshold numbers.

**Reference files read:** `references/deploy-checklist.md` (plus `SKILL.md` for routing).
