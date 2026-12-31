import { createAdminSupabaseClient } from '@/lib/supabase/server'
import { AdminShell } from '@/components/admin/admin-shell'
import { formatPrice } from '@/lib/pricing/config'
import type { EngagementStatus } from '@/types/database'

const STATUS_LABELS: Record<EngagementStatus, string> = {
  awaiting_payment: 'Awaiting payment',
  onboarding: 'Onboarding',
  in_progress: 'In progress',
  awaiting_revision: 'Awaiting revision',
  completed: 'Completed',
  cancelled: 'Cancelled',
}

export default async function AdminClientsPage() {
  let clients: any[] = []
  try {
    const supabase = await createAdminSupabaseClient()
    const { data } = await supabase
      .from('outlast_clients')
      .select('*')
      .order('created_at', { ascending: false })
    clients = data ?? []
  } catch {}

  return (
    <AdminShell>
      <div className="max-w-5xl">
        <div className="flex items-center justify-between">
          <h1 className="font-serif text-[1.75rem] text-ink sm:text-[2rem]">Clients</h1>
          <span className="rounded-full bg-moss/10 px-3 py-1 text-xs font-medium text-moss">
            {clients.length} total
          </span>
        </div>

        {clients.length === 0 ? (
          <div className="mt-8 rounded-xl border border-line bg-surface px-5 py-10 text-center text-sm text-ink-soft">
            No clients yet. Convert a suitable enquiry to create a client record.
          </div>
        ) : (
          <div className="mt-8 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-line text-left text-xs font-medium uppercase tracking-wider text-ink-soft">
                  <th className="pb-3 pr-4">Name</th>
                  <th className="pb-3 pr-4">Service</th>
                  <th className="pb-3 pr-4">Price</th>
                  <th className="pb-3 pr-4">Paid</th>
                  <th className="pb-3 pr-4">Outstanding</th>
                  <th className="pb-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line/60">
                {clients.map((c) => (
                  <tr key={c.id} className="hover:bg-paper-deep">
                    <td className="py-3 pr-4">
                      <a href={`/admin/clients/${c.id}`} className="font-medium text-ink hover:text-moss">
                        {c.full_name}
                      </a>
                      <p className="text-xs text-ink-soft">{c.email}</p>
                    </td>
                    <td className="py-3 pr-4 text-ink-soft capitalize">
                      {c.service_type === 'checkup_call' ? 'Checkup Call' : '6-Week Sprint'}
                    </td>
                    <td className="py-3 pr-4 text-ink">
                      {formatPrice(c.agreed_price, c.currency)}
                      {c.checkup_credit > 0 && (
                        <span className="ml-1 text-xs text-moss">
                          -{formatPrice(c.checkup_credit, c.currency)}
                        </span>
                      )}
                    </td>
                    <td className="py-3 pr-4 text-ink">{formatPrice(c.amount_paid, c.currency)}</td>
                    <td className="py-3 pr-4 text-ink">
                      {formatPrice(Math.max(0, c.agreed_price - c.checkup_credit - c.amount_paid), c.currency)}
                    </td>
                    <td className="py-3 text-xs text-ink-soft">
                      {STATUS_LABELS[c.engagement_status as EngagementStatus] ?? c.engagement_status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AdminShell>
  )
}
