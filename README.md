# OMNIS — Autonomous Intelligence Infrastructure

Independent, zero-cost, cloud-based digital organization. Operates without Arena.

## Architecture
- **Supabase** (free tier, project `nfarjyhlxomtasobbdrq`): DB, queues, Edge Functions, pg_cron
- **GitHub Actions**: scheduled triggers (daily/weekly/monthly) — free for public repos
- **Vercel Hobby**: dashboard hosting (personal/non-commercial use only — see docs)
- **Gmail**: owner notifications via `omnis_notifications` outbox → Gmail API bridge (requires OAuth setup, see docs)
- **Notion/Linear**: HQ + project tracking (mirrored, not source of truth)
- **Reasoning engine**: pluggable adapter (`none` default → Groq/Gemini when free key provided)

## Quick start
1. Supabase: schema already applied (`omnis_*` tables). Edge Functions: `omnis-scheduler`, `omnis-worker`, `omnis-api`.
2. Dashboard: `cd dashboard && npm install && npm run dev` — set `VITE_SUPABASE_URL` + `VITE_SUPABASE_ANON_KEY`.
3. Scheduler: pg_cron calls `omnis-scheduler` every 5 min; GitHub Actions as backup.
4. Gmail: configure `OMNIS_GMAIL_*` secrets + run `gmail-bridge` (see `docs/GMAIL_SETUP.md`). Until then notifications queue safely in DB.
5. AI: set `OMNIS_AI_PROVIDER=groq` + `OMNIS_AI_API_KEY` in Supabase secrets when you obtain a free key. System works without it.

## Departments (10)
Executive, Business Intelligence, Product Development, Marketing, Sales, Finance, Engineering, Personal Assistant, Research, Operations — all defined in `omnis_departments`.

## Acceptance status
See `docs/ACCEPTANCE.md` — honest PASS/BLOCKED per criterion. No fabricated sales/revenue.

## Cost
$0. No paid services, no trials, no billing enabled. Vercel Hobby limits documented in `docs/COSTS.md`.
