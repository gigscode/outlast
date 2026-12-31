import { createAdminSupabaseClient } from '@/lib/supabase/server'
import { AdminShell } from '@/components/admin/admin-shell'
import { formatPrice } from '@/lib/pricing/config'
import type { Currency, PaymentStatus } from '@/types/database'

const STATUS_COLORS: Record<PaymentStatus, string> = {
  pending: 'border-line bg-paper text-ink-soft',
  pending_verification: 'border-amber-200 bg-amber-50 text-amber-800',
  verified: 'border-moss/30 bg-moss/10 text-moss',
  failed: 'border-destructive/30 bg-destructive/5 text-destructive',
  refunded: 'border-line bg-paper text-ink-soft',
}

export default async function AdminPaymentsPage() {
  let payments: any[] = []
  try {
    const supabase = await createAdminSupabaseClient()
    const { data } = await supabase
      .from('outlast_payments')
      .select('*, outlast_clients(full_name, email)')
      .order('created_at', { ascending: false })
    payments = data ?? []
  } catch {}

  return (
    <AdminShell>
      <div className="max-w-5xl">
        <h1 className="font-serif text-[1.75rem] text-ink sm:text-[2rem]">Payments</h1>

        <p className="mt-2 text-sm text-ink-soft">
          All manual payments. Verification must be performed by an administrator after confirming receipt.
        </p>

        {payments.length === 0 ? (
          <div className="mt-8 rounded-xl border border-line bg-surface px-5 py-10 text-center text-sm text-ink-soft">
            No payments recorded yet.
          </div>
        ) : (
          <div className="mt-8 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-line text-left text-xs font-medium uppercase tracking-wider text-ink-soft">
                  <th className="pb-3 pr-4">Client</th>
                  <th className="pb-3 pr-4">Amount</th>
                  <th className="pb-3 pr-4">Stage</th>
                  <th className="pb-3 pr-4">Reference</th>
                  <th className="pb-3 pr-4">Status</th>
                  <th className="pb-3">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line/60">
                {payments.map((p) => (
                  <tr key={p.id} className="hover:bg-paper-deep">
                    <td className="py-3 pr-4">
                      <a href={`/admin/clients/${p.client_id}`} className="font-medium text-ink hover:text-moss">
                        {p.outlast_clients?.full_name ?? p.client_id}
                      </a>
                    </td>
                    <td className="py-3 pr-4 text-ink">{formatPrice(p.amount, p.currency as Currency)}</td>
                    <td className="py-3 pr-4 text-ink-soft capitalize">{p.payment_stage?.replace('_', ' ')}</td>
                    <td className="py-3 pr-4 text-xs text-ink-soft font-mono">{p.payment_reference ?? 'none'}</td>
                    <td className="py-3 pr-4">
                      <span className={`rounded-full border px-2 py-0.5 text-xs capitalize ${STATUS_COLORS[p.payment_status as PaymentStatus] ?? ''}`}>
                        {p.payment_status}
                      </span>
                    </td>
                    <td className="py-3 text-xs text-ink-soft">
                      {new Date(p.created_at).toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' })}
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
