'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { convertEnquiryToClient } from '@/lib/actions/admin-actions'
import { PRICING, calculateSprintWithCredit, formatPrice } from '@/lib/pricing/config'
import type { OutlastEnquiry } from '@/types/database'

export function NewClientForm({ enquiry }: { enquiry: OutlastEnquiry | null }) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)

  const [currency, setCurrency] = useState<'NGN' | 'USD'>(enquiry?.currency ?? 'NGN')
  const [service, setService] = useState<'checkup_call' | 'six_week_sprint'>(
    enquiry?.interested_service ?? 'checkup_call',
  )
  const [isFounding, setIsFounding] = useState(true)
  const [checkupCredit, setCheckupCredit] = useState(0)
  const [customPrice, setCustomPrice] = useState<string>('')

  const basePrice =
    service === 'checkup_call'
      ? PRICING.checkup_call[currency].full
      : isFounding
      ? PRICING.six_week_sprint[currency].founding
      : PRICING.six_week_sprint[currency].standard

  const finalPrice = customPrice ? parseInt(customPrice) || 0 : basePrice

  const creditCalc =
    service === 'six_week_sprint' && checkupCredit > 0
      ? calculateSprintWithCredit({ currency, isFounding, checkupCredit })
      : null

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!enquiry) return setError('No enquiry selected.')
    setError(null)

    startTransition(async () => {
      try {
        const client = await convertEnquiryToClient({
          enquiry_id: enquiry.id,
          service_type: service,
          currency,
          agreed_price: finalPrice,
          checkup_credit: checkupCredit,
        })
        router.push(`/admin/clients/${client.id}`)
      } catch (err: any) {
        setError(err.message ?? 'An error occurred.')
      }
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="rounded-xl border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">
          {error}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-medium text-ink">Service</label>
          <select
            value={service}
            onChange={(e) => setService(e.target.value as any)}
            className="mt-1.5 w-full rounded-xl border border-line bg-paper px-4 py-3 text-sm text-ink focus:border-moss focus:outline-none"
          >
            <option value="checkup_call">90-Minute Checkup Call</option>
            <option value="six_week_sprint">6-Week Outlast Sprint</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-ink">Currency</label>
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value as any)}
            className="mt-1.5 w-full rounded-xl border border-line bg-paper px-4 py-3 text-sm text-ink focus:border-moss focus:outline-none"
          >
            <option value="NGN">Nigerian Naira (₦)</option>
            <option value="USD">US Dollar ($)</option>
          </select>
        </div>
      </div>

      {service === 'six_week_sprint' && (
        <div>
          <label className="flex items-center gap-2.5 text-sm font-medium text-ink cursor-pointer">
            <input
              type="checkbox"
              checked={isFounding}
              onChange={(e) => setIsFounding(e.target.checked)}
              className="accent-moss size-4"
            />
            Apply founding-client pricing
          </label>
          <p className="mt-1 text-xs text-ink-soft">
            Founding: {formatPrice(PRICING.six_week_sprint[currency].founding, currency)} ·
            Standard: {formatPrice(PRICING.six_week_sprint[currency].standard, currency)}
          </p>
        </div>
      )}

      {service === 'six_week_sprint' && (
        <div>
          <label className="block text-sm font-medium text-ink">
            Checkup Call credit ({formatPrice(PRICING.checkup_call[currency].full, currency)} if eligible)
          </label>
          <input
            type="number"
            min={0}
            value={checkupCredit}
            onChange={(e) => setCheckupCredit(parseInt(e.target.value) || 0)}
            className="mt-1.5 w-full rounded-xl border border-line bg-paper px-4 py-3 text-sm text-ink focus:border-moss focus:outline-none"
            placeholder="0 if no credit"
          />
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-ink">
          Agreed price (override — leave blank to use {formatPrice(basePrice, currency)})
        </label>
        <input
          type="number"
          min={0}
          value={customPrice}
          onChange={(e) => setCustomPrice(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-line bg-paper px-4 py-3 text-sm text-ink focus:border-moss focus:outline-none"
          placeholder={String(basePrice)}
        />
      </div>

      {/* Price summary */}
      <div className="rounded-xl border border-line bg-surface px-5 py-4 text-sm space-y-1.5">
        <div className="flex justify-between">
          <span className="text-ink-soft">Agreed price</span>
          <span className="font-medium text-ink">{formatPrice(finalPrice, currency)}</span>
        </div>
        {checkupCredit > 0 && (
          <div className="flex justify-between text-moss">
            <span>Checkup credit</span>
            <span>-{formatPrice(checkupCredit, currency)}</span>
          </div>
        )}
        {creditCalc && (
          <>
            <div className="flex justify-between">
              <span className="text-ink-soft">Remaining balance</span>
              <span className="font-medium text-ink">{formatPrice(creditCalc.creditedPrice, currency)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-ink-soft">Deposit (60%)</span>
              <span className="text-ink">{formatPrice(creditCalc.deposit, currency)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-ink-soft">Week 3 balance (40%)</span>
              <span className="text-ink">{formatPrice(creditCalc.balance, currency)}</span>
            </div>
          </>
        )}
        {service === 'checkup_call' && (
          <div className="flex justify-between">
            <span className="text-ink-soft">Payment required</span>
            <span className="font-medium text-ink">Full amount upfront</span>
          </div>
        )}
      </div>

      <button
        type="submit"
        disabled={isPending || !enquiry}
        className="rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-paper hover:bg-moss disabled:opacity-50"
      >
        {isPending ? 'Creating…' : 'Create client record'}
      </button>
    </form>
  )
}
