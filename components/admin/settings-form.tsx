'use client'

import { useState, useTransition } from 'react'
import { updateSetting } from '@/lib/actions/admin-actions'

export function SettingsForm({ settings }: { settings: Record<string, unknown> }) {
  const [isPending, startTransition] = useTransition()
  const [saved, setSaved] = useState<string | null>(null)

  const [slotsNGN, setSlotsNGN] = useState(String(settings['founding_slots_ngn'] ?? 3))
  const [slotsUSD, setSlotsUSD] = useState(String(settings['founding_slots_usd'] ?? 3))
  const [instrNGN, setInstrNGN] = useState(
    String(settings['payment_instructions_ngn'] ?? '')
  )
  const [instrUSD, setInstrUSD] = useState(
    String(settings['payment_instructions_usd'] ?? '')
  )
  const [checkupActive, setCheckupActive] = useState(
    settings['checkup_service_active'] !== false
  )
  const [sprintActive, setSprintActive] = useState(
    settings['sprint_service_active'] !== false
  )

  function save(e: React.FormEvent) {
    e.preventDefault()
    setSaved(null)
    startTransition(async () => {
      await Promise.all([
        updateSetting('founding_slots_ngn', parseInt(slotsNGN)),
        updateSetting('founding_slots_usd', parseInt(slotsUSD)),
        updateSetting('payment_instructions_ngn', instrNGN),
        updateSetting('payment_instructions_usd', instrUSD),
        updateSetting('checkup_service_active', checkupActive),
        updateSetting('sprint_service_active', sprintActive),
      ])
      setSaved('Settings saved.')
    })
  }

  return (
    <form onSubmit={save} className="max-w-2xl space-y-8">
      {saved && (
        <div className="rounded-xl border border-moss/30 bg-moss/5 px-4 py-3 text-sm text-moss">
          {saved}
        </div>
      )}

      <fieldset className="space-y-5">
        <legend className="font-serif text-lg text-ink">Founding-client allocation</legend>
        <p className="text-sm text-ink-soft">
          How many founding-client slots are available per market. Availability is confirmed
          server-side before any price is communicated.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-ink">Nigeria slots</label>
            <input type="number" min={0} value={slotsNGN} onChange={(e) => setSlotsNGN(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-line bg-paper px-4 py-3 text-sm text-ink focus:border-moss focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink">International slots</label>
            <input type="number" min={0} value={slotsUSD} onChange={(e) => setSlotsUSD(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-line bg-paper px-4 py-3 text-sm text-ink focus:border-moss focus:outline-none" />
          </div>
        </div>
        <p className="text-xs text-ink-soft">
          Current usage: NGN used = {String(settings['founding_slots_ngn_used'] ?? 0)},
          USD used = {String(settings['founding_slots_usd_used'] ?? 0)}
        </p>
      </fieldset>

      <fieldset className="space-y-5">
        <legend className="font-serif text-lg text-ink">Payment instructions</legend>
        <p className="text-sm text-ink-soft">
          These are shared with clients privately after their enquiry is accepted. Never publish
          bank details publicly.
        </p>
        <div>
          <label className="block text-sm font-medium text-ink">Nigeria (NGN)</label>
          <textarea rows={4} value={instrNGN} onChange={(e) => setInstrNGN(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-line bg-paper px-4 py-3 text-sm text-ink focus:border-moss focus:outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium text-ink">International (USD)</label>
          <textarea rows={4} value={instrUSD} onChange={(e) => setInstrUSD(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-line bg-paper px-4 py-3 text-sm text-ink focus:border-moss focus:outline-none" />
        </div>
      </fieldset>

      <fieldset className="space-y-4">
        <legend className="font-serif text-lg text-ink">Service availability</legend>
        <label className="flex cursor-pointer items-center gap-3 text-sm text-ink">
          <input type="checkbox" checked={checkupActive} onChange={(e) => setCheckupActive(e.target.checked)}
            className="size-4 accent-moss" />
          Checkup Call is currently available
        </label>
        <label className="flex cursor-pointer items-center gap-3 text-sm text-ink">
          <input type="checkbox" checked={sprintActive} onChange={(e) => setSprintActive(e.target.checked)}
            className="size-4 accent-moss" />
          6-Week Sprint is currently available
        </label>
      </fieldset>

      <button type="submit" disabled={isPending}
        className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper hover:bg-moss disabled:opacity-50">
        {isPending ? 'Saving…' : 'Save settings'}
      </button>
    </form>
  )
}
