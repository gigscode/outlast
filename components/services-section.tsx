import { ArrowRight, Clock, Calendar } from 'lucide-react'
import { ChapterHeader } from '@/components/chapter-header'
import { PRICING } from '@/lib/pricing/config'

const checkupDeliverables = [
  'Private 90-minute coaching conversation',
  'Clarity on what is actually weighing on you most',
  'An initial Anchor statement — who you are outside of this season',
  'One difficult threat named and mapped honestly',
  'A practical recommendation for protecting your energy and peace',
  'A written one-page summary of the session',
  'One clear action you can take within 24 hours',
]

const sprintWeeks = [
  { week: 1, title: 'Anchor', desc: 'Build your Anchor statement. Understand who you are, what you value, and what is actually happening beneath the noise.' },
  { week: 2, title: 'Threat Check', desc: 'Name the difficult thing honestly. Separate real threats from assumed ones, and begin a practical plan for the one that matters most.' },
  { week: 3, title: 'Quiet the Room — Part 1', desc: 'Separate facts from fear. Look clearly at what is known, what is unknown, and what is actually within your reach.' },
  { week: 4, title: 'Quiet the Room — Part 2', desc: 'Learn to stay steady when outside voices, opinions and noise try to pull you off course. Not managing appearances — staying grounded.' },
  { week: 5, title: 'Private Boundaries', desc: 'Look honestly at the relationships and private pressures that are costing you the most, and decide what needs to change.' },
  { week: 6, title: 'Next Move', desc: 'Land on one practical action you can take now. Build a 90-day rhythm that holds even when things get hard again.' },
]

