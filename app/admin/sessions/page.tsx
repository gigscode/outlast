import { createAdminSupabaseClient } from '@/lib/supabase/server'
import { AdminShell } from '@/components/admin/admin-shell'
import type { SessionStatus } from '@/types/database'

const STATUS_COLORS: Record<SessionStatus, string> = {
  pending: 'border-line bg-paper text-ink-soft',
  scheduled: 'border-blue-200 bg-blue-50 text-blue-800',
  completed: 'border-moss/30 bg-moss/10 text-moss',
  rescheduled: 'border-amber-200 bg-amber-50 text-amber-800',
  cancelled: 'border-line bg-paper text-ink-soft',
}

export default async function AdminSessionsPage() {
  let sessions: any[] = []
  try {
    const supabase = await createAdminSupabaseClient()
    const { data } = await supabase
      .from('outlast_sessions')
      .select('*, outlast_clients(full_name)')
      .order('scheduled_at', { ascending: true, nullsFirst: false })
    sessions = data ?? []
  } catch {}

  const upcoming = sessions.filter((s) => s.session_status === 'scheduled')
  const pending = sessions.filter((s) => s.session_status === 'pending')
  const completed = sessions.filter((s) => s.session_status === 'completed')

  return (
    <AdminShell>
      <div className="max-w-4xl">
        <h1 className="font-serif text-[1.75rem] text-ink sm:text-[2rem]">Sessions</h1>

        {sessions.length === 0 ? (
          <div className="mt-8 rounded-xl border border-line bg-surface px-5 py-10 text-center text-sm text-ink-soft">
            No sessions yet. Sessions are created automatically when you convert a Sprint enquiry to a client.
          </div>
        ) : (
          <div className="mt-8 space-y-8">
            {[
              { title: 'Upcoming', items: upcoming },
              { title: 'Pending scheduling', items: pending },
              { title: 'Completed', items: completed },
            ].map(({ title, items }) => items.length > 0 && (
              <div key={title}>
                <h2 className="font-serif text-lg text-ink">{title}</h2>
                <div className="mt-3 divide-y divide-line/60">
                  {items.map((s) => (
                    <div key={s.id} className="flex items-center justify-between py-3 text-sm">
                      <div>
                        <p className="font-medium text-ink">{s.outlast_clients?.full_name ?? 'unknown'}</p>
                        <p className="text-xs text-ink-soft">{s.session_title}</p>
                        {s.scheduled_at && (
                          <p className="text-xs text-ink-soft">
                            {new Date(s.scheduled_at).toLocaleString('en-NG', {
                              day: 'numeric', month: 'short', year: 'numeric',
                              hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Lagos',
                            })} WAT
                          </p>
                        )}
                      </div>
                      <span className={`rounded-full border px-2 py-0.5 text-xs capitalize ${STATUS_COLORS[s.session_status as SessionStatus]}`}>
                        {s.session_status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminShell>
  )
}
