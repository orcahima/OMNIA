# Operational Handover

## What was built (2026-12-07)
- Supabase schema: 16 tables, 10 departments, 5 schedules, RLS, helpers
- Edge Functions: omnis-scheduler, omnis-worker, omnis-api (all ACTIVE)
- Dashboard: dashboard/ (Vite + React)
- Workflows: .github/workflows/ (scheduler + reports)
- Landing template: landing/ (GitHub Pages ready)
- Docs: architecture, AI, Gmail, costs, acceptance

## Owner TODO (15 min total, $0)
1. Vercel: create project `omnis-dashboard` from this repo `/dashboard`, set VITE_SUPABASE_URL + VITE_SUPABASE_ANON_KEY
2. GitHub: add secrets SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY (Settings → Secrets)
3. Gmail: follow GMAIL_SETUP.md (optional but recommended)
4. AI: create free Groq key → Supabase secrets OMNIS_AI_* (optional)
5. Notion/Linear: OMNIS HQ pages auto-created (see below)

## Operations
- Pause automation: Supabase → omnis_config → automation_enabled=false
- View jobs: dashboard or `select * from omnis_jobs order by created_at desc`
- Approve actions: dashboard → Approvals (via omnis-api with admin key)
- Logs: omnis_executions table

## Audit snapshot
- Supabase: flowboard (nfarjyhlxomtasobbdrq), eu-west-1, ACTIVE_HEALTHY, all services healthy
- Vercel: Hobby, team omaribrahimehassan-4110, flowboard production READY
- Gmail: omar.ibrahimehassan@gmail.com (7,686 msgs)
- Notion: FlowBoard docs page exists
- Linear: team OMA, project FlowBoard (89% progress)
