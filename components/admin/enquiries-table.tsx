'use client'

import { useState, useTransition } from 'react'
import type { OutlastEnquiry, EnquiryStatus } from '@/types/database'
import { updateEnquiryStatus, updateEnquiryNotes } from '@/lib/actions/admin-actions'

const STATUS_LABELS: Record<EnquiryStatus, string> = {
  new: 'New',
  reviewing: 'Reviewing',
  suitable: 'Suitable',
  unsuitable: 'Unsuitable',
  invited: 'Invited',
  converted: 'Converted',
  closed: 'Closed',
}

const STATUS_COLORS: Record<EnquiryStatus, string> = {
  new: 'bg-amber-50 text-amber-800 border-amber-200',
  reviewing: 'bg-blue-50 text-blue-800 border-blue-200',
  suitable: 'bg-moss/10 text-moss border-moss/30',
  unsuitable: 'bg-paper-deep text-ink-soft border-line',
  invited: 'bg-purple-50 text-purple-800 border-purple-200',
  converted: 'bg-ink text-paper border-transparent',
  closed: 'bg-paper-deep text-ink-soft border-line',
}

export function EnquiriesTable({ enquiries }: { enquiries: OutlastEnquiry[] }) {
  const [selected, setSelected] = useState<OutlastEnquiry | null>(null)
  const [isPending, startTransition] = useTransition()
  const [notes, setNotes] = useState('')

  function openDetail(enquiry: OutlastEnquiry) {
    setSelected(enquiry)
    setNotes(enquiry.admin_notes ?? '')
  }

  function changeStatus(id: string, status: EnquiryStatus) {
    startTransition(async () => {
      await updateEnquiryStatus(id, status)
      if (selected?.id === id) setSelected((prev) => prev ? { ...prev, enquiry_status: status } : null)
    })
  }

  function saveNotes(id: string) {
    startTransition(async () => {
      await updateEnquiryNotes(id, notes)
    })
  }

  if (enquiries.length === 0) {
    return (
      <div className="rounded-xl border border-line bg-surface px-5 py-10 text-center text-sm text-ink-soft">
        No enquiries yet. When someone submits an enquiry, it will appear here.
      </div>
    )
  }

  return (
    <div className="flex gap-5">
      {/* List */}
      <div className="flex-1 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-line text-left text-xs font-medium uppercase tracking-wider text-ink-soft">
              <th className="pb-3 pr-4">Name</th>
              <th className="pb-3 pr-4">Service</th>
              <th className="pb-3 pr-4">Currency</th>
              <th className="pb-3 pr-4">Status</th>
              <th className="pb-3">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line/60">
            {enquiries.map((e) => (
              <tr
                key={e.id}
                onClick={() => openDetail(e)}
                className={`cursor-pointer transition-colors hover:bg-paper-deep ${selected?.id === e.id ? 'bg-paper-deep' : ''}`}
              >
                <td className="py-3 pr-4">
                  <p className="font-medium text-ink">{e.full_name}</p>
                  <p className="text-xs text-ink-soft">{e.email}</p>
                </td>
                <td className="py-3 pr-4 text-ink-soft capitalize">
                  {e.interested_service === 'checkup_call' ? 'Checkup Call' : '6-Week Sprint'}
                </td>
                <td className="py-3 pr-4 text-ink-soft">{e.currency}</td>
                <td className="py-3 pr-4">
                  <span className={`inline-block rounded-full border px-2 py-0.5 text-xs ${STATUS_COLORS[e.enquiry_status]}`}>
                    {STATUS_LABELS[e.enquiry_status]}
                  </span>
                </td>
                <td className="py-3 text-xs text-ink-soft">
                  {new Date(e.created_at).toLocaleDateString('en-NG', { day: 'numeric', month: 'short' })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Detail panel */}
      {selected && (
        <div className="w-96 shrink-0 rounded-2xl border border-line bg-surface p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="font-medium text-ink">{selected.full_name}</p>
              <p className="text-xs text-ink-soft">{selected.email}</p>
              <p className="text-xs text-ink-soft">{selected.country} · {selected.currency}</p>
            </div>
            <button onClick={() => setSelected(null)} className="text-ink-soft hover:text-ink text-lg leading-none">×</button>
          </div>

          <div className="mt-4 space-y-3 text-sm">
            <div>
              <span className="text-xs font-medium uppercase tracking-wider text-ink-soft">Service</span>
              <p className="mt-0.5 text-ink capitalize">
                {selected.interested_service === 'checkup_call' ? '90-Minute Checkup Call' : '6-Week Outlast Sprint'}
              </p>
            </div>
            {selected.current_situation && (
              <div>
                <span className="text-xs font-medium uppercase tracking-wider text-ink-soft">Current situation</span>
                <p className="mt-0.5 text-ink-soft leading-[1.65]">{selected.current_situation}</p>
              </div>
            )}
            {selected.main_difficulty && (
              <div>
                <span className="text-xs font-medium uppercase tracking-wider text-ink-soft">Main difficulty</span>
                <p className="mt-0.5 text-ink-soft leading-[1.65]">{selected.main_difficulty}</p>
              </div>
            )}
            {selected.desired_support && (
              <div>
                <span className="text-xs font-medium uppercase tracking-wider text-ink-soft">Desired support</span>
                <p className="mt-0.5 text-ink-soft leading-[1.65]">{selected.desired_support}</p>
              </div>
            )}
            {selected.referral_source && (
              <div>
                <span className="text-xs font-medium uppercase tracking-wider text-ink-soft">Referral</span>
                <p className="mt-0.5 text-ink-soft">{selected.referral_source}</p>
              </div>
            )}
          </div>

          {/* Status change */}
          <div className="mt-5">
            <label className="text-xs font-medium uppercase tracking-wider text-ink-soft">Status</label>
            <select
              value={selected.enquiry_status}
              onChange={(e) => changeStatus(selected.id, e.target.value as EnquiryStatus)}
              disabled={isPending}
              className="mt-1.5 w-full rounded-lg border border-line bg-paper px-3 py-2 text-sm text-ink focus:border-moss focus:outline-none"
            >
              {(Object.keys(STATUS_LABELS) as EnquiryStatus[]).map((s) => (
                <option key={s} value={s}>{STATUS_LABELS[s]}</option>
              ))}
            </select>
          </div>

          {/* Notes */}
          <div className="mt-4">
            <label className="text-xs font-medium uppercase tracking-wider text-ink-soft">
              Private admin notes
            </label>
            <textarea
              rows={4}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-line bg-paper px-3 py-2.5 text-sm text-ink focus:border-moss focus:outline-none"
              placeholder="These notes are never shown to the client."
            />
            <button
              onClick={() => saveNotes(selected.id)}
              disabled={isPending}
              className="mt-2 rounded-lg bg-ink px-4 py-2 text-xs font-medium text-paper hover:bg-moss disabled:opacity-50"
            >
              Save notes
            </button>
          </div>

          {/* Convert CTA */}
          {selected.enquiry_status === 'suitable' && (
            <div className="mt-5 border-t border-line pt-5">
              <a
                href={`/admin/clients/new?enquiry_id=${selected.id}`}
                className="block w-full rounded-full bg-moss py-3 text-center text-sm font-medium text-paper hover:bg-ink"
              >
                Convert to client →
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
