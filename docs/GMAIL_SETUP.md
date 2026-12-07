# Gmail Communication — Independent Setup

## Truth: Arena Gmail connector ≠ background API.
The Arena connector only works while Arena is open. For OMNIS to email independently, the owner must create Google Cloud OAuth credentials (free).

## Steps (10 min, $0)
1. console.cloud.google.com → new project `omnis`
2. Enable Gmail API
3. OAuth consent → Desktop app → create Client ID/Secret
4. Run `scripts/gmail_oauth.py` locally once to get refresh token (owner must click Allow)
5. Add to Supabase secrets: `GMAIL_CLIENT_ID`, `GMAIL_CLIENT_SECRET`, `GMAIL_REFRESH_TOKEN`, `GMAIL_FROM=omar.ibrahimehassan@gmail.com`
6. Deploy `gmail-bridge` Edge Function (code in `supabase/functions/gmail-bridge/`): polls `omnis_notifications` where status=queued, sends via Gmail API, marks sent/failed.

## Until configured
Notifications queue safely in DB and appear in dashboard. Nothing is lost. Daily/weekly/monthly reports are generated but held as `queued`.

## Workflows
- Daily 06:00: executive briefing
- Event-triggered: critical alerts, approval requests
- Weekly Monday: commercial performance
- Monthly 1st: strategic performance
No spam: max 1 daily + 1 weekly + 1 monthly + critical alerts only.
