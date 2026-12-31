'use client'

import { useState, useTransition } from 'react'
import { recordPayment, verifyPayment, updateSession } from '@/lib/actions/admin-actions'
import { formatPrice } from '@/lib/pricing/config'
import type { OutlastClient, OutlastSession, OutlastPayment, PaymentStage, Currency } from '@/types/database'

export function ClientDetailPanel({
  client,
  sessions,
  payments,
}: {
  client: OutlastClient
  sessions: OutlastSession[]
  payments: OutlastPayment[]
}) {
  const [isPending, startTransition] = useTransition()
  const [payStage, setPayStage] = useState<PaymentStage>('full')
  const [payRef, setPayRef] = useState('')
  const [payMethod, setPayMethod] = useState('')
  const [payAmount, setPayAmount] = useState('')
  const [msg, setMsg] = useState<string | null>(null)

  const outstanding = Math.max(0, client.agreed_price - client.checkup_credit - client.amount_paid)

  function handleRecordPayment(e: React.FormEvent) {
    e.preventDefault()
    setMsg(null)
    startTransition(async () => {
      try {
        await recordPayment({
          client_id: client.id,
          amount: parseInt(payAmount) || 0,
          currency: client.currency,
          payment_stage: payStage,
          payment_reference: payRef,
          payment_method: payMethod,
        })
        setMsg('Payment recorded. Awaiting verification.')
        setPayRef(''); setPayMethod(''); setPayAmount('')
      } catch (err: any) {
        setMsg(`Error: ${err.message}`)
      }
    })
  }

  function handleVerify(id: string) {
    startTransition(async () => {
      try {
        await verifyPayment(id)
        setMsg('Payment verified.')
      } catch (err: any) {
        setMsg(`Error: ${err.message}`)
      }
    })
  }

  function handleSessionUpdate(id: string, status: 'scheduled' | 'completed' | 'rescheduled', scheduledAt?: string, action?: string) {
    startTransition(async () => {
      await updateSession(id, {
        session_status: status,
        ...(scheduledAt ? { scheduled_at: scheduledAt } : {}),
        ...(action ? { client_action: action } : {}),
        ...(status === 'completed' ? { completed_at: new Date().toISOString() } : {}),
      })
    })
  }

  return (
    <div className="max-w-4xl space-y-10">
      <div>
        <a href="/admin/clients" className="text-sm text-ink-soft hover:text-ink">← Back to clients</a>
        <h1 className="mt-3 font-serif text-[1.75rem] text-ink">{client.full_name}</h1>
        <p className="text-sm text-ink-soft">{client.email} · {client.country} · {client.currency}</p>
      </div>

      {/* Summary */}
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: 'Agreed price', value: formatPrice(client.agreed_price, client.currency) },
          { label: 'Amount paid', value: formatPrice(client.amount_paid, client.currency) },
          { label: 'Outstanding', value: formatPrice(outstanding, client.currency), highlight: outstanding > 0 },
        ].map((s) => (
          <div key={s.label} className={`rounded-2xl border p-4 ${s.highlight ? 'border-moss/40 bg-moss/5' : 'border-line bg-surface'}`}>
            <p className="text-xs uppercase tracking-wider text-ink-soft">{s.label}</p>
            <p className="mt-1 font-serif text-xl text-ink">{s.value}</p>
          </div>
        ))}
      </div>

      {msg && (
        <div className="rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink-soft">{msg}</div>
      )}

      {/* Record payment */}
      <div>
        <h2 className="font-serif text-lg text-ink">Record a payment</h2>
        <p className="mt-1 text-sm text-ink-soft">Only record after you have personally verified receipt of funds.</p>
        <form onSubmit={handleRecordPayment} className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-xs font-medium text-ink-soft">Stage</label>
            <select value={payStage} onChange={(e) => setPayStage(e.target.value as PaymentStage)}
              className="mt-1 w-full rounded-lg border border-line bg-paper px-3 py-2.5 text-sm text-ink focus:border-moss focus:outline-none">
              <option value="full">Full payment</option>
              <option value="deposit_60">Deposit (60%)</option>
              <option value="balance_40">Balance (40%)</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-medium text-ink-soft">Amount ({client.currency})</label>
            <input type="number" value={payAmount} onChange={(e) => setPayAmount(e.target.value)}
              required min={1}
              className="mt-1 w-full rounded-lg border border-line bg-paper px-3 py-2.5 text-sm text-ink focus:border-moss focus:outline-none" />
          </div>
          <div>
            <label className="text-xs font-medium text-ink-soft">Reference</label>
            <input type="text" value={payRef} onChange={(e) => setPayRef(e.target.value)}
              required
              className="mt-1 w-full rounded-lg border border-line bg-paper px-3 py-2.5 text-sm text-ink focus:border-moss focus:outline-none" />
          </div>
          <div>
            <label className="text-xs font-medium text-ink-soft">Method</label>
            <input type="text" value={payMethod} onChange={(e) => setPayMethod(e.target.value)}
              placeholder="e.g. Bank transfer, Paystack"
              className="mt-1 w-full rounded-lg border border-line bg-paper px-3 py-2.5 text-sm text-ink focus:border-moss focus:outline-none" />
          </div>
          <div className="sm:col-span-2">
            <button type="submit" disabled={isPending}
              className="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper hover:bg-moss disabled:opacity-50">
              Record payment (pending verification)
            </button>
          </div>
        </form>
      </div>

      {/* Payment history */}
      {payments.length > 0 && (
        <div>
          <h2 className="font-serif text-lg text-ink">Payment history</h2>
          <div className="mt-3 divide-y divide-line/60">
            {payments.map((p) => (
              <div key={p.id} className="flex items-center justify-between py-3 text-sm">
                <div>
                  <span className="font-medium text-ink">{formatPrice(p.amount, p.currency)}</span>
                  <span className="ml-2 text-ink-soft capitalize">{p.payment_stage.replace('_', ' ')}</span>
                  {p.payment_reference && <span className="ml-2 text-xs text-ink-soft">Ref: {p.payment_reference}</span>}
                </div>
                <div className="flex items-center gap-3">
                  <span className={`rounded-full border px-2 py-0.5 text-xs capitalize ${
                    p.payment_status === 'verified'
                      ? 'border-moss/30 bg-moss/10 text-moss'
                      : 'border-amber-200 bg-amber-50 text-amber-800'
                  }`}>
                    {p.payment_status}
                  </span>
                  {p.payment_status === 'pending_verification' && (
                    <button onClick={() => handleVerify(p.id)} disabled={isPending}
                      className="rounded-full bg-moss px-3 py-1 text-xs font-medium text-paper hover:bg-ink disabled:opacity-50">
                      Verify
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Sessions */}
      {sessions.length > 0 && (
        <div>
          <h2 className="font-serif text-lg text-ink">Sessions</h2>
          <div className="mt-3 space-y-3">
            {sessions.map((s) => (
              <div key={s.id} className="rounded-xl border border-line bg-surface p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-ink">{s.session_title}</p>
                    {s.scheduled_at && (
                      <p className="text-xs text-ink-soft">
                        {new Date(s.scheduled_at).toLocaleString('en-NG', {
                          day: 'numeric', month: 'short', year: 'numeric',
                          hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Lagos',
                        })} WAT
                      </p>
                    )}
                  </div>
                  <span className={`rounded-full border px-2 py-0.5 text-xs capitalize ${
                    s.session_status === 'completed' ? 'border-moss/30 bg-moss/10 text-moss' : 'border-line bg-paper text-ink-soft'
                  }`}>
                    {s.session_status}
                  </span>
                </div>
                {s.client_action && (
                  <p className="mt-2 text-xs text-ink-soft">Action: {s.client_action}</p>
                )}
                {s.session_status !== 'completed' && s.session_status !== 'cancelled' && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button
                      onClick={() => handleSessionUpdate(s.id, 'completed')}
                      disabled={isPending}
                      className="rounded-full bg-ink px-3 py-1 text-xs font-medium text-paper hover:bg-moss disabled:opacity-50"
                    >
                      Mark completed
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
