# OMNIS Architecture

## Modules
- Intelligence engine: `omnis-worker` + AI adapter (Groq/Gemini optional, deterministic fallback)
- Scheduling: pg_cron + GitHub Actions → `omnis-scheduler`
- Event processing: `omnis_events` table + `omnis-api`
- Background execution: `omnis_jobs` queue (priority, retries, idempotency)
- Persistent memory: `omnis_memory`, `omnis_opportunities`, `omnis_products`
- Integrations: Notion (HQ mirror), Linear (projects), Gmail (outbox bridge)
- Communication: `omnis_notifications` → Gmail API (see GMAIL_SETUP.md)
- Dashboard: `dashboard/` (Vite + Supabase anon read-only)
- Security/monitoring: RLS, `omnis_health`, `omnis_alerts`, `omnis_executions`

## Data flow
Schedule → Scheduler enqueues Job (idempotent) → Worker executes (timeout, retries, logs) → Notification queued → Gmail bridge sends → Dashboard shows all.

## Departments
10 departments in `omnis_departments`. Each job carries `department_code`. No department can spend money or send external email without approval row in `omnis_approvals`.

## Free-tier guardrails
- Max 50 jobs/day (`omnis_config.max_daily_jobs`)
- Scheduler every 5 min, not every minute
- No polling loops; event-driven where possible
- Supabase free: 500MB DB, 2GB storage — OMNIS tables are lightweight
- Vercel Hobby: personal use only; commercial sales need Pro (documented as BLOCKED for commercial hosting)
