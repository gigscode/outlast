import { getDashboardStats } from '@/lib/actions/admin-actions'
import { AdminShell } from '@/components/admin/admin-shell'
import { formatPrice } from '@/lib/pricing/config'

export default async function AdminDashboard() {
  let stats
  try {
    stats = await getDashboardStats()
  } catch {
    stats = null
  }

  return (
    <AdminShell>
      <div className="max-w-5xl">
        <h1 className="font-serif text-[1.75rem] text-ink sm:text-[2rem]">Overview</h1>
        <p className="mt-1 text-sm text-ink-soft">
          {new Date().toLocaleDateString('en-NG', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
        </p>

        {!stats ? (
          <div className="mt-8 rounded-xl border border-line bg-surface px-5 py-8 text-center text-sm text-ink-soft">
            Unable to load statistics. Check your Supabase configuration.
          </div>
        ) : (
          <>
            {/* Enquiry stats */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: 'Total enquiries', value: stats.total_enquiries },
                { label: 'New (unread)', value: stats.new_enquiries, highlight: stats.new_enquiries > 0 },
                { label: 'Suitable', value: stats.suitable_enquiries },
                { label: 'Converted', value: stats.converted_enquiries },
              ].map((s) => (
                <div
                  key={s.label}
                  className={`rounded-2xl border p-5 ${s.highlight ? 'border-moss/50 bg-moss/5' : 'border-line bg-surface'}`}
                >
                  <p className="text-xs font-medium uppercase tracking-wider text-ink-soft">{s.label}</p>
                  <p className="mt-2 font-serif text-3xl text-ink">{s.value}</p>
                </div>
              ))}
            </div>

            {/* Client stats */}
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { label: 'Active clients', value: stats.active_clients },
                { label: 'Completed', value: stats.completed_clients },
              ].map((s) => (
                <div key={s.label} className="rounded-2xl border border-line bg-surface p-5">
                  <p className="text-xs font-medium uppercase tracking-wider text-ink-soft">{s.label}</p>
                  <p className="mt-2 font-serif text-3xl text-ink">{s.value}</p>
                </div>
              ))}
            </div>

            {/* Revenue */}
            <div className="mt-8">
              <h2 className="font-serif text-lg text-ink">Revenue</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-line bg-surface p-5">
                  <p className="text-xs font-medium uppercase tracking-wider text-ink-soft">Verified (NGN)</p>
                  <p className="mt-2 font-serif text-2xl text-ink">{formatPrice(stats.verified_revenue_ngn, 'NGN')}</p>
                  <p className="mt-1 text-xs text-ink-soft">Outstanding: {formatPrice(stats.outstanding_ngn, 'NGN')}</p>
                </div>
                <div className="rounded-2xl border border-line bg-surface p-5">
                  <p className="text-xs font-medium uppercase tracking-wider text-ink-soft">Verified (USD)</p>
                  <p className="mt-2 font-serif text-2xl text-ink">{formatPrice(stats.verified_revenue_usd, 'USD')}</p>
                  <p className="mt-1 text-xs text-ink-soft">Outstanding: {formatPrice(stats.outstanding_usd, 'USD')}</p>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Quick links */}
        <div className="mt-10 flex flex-wrap gap-3">
          <a href="/admin/enquiries" className="rounded-full border border-line bg-surface px-4 py-2 text-sm text-ink transition-colors hover:bg-paper-deep">
            View enquiries →
          </a>
          <a href="/admin/clients" className="rounded-full border border-line bg-surface px-4 py-2 text-sm text-ink transition-colors hover:bg-paper-deep">
            View clients →
          </a>
          <a href="/admin/settings" className="rounded-full border border-line bg-surface px-4 py-2 text-sm text-ink transition-colors hover:bg-paper-deep">
            Settings →
          </a>
        </div>
      </div>
    </AdminShell>
  )
}
