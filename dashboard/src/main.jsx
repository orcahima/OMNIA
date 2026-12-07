import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_ANON_KEY)

function Card({ title, children }) {
  return <div style={{border:'1px solid #222',borderRadius:12,padding:16,background:'#111',color:'#eee'}}>
    <h3 style={{marginTop:0}}>{title}</h3>{children}</div>
}
function Table({ rows, cols }) {
  if (!rows?.length) return <p style={{opacity:.6}}>No data yet.</p>
  return <table style={{width:'100%',fontSize:13}}><thead><tr>{cols.map(c=><th key={c} style={{textAlign:'left',opacity:.6}}>{c}</th>)}</tr></thead>
  <tbody>{rows.map((r,i)=><tr key={i}>{cols.map(c=><td key={c}>{String(r[c] ?? '—').slice(0,80)}</td>)}</tr>)}</tbody></table>
}

function App() {
  const [data, setData] = useState({ jobs: [], executions: [], opportunities: [], products: [], health: [], alerts: [], notifications: [], approvals: [], schedules: [] })
  const [enabled, setEnabled] = useState(true)
  const [msg, setMsg] = useState('')

  async function load() {
    const [jobs, executions, opportunities, products, health, alerts, notifications, approvals, schedules, cfg] = await Promise.all([
      supabase.from('omnis_jobs').select('*').order('created_at',{ascending:false}).limit(20),
      supabase.from('omnis_executions').select('*').order('started_at',{ascending:false}).limit(20),
      supabase.from('omnis_opportunities').select('*').order('created_at',{ascending:false}).limit(20),
      supabase.from('omnis_products').select('*').order('created_at',{ascending:false}).limit(20),
      supabase.from('omnis_health').select('*').order('checked_at',{ascending:false}).limit(20),
      supabase.from('omnis_alerts').select('*').order('created_at',{ascending:false}).limit(20),
      supabase.from('omnis_notifications').select('*').order('created_at',{ascending:false}).limit(20),
      supabase.from('omnis_approvals').select('*').order('created_at',{ascending:false}).limit(20),
      supabase.from('omnis_schedules').select('*'),
      supabase.from('omnis_config').select('*').eq('key','automation_enabled').single(),
    ])
    setData({ jobs: jobs.data||[], executions: executions.data||[], opportunities: opportunities.data||[], products: products.data||[], health: health.data||[], alerts: alerts.data||[], notifications: notifications.data||[], approvals: approvals.data||[], schedules: schedules.data||[] })
    setEnabled(cfg.data?.value === 'true')
  }
  useEffect(()=>{ load(); const t=setInterval(load,30000); return ()=>clearInterval(t) },[])

  async function toggleAutomation() {
    setMsg('Automation toggle requires service key — use Supabase dashboard or Edge Function. Current: '+(enabled?'ON':'OFF'))
  }

  return <div style={{fontFamily:'system-ui',background:'#0a0a0a',minHeight:'100vh',padding:24,color:'#eee'}}>
    <h1>OMNIS — Executive Dashboard</h1>
    <p>Automation: <b>{enabled?'ON':'OFF'}</b> · <button onClick={toggleAutomation}>Manage</button> · {msg}</p>
    <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(320px,1fr))',gap:16}}>
      <Card title="System Health"><Table rows={data.health} cols={['component','status','checked_at']}/></Card>
      <Card title="Alerts"><Table rows={data.alerts} cols={['severity','message','resolved']}/></Card>
      <Card title="Jobs"><Table rows={data.jobs} cols={['job_type','status','attempts','created_at']}/></Card>
      <Card title="Executions"><Table rows={data.executions} cols={['department_code','status','duration_ms','started_at']}/></Card>
      <Card title="Schedules"><Table rows={data.schedules} cols={['name','cron_expression','enabled']}/></Card>
      <Card title="Opportunities"><Table rows={data.opportunities} cols={['title','status','score']}/></Card>
      <Card title="Products"><Table rows={data.products} cols={['name','status','pricing','revenue']}/></Card>
      <Card title="Approvals"><Table rows={data.approvals} cols={['action_type','status','created_at']}/></Card>
      <Card title="Notifications (Gmail outbox)"><Table rows={data.notifications} cols={['subject','status','created_at']}/></Card>
    </div>
  </div>
}
createRoot(document.getElementById('root')).render(<App/>)
