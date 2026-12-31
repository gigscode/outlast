import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { EnquiryForm } from '@/components/enquire/enquiry-form'

export const metadata: Metadata = {
  title: 'Private Enquiry · Outlast',
  description:
    'Send a private enquiry about the 90-Minute Checkup Call or the 6-Week Outlast Sprint. All enquiries are reviewed personally.',
}

export default function EnquirePage() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <SiteHeader />

      <main id="main">
        <section className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
          <p className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-moss sm:text-xs">
            <span className="h-px w-6 bg-moss/60" aria-hidden="true" />
            Private Enquiry
          </p>

          <h1 className="mt-6 font-serif text-[2.2rem] leading-[1.1] tracking-[-0.015em] text-ink sm:text-[2.8rem]">
            Let&apos;s see if Outlast is a good fit.
          </h1>

          <div className="mt-5 max-w-xl space-y-4 text-[17px] leading-[1.75] text-ink-soft">
            <p>
              Every enquiry is read personally. If your situation feels like a good fit for the
              work, you will receive a thoughtful response within 48 hours explaining the next step.
            </p>
            <p>
              There is no automatic acceptance, no immediate payment request, and no pressure. You
              are simply starting a private conversation.
            </p>
          </div>

          {/* Safety notice */}
          <div className="mt-8 rounded-xl border border-amber-200 bg-amber-50/60 px-5 py-4 text-sm leading-[1.7] text-amber-900">
            <strong className="font-semibold">If you are in immediate distress or danger:</strong>{' '}
            please contact your local emergency services, a crisis helpline, or a licensed mental
            health professional right away. This enquiry form is not monitored in real time and is
            not suitable for emergencies.
          </div>

          <div className="mt-10 sm:mt-12">
            <EnquiryForm />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
