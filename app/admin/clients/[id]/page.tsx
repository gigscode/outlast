import { createAdminSupabaseClient } from '@/lib/supabase/server'
import { AdminShell } from '@/components/admin/admin-shell'
import { ClientDetailPanel } from '@/components/admin/client-detail-panel'
import { notFound } from 'next/navigation'

export default async function ClientDetailPage({ params }: { params: { id: string } }) {
  const { id } = await params

  let client = null
  let sessions: any[] = []
  let payments: any[] = []

  try {
    const supabase = await createAdminSupabaseClient()
    const [clientRes, sessionsRes, paymentsRes] = await Promise.all([
      supabase.from('outlast_clients').select('*').eq('id', id).single(),
      supabase.from('outlast_sessions').select('*').eq('client_id', id).order('week_number'),
      supabase.from('outlast_payments').select('*').eq('client_id', id).order('created_at'),
    ])
    client = clientRes.data
    sessions = sessionsRes.data ?? []
    payments = paymentsRes.data ?? []
  } catch {}

  if (!client) notFound()

  return (
    <AdminShell>
      <ClientDetailPanel client={client} sessions={sessions} payments={payments} />
    </AdminShell>
  )
}
