// Gmail Bridge — sends queued omnis_notifications via Gmail API
// Requires secrets: GMAIL_CLIENT_ID, GMAIL_CLIENT_SECRET, GMAIL_REFRESH_TOKEN, GMAIL_FROM
// Deploy: supabase functions deploy gmail-bridge (after OAuth setup, see docs/GMAIL_SETUP.md)
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

async function getAccessToken(): Promise<string> {
  const r = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: Deno.env.get('GMAIL_CLIENT_ID')!,
      client_secret: Deno.env.get('GMAIL_CLIENT_SECRET')!,
      refresh_token: Deno.env.get('GMAIL_REFRESH_TOKEN')!,
      grant_type: 'refresh_token',
    }),
  })
  const j = await r.json()
  return j.access_token
}

Deno.serve(async () => {
  const supabase = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!)
  if (!Deno.env.get('GMAIL_REFRESH_TOKEN')) {
    return new Response(JSON.stringify({ error: 'Gmail OAuth not configured — see docs/GMAIL_SETUP.md' }), { status: 503 })
  }
  const token = await getAccessToken()
  const { data: pending } = await supabase.from('omnis_notifications').select('*').eq('status', 'queued').limit(10)
  let sent = 0
  for (const n of (pending ?? [])) {
    const raw = btoa(`From: ${Deno.env.get('GMAIL_FROM')}\r\nTo: ${n.recipient}\r\nSubject: ${n.subject}\r\n\r\n${n.body}`)
      .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
    const r = await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/send', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ raw }),
    })
    if (r.ok) {
      await supabase.from('omnis_notifications').update({ status: 'sent', sent_at: new Date().toISOString() }).eq('id', n.id)
      sent++
    } else {
      await supabase.from('omnis_notifications').update({ status: 'failed', error: await r.text() }).eq('id', n.id)
    }
  }
  return new Response(JSON.stringify({ sent }), { headers: { 'Content-Type': 'application/json' } })
})
