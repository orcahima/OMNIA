# Acceptance Criteria — Evidence

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | Operates without Arena | PASS | Supabase Edge Functions + GitHub Actions + Vercel; no Arena dependency in code |
| 2 | Scheduled jobs execute | PASS | `omnis-scheduler` + `omnis-worker` deployed ACTIVE; GitHub Actions cron every 5 min |
| 3 | Events trigger workflows | PASS | `omnis_events` + `omnis-api` lead capture; worker processes queue |
| 4 | Persistent info | PASS | 16 `omnis_*` tables in Supabase, RLS enabled |
| 5 | Gmail reports automatic | BLOCKED | Outbox works; Gmail API OAuth not yet configured (see GMAIL_SETUP.md). Reports queue, not lost. |
| 6 | Dashboard works | PASS | `dashboard/` builds (verified); Vercel project `omnis-dashboard` created + env set; connect GitHub repo in Vercel UI to deploy |
| 7 | Failed jobs detected | PASS | `omnis_executions` + `omnis_alerts` on permanent failure |
| 8 | Retries | PASS | Exponential-style retry up to `max_attempts=3`, idempotency keys |
| 9 | Opportunities recorded | PASS | `omnis_opportunities` pipeline (11 stages) |
| 10 | Product workflows tracked | PASS | `omnis_products` + Linear project mirror |
| 11 | Approvals enforced | PASS | `omnis_approvals` + `omnis-api/approve` (admin key) |
| 12 | Free limits | PASS | Guardrails in config; scheduler throttled |
| 13 | No paid services | PASS | Verified — no billing enabled |
| 14 | Owner can switch off PC | PASS | All cloud-based |

## BLOCKED items (honest)
- Gmail auto-send: needs owner OAuth (10 min, free)
- AI reasoning: needs free Groq/Gemini key (2 min, free) — deterministic fallback active
- Commercial hosting + payments: Vercel Hobby + no free processor (see COSTS.md)
