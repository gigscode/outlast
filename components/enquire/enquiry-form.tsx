'use client'

import { useState, useTransition, useRef } from 'react'
import { submitEnquiry } from '@/lib/actions/submit-enquiry'
import { PRICING } from '@/lib/pricing/config'

type FieldErrors = Record<string, string[]>

function trackEvent(name: string, props?: Record<string, string>) {
  if (typeof window === 'undefined') return
  if (typeof (window as any).gtag === 'function') {
    ;(window as any).gtag('event', name, props)
  } else if (process.env.NODE_ENV !== 'production') {
    console.debug('[track]', name, props)
  }
}

const COUNTRIES = [
  'Nigeria', 'United States', 'United Kingdom', 'Canada', 'Australia', 'Germany',
  'France', 'Netherlands', 'South Africa', 'Ghana', 'Kenya', 'Other',
]

export function EnquiryForm() {
  const [isPending, startTransition] = useTransition()
  const [submitted, setSubmitted] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})
  const hasTrackedStart = useRef(false)

  const [form, setForm] = useState({
    full_name: '',
    email: '',
    country: '',
    currency: '' as 'NGN' | 'USD' | '',
    interested_service: '' as 'checkup_call' | 'six_week_sprint' | '',
    current_situation: '',
    main_difficulty: '',
    desired_support: '',
    referral_source: '',
    coaching_scope_acknowledged: false,
  })

  function update(field: string, value: string | boolean) {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (fieldErrors[field]) setFieldErrors((prev) => ({ ...prev, [field]: [] }))
    // Fire enquiry_started once on first interaction
    if (!hasTrackedStart.current) {
      hasTrackedStart.current = true
      const service = field === 'interested_service' ? String(value) : form.interested_service
      trackEvent(service === 'six_week_sprint' ? 'sprint_enquiry_started' : 'checkup_enquiry_started')
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setServerError(null)
    setFieldErrors({})

    startTransition(async () => {
      const result = await submitEnquiry(form)
      if (result.success) {
        setSubmitted(true)
        trackEvent(form.interested_service === 'six_week_sprint' ? 'sprint_enquiry_completed' : 'checkup_enquiry_completed')
      } else {
        setServerError(result.error)
        if (result.fieldErrors) setFieldErrors(result.fieldErrors)
      }
    })
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-line bg-surface p-8 sm:p-12">
        <div className="mx-auto max-w-lg text-center">
          <div className="mx-auto mb-6 flex size-12 items-center justify-center rounded-full bg-moss/10">
            <svg className="size-6 text-moss" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="font-serif text-2xl text-ink">Your enquiry has been received.</h2>
          <p className="mt-4 text-base leading-[1.75] text-ink-soft">
            It will be reviewed privately within 48 hours. If your situation feels right for
            Outlast, you will receive a personal response with the next step.
          </p>
          <p className="mt-4 text-base leading-[1.75] text-ink-soft">
            Please do not send a follow-up message straight away. Every enquiry is read
            carefully, and you will hear back.
          </p>
        </div>
      </div>
    )
  }

  const err = (field: string) => fieldErrors[field]?.[0]

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-8">
      {serverError && (
        <div className="rounded-xl border border-destructive/30 bg-destructive/5 px-5 py-4 text-sm text-destructive">
          {serverError}
        </div>
      )}

      {/* Identity */}
      <fieldset className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="full_name" className="block text-sm font-medium text-ink">
              Full name <span className="text-destructive">*</span>
            </label>
            <input
              id="full_name"
              type="text"
              autoComplete="name"
              required
              value={form.full_name}
              onChange={(e) => update('full_name', e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-line bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink-soft/50 focus:border-moss focus:outline-none focus:ring-1 focus:ring-moss"
              placeholder="Your full name"
            />
            {err('full_name') && <p className="mt-1 text-xs text-destructive">{err('full_name')}</p>}
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-ink">
              Email address <span className="text-destructive">*</span>
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              required
              value={form.email}
              onChange={(e) => update('email', e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-line bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink-soft/50 focus:border-moss focus:outline-none focus:ring-1 focus:ring-moss"
              placeholder="you@example.com"
            />
            {err('email') && <p className="mt-1 text-xs text-destructive">{err('email')}</p>}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="country" className="block text-sm font-medium text-ink">
              Country <span className="text-destructive">*</span>
            </label>
            <select
              id="country"
              required
              value={form.country}
              onChange={(e) => update('country', e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-line bg-paper px-4 py-3 text-sm text-ink focus:border-moss focus:outline-none focus:ring-1 focus:ring-moss"
            >
              <option value="">Select country</option>
              {COUNTRIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            {err('country') && <p className="mt-1 text-xs text-destructive">{err('country')}</p>}
          </div>
          <div>
            <label htmlFor="currency" className="block text-sm font-medium text-ink">
              Preferred currency <span className="text-destructive">*</span>
            </label>
            <select
              id="currency"
              required
              value={form.currency}
              onChange={(e) => update('currency', e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-line bg-paper px-4 py-3 text-sm text-ink focus:border-moss focus:outline-none focus:ring-1 focus:ring-moss"
            >
              <option value="">Select currency</option>
              <option value="NGN">Nigerian Naira (₦)</option>
              <option value="USD">US Dollar ($)</option>
            </select>
            {err('currency') && <p className="mt-1 text-xs text-destructive">{err('currency')}</p>}
          </div>
        </div>
      </fieldset>

      {/* Service */}
      <fieldset className="space-y-3">
        <legend className="text-sm font-medium text-ink">
          Which service are you enquiring about? <span className="text-destructive">*</span>
        </legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            {
              value: 'checkup_call' as const,
              label: '90-Minute Checkup Call',
              sub: form.currency === 'NGN'
                ? PRICING.checkup_call.NGN.label
                : form.currency === 'USD'
                ? PRICING.checkup_call.USD.label
                : '₦50,000 / $150',
            },
            {
              value: 'six_week_sprint' as const,
              label: '6-Week Outlast Sprint',
              sub: form.currency === 'NGN'
                ? 'From ' + PRICING.six_week_sprint.NGN.founding_label
                : form.currency === 'USD'
                ? 'From ' + PRICING.six_week_sprint.USD.founding_label
                : 'From ₦300,000 / $1,200',
            },
          ].map((opt) => (
            <label
              key={opt.value}
              className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors ${
                form.interested_service === opt.value
                  ? 'border-moss bg-moss/5'
                  : 'border-line bg-surface hover:border-moss/40'
              }`}
            >
              <input
                type="radio"
                name="interested_service"
                value={opt.value}
                checked={form.interested_service === opt.value}
                onChange={() => update('interested_service', opt.value)}
                className="mt-0.5 accent-moss"
              />
              <span>
                <span className="block text-sm font-medium text-ink">{opt.label}</span>
                <span className="block text-xs text-ink-soft">{opt.sub}</span>
              </span>
            </label>
          ))}
        </div>
        {err('interested_service') && (
          <p className="text-xs text-destructive">{err('interested_service')}</p>
        )}
      </fieldset>

      {/* Optional open text */}
      <fieldset className="space-y-5">
        <p className="text-sm text-ink-soft">
          The next three fields are optional. Share only what feels comfortable. There is no need
          to disclose anything you are not ready to share.
        </p>

        <div>
          <label htmlFor="current_situation" className="block text-sm font-medium text-ink">
            What has been happening recently?
          </label>
          <textarea
            id="current_situation"
            rows={4}
            value={form.current_situation}
            onChange={(e) => update('current_situation', e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-line bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink-soft/50 focus:border-moss focus:outline-none focus:ring-1 focus:ring-moss"
            placeholder="A brief description in your own words, as much or as little as you like."
          />
        </div>

        <div>
          <label htmlFor="main_difficulty" className="block text-sm font-medium text-ink">
            What feels most difficult right now?
          </label>
          <textarea
            id="main_difficulty"
            rows={4}
            value={form.main_difficulty}
            onChange={(e) => update('main_difficulty', e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-line bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink-soft/50 focus:border-moss focus:outline-none focus:ring-1 focus:ring-moss"
            placeholder="Optional."
          />
        </div>

        <div>
          <label htmlFor="desired_support" className="block text-sm font-medium text-ink">
            What kind of support are you hoping for?
          </label>
          <textarea
            id="desired_support"
            rows={3}
            value={form.desired_support}
            onChange={(e) => update('desired_support', e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-line bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink-soft/50 focus:border-moss focus:outline-none focus:ring-1 focus:ring-moss"
            placeholder="Optional."
          />
        </div>

        <div>
          <label htmlFor="referral_source" className="block text-sm font-medium text-ink">
            How did you hear about Outlast?
          </label>
          <input
            id="referral_source"
            type="text"
            value={form.referral_source}
            onChange={(e) => update('referral_source', e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-line bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink-soft/50 focus:border-moss focus:outline-none focus:ring-1 focus:ring-moss"
            placeholder="Optional."
          />
        </div>
      </fieldset>

      {/* Acknowledgement */}
      <div className="rounded-xl border border-line bg-paper-deep px-5 py-5">
        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            checked={form.coaching_scope_acknowledged}
            onChange={(e) => update('coaching_scope_acknowledged', e.target.checked)}
            className="mt-0.5 size-4 accent-moss"
            required
          />
          <span className="text-sm leading-[1.65] text-ink-soft">
            I understand that Outlast provides practical coaching and guidance. It is not medical
            care, psychotherapy, psychiatry, or legal representation. If I am in an acute
            medical, safety, or legal emergency, I know to contact the appropriate emergency
            services. <span className="text-destructive">*</span>
          </span>
        </label>
        {err('coaching_scope_acknowledged') && (
          <p className="mt-2 text-xs text-destructive">{err('coaching_scope_acknowledged')}</p>
        )}
      </div>

      {/* Privacy note */}
      <p className="text-xs leading-[1.65] text-ink-soft">
        Your enquiry is treated with complete confidentiality. It will not be shared with any
        third party. See our <a href="/privacy" className="underline hover:text-ink">Privacy Policy</a> for
        full details.
      </p>

      <button
        type="submit"
        disabled={isPending}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-4 text-sm font-medium text-paper transition-colors hover:bg-moss disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-moss focus-visible:ring-offset-2 focus-visible:ring-offset-paper sm:w-auto sm:min-w-[200px]"
      >
        {isPending ? 'Sending…' : 'Send my enquiry'}
      </button>
    </form>
  )
}