export function ServicesSection() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      <ChapterHeader index="04" label="Ways to Work Together" />

      <div className="mt-9 grid gap-5 sm:mt-11 lg:grid-cols-2">

        {/* Checkup Call */}
        <article className="flex flex-col rounded-3xl border border-line bg-surface p-6 sm:p-8 lg:p-10">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-moss">
            <Clock className="size-3.5" aria-hidden="true" />
            90 minutes · One session
          </div>

          <h3 className="mt-4 font-serif text-[1.75rem] leading-tight tracking-[-0.01em] text-ink sm:text-[2rem]">
            Outlast Checkup Call
          </h3>
          <p className="mt-2 font-serif text-lg italic leading-snug text-ink-soft">
            A private 90-minute conversation
          </p>

          <p className="mt-5 text-base leading-[1.75] text-ink-soft">
            When things feel heavy and the noise is getting louder, sometimes the most useful thing
            is a clear, calm hour and a half with someone who will not panic alongside you. We look
            at what is actually happening, separate real problems from fear, and find the most
            practical next step.
          </p>

          <p className="mt-4 text-base leading-[1.75] text-ink-soft">
            This is a standalone paid service. It is not a free consultation, and it is not a sales
            pitch for anything else. What you receive is complete in itself.
          </p>

          <div className="mt-6">
            <p className="text-sm font-medium text-ink">What you receive</p>
            <ul className="mt-3 space-y-2">
              {checkupDeliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-[1.6] text-ink-soft">
                  <span className="mt-1 size-1.5 shrink-0 rounded-full bg-moss" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 rounded-xl border border-line bg-paper px-5 py-4">
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-sm text-ink-soft">Nigeria</span>
              <span className="font-serif text-xl text-ink">{PRICING.checkup_call.NGN.label}</span>
            </div>
            <div className="mt-2 flex items-baseline justify-between gap-4">
              <span className="text-sm text-ink-soft">International</span>
              <span className="font-serif text-xl text-ink">{PRICING.checkup_call.USD.label}</span>
            </div>
            <p className="mt-3 text-xs leading-[1.6] text-ink-soft">
              Full payment is required before the session is confirmed. Payment instructions are
              provided after your enquiry is reviewed.
            </p>
          </div>

          <p className="mt-4 text-sm leading-[1.65] text-ink-soft">
            If you join the 6-Week Sprint within seven days of your Checkup Call, the full Checkup
            Call fee is credited toward the Sprint price.
          </p>

          <div className="mt-8 md:mt-auto md:pt-8">
            <a
              href="/enquire?service=checkup_call"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-5 py-4 text-sm font-medium text-paper transition-colors hover:bg-moss focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-moss focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            >
              Send a private enquiry
              <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </article>

        {/* Six-Week Sprint */}
        <article className="flex flex-col rounded-3xl border border-line bg-paper-deep p-6 sm:p-8 lg:p-10">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-moss">
            <Calendar className="size-3.5" aria-hidden="true" />
            Six weeks · 1-on-1
          </div>

          <h3 className="mt-4 font-serif text-[1.75rem] leading-tight tracking-[-0.01em] text-ink sm:text-[2rem]">
            6-Week Outlast Sprint
          </h3>
          <p className="mt-2 font-serif text-lg italic leading-snug text-ink-soft">
            Deep, steady private support
          </p>

          <p className="mt-5 text-base leading-[1.75] text-ink-soft">
            Six weeks of private 1-on-1 coaching that moves through all four Outlast stages
            systematically. Weekly sessions combined with reasonable daytime check-ins — not
            24/7 on-call, but steady and consistent.
          </p>

          <p className="mt-4 text-base leading-[1.75] text-ink-soft">
            This is a deeper engagement for people who are ready to do the work. It is not an
            automatic follow-on from the Checkup Call — it is a separate application.
          </p>

          <div className="mt-6">
            <p className="text-sm font-medium text-ink">Six weeks, one stage at a time</p>
            <ol className="mt-3 space-y-3">
              {sprintWeeks.map((w) => (
                <li key={w.week} className="flex gap-3 text-sm leading-[1.6]">
                  <span className="mt-0.5 shrink-0 font-semibold tabular-nums text-moss">
                    {String(w.week).padStart(2, '0')}
                  </span>
                  <span>
                    <span className="font-medium text-ink">{w.title}</span>
                    <span className="ml-2 text-ink-soft">{w.desc}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-8 rounded-xl border border-line bg-paper px-5 py-4">
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-sm text-ink-soft">Nigeria</span>
              <span className="font-serif text-xl text-ink">{PRICING.six_week_sprint.NGN.founding_label}</span>
            </div>
            <div className="mt-2 flex items-baseline justify-between gap-4">
              <span className="text-sm text-ink-soft">International</span>
              <span className="font-serif text-xl text-ink">{PRICING.six_week_sprint.USD.founding_label}</span>
            </div>
            <p className="mt-3 text-xs leading-[1.6] text-ink-soft">
              An introductory price is available for the first few people who begin this engagement.
              Whether that price applies to you will be confirmed after your enquiry is reviewed —
              not before. Fees and payment timing are always discussed openly before any commitment
              is made.
            </p>
          </div>

          <div className="mt-8 md:mt-auto md:pt-8">
            <a
              href="/enquire?service=six_week_sprint"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-5 py-4 text-sm font-medium text-paper transition-colors hover:bg-moss focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-moss focus-visible:ring-offset-2 focus-visible:ring-offset-paper-deep"
            >
              Send a private enquiry
              <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </article>
      </div>

      {/* FAQ */}
      <div className="mt-10 sm:mt-12">
        <h2 className="font-serif text-[1.5rem] text-ink sm:text-[1.75rem]">Common questions</h2>
        <div className="mt-6 divide-y divide-line">
          {[
            {
              q: 'Do I need the Checkup Call before applying for the Sprint?',
              a: 'No. The Checkup Call is a standalone service. You can apply for the Sprint directly. If you have already completed a Checkup Call, its fee will be credited toward the Sprint when you apply within seven days.',
            },
            {
              q: 'Is there a money-back guarantee?',
              a: 'Fees and expectations are discussed and agreed before any payment is made. Refund terms will be explained clearly before you pay anything.',
            },
            {
              q: 'Can I work with Olajide if I live outside Nigeria?',
              a: 'Yes. Outlast works with clients internationally. Sessions are conducted privately, and scheduling accounts for different time zones.',
            },
            {
              q: 'What is the difference between coaching and therapy?',
              a: 'Outlast is coaching — a practical, structured engagement focused on clarity, decisions and progress. It is not therapy, psychiatry, medical care, or legal advice. If you need those, Outlast is not the right service, and I will always tell you that honestly.',
            },
            {
              q: 'How does pricing work for the 6-Week Sprint?',
              a: 'An introductory price is available for the first few people who begin this engagement. Whether that applies to you is confirmed after your enquiry is reviewed. Fees, timing and expectations are always discussed openly before any commitment is made — there is no surprise bill.',
            },
          ].map((faq) => (
            <div key={faq.q} className="py-5">
              <p className="text-base font-medium text-ink">{faq.q}</p>
              <p className="mt-2 text-base leading-[1.75] text-ink-soft">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
