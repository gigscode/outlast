import { ArrowRight, Clock, Calendar } from 'lucide-react'
import { PRICING } from '@/lib/pricing/config'

const checkupDeliverables = [
  'One private 90-minute coaching session',
  'Identification of three major pressure points',
  'An initial Anchor statement',
  'One difficult threat mapped honestly',
  'A practical boundary or containment recommendation',
  'A written one-page session summary',
  'One clear action to take within 24 hours',
]

const sprintWeeks = [
  { week: 1, title: 'Anchor', desc: 'Understand your present situation and what matters.' },
  { week: 2, title: 'Threat Check', desc: 'Examine the difficult situation and identify what needs attention.' },
  { week: 3, title: 'Quiet the Room, Part 1', desc: 'Separate facts, fears, assumptions and unknowns.' },
  { week: 4, title: 'Quiet the Room, Part 2', desc: 'Get clearer on what you know, what you do not, and what you can influence.' },
  { week: 5, title: 'Private Boundaries', desc: 'Look at the relationships and private pressures that need honest attention.' },
  { week: 6, title: 'Next Move', desc: 'Identify a practical action and build a 90-day plan you can actually follow.' },
]

export function ServicesSection() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">

      {/* PRIMARY: Checkup Call */}
      <div>
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-moss sm:text-xs">
          Start here
        </p>

        <h2 className="mt-5 font-serif text-[2rem] leading-tight tracking-[-0.015em] text-ink sm:text-[2.6rem]">
          Start with an Outlast Checkup Call.
        </h2>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_380px] lg:gap-14">
          {/* Left: details */}
          <div>
            <p className="text-[17px] leading-[1.75] text-ink-soft">
              One private 90-minute session to understand what is weighing on you, separate what
              is actually happening from what you fear might happen, and leave with a considered
              next step.
            </p>

            <div className="mt-8">
              <p className="text-sm font-medium text-ink">What the session covers</p>
              <ul className="mt-4 space-y-2.5">
                {checkupDeliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[15px] leading-[1.6] text-ink-soft"
                  >
                    <span
                      className="mt-1.5 size-1.5 shrink-0 rounded-full bg-moss"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-8 text-sm leading-[1.7] text-ink-soft">
              If you choose to continue with the six-week Sprint within seven days of your Checkup
              Call, the full Checkup Call fee is credited toward the Sprint.
            </p>
          </div>

          {/* Right: pricing + CTA */}
          <div className="flex flex-col">
            <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-moss">
                <Clock className="size-3.5" aria-hidden="true" />
                90 minutes · One session
              </div>

              <div className="mt-6 space-y-3">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-sm text-ink-soft">Nigeria</span>
                  <span className="font-serif text-2xl text-ink">
                    {PRICING.checkup_call.NGN.label}
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-sm text-ink-soft">International</span>
                  <span className="font-serif text-2xl text-ink">
                    {PRICING.checkup_call.USD.label}
                  </span>
                </div>
              </div>

              <p className="mt-4 text-xs leading-[1.65] text-ink-soft">
                Payment is required before booking is confirmed. Next steps are explained
                after your enquiry is reviewed.
              </p>

              <a
                href="/enquire?service=checkup_call"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-5 py-4 text-sm font-medium text-paper transition-colors hover:bg-moss focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-moss focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                data-track="checkup-cta-services"
              >
                Enquire about a Checkup Call
                <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* SECONDARY: Six-Week Sprint */}
      <div className="mt-20 border-t border-line pt-16 sm:mt-24 sm:pt-20">
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-moss sm:text-xs">
          Extended support
        </p>

        <h2 className="mt-5 font-serif text-[2rem] leading-tight tracking-[-0.015em] text-ink sm:text-[2.6rem]">
          Six-week Outlast Private Sprint.
        </h2>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_380px] lg:gap-14">
          {/* Left: details */}
          <div>
            <p className="text-[17px] leading-[1.75] text-ink-soft">
              For people who need structured support beyond the initial Checkup. Six weeks of
              private 1-on-1 coaching that moves through all four Outlast stages with weekly
              sessions, daytime check-ins and written summaries each week.
            </p>

            <div className="mt-8">
              <p className="text-sm font-medium text-ink">Six weeks, one stage at a time</p>
              <ol className="mt-4 space-y-3">
                {sprintWeeks.map((w) => (
                  <li key={w.week} className="flex gap-3 text-sm leading-[1.65]">
                    <span className="mt-0.5 w-5 shrink-0 font-semibold tabular-nums text-moss">
                      {String(w.week).padStart(2, '0')}
                    </span>
                    <span>
                      <span className="font-medium text-ink">{w.title}.</span>{' '}
                      <span className="text-ink-soft">{w.desc}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Right: pricing + CTA */}
          <div className="flex flex-col">
            <div className="rounded-2xl border border-line bg-paper-deep p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-moss">
                <Calendar className="size-3.5" aria-hidden="true" />
                Six weeks · 1-on-1
              </div>

              <div className="mt-6 space-y-3">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-sm text-ink-soft">Nigeria</span>
                  <span className="font-serif text-2xl text-ink">
                    {PRICING.six_week_sprint.NGN.founding_label}
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-sm text-ink-soft">International</span>
                  <span className="font-serif text-2xl text-ink">
                    {PRICING.six_week_sprint.USD.founding_label}
                  </span>
                </div>
              </div>

              <p className="mt-4 text-xs leading-[1.65] text-ink-soft">
                60% is due before the engagement begins. The remaining 40% is due in Week 3.
                If you completed a Checkup Call within the past seven days, the full Checkup fee
                is credited toward this price.
              </p>

              <a
                href="/enquire?service=six_week_sprint"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-5 py-4 text-sm font-medium text-paper transition-colors hover:bg-moss focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-moss focus-visible:ring-offset-2 focus-visible:ring-offset-paper-deep"
                data-track="sprint-cta-services"
              >
                Enquire about the Sprint
                <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="mt-20 border-t border-line pt-14 sm:mt-24 sm:pt-16">
        <h2 className="font-serif text-[1.6rem] text-ink sm:text-[1.9rem]">
          Common questions
        </h2>
        <div className="mt-8 divide-y divide-line">
          {[
            {
              q: 'Who is Outlast for?',
              a: 'Outlast is for people carrying real responsibilities who are trying to think clearly during a difficult period. That might be a founder navigating uncertainty, a professional facing a difficult decision, or someone dealing with private pressure in their relationships or work. It is not a programme for people in crisis who need immediate clinical support.',
            },
            {
              q: 'What happens during the Checkup Call?',
              a: 'The 90 minutes is a private coaching conversation. You share what is happening, and the session works through the situation to identify the main pressure points, establish an initial Anchor statement, map one difficult threat and leave you with one clear action. You receive a written summary after the session.',
            },
            {
              q: 'Is the Checkup Call therapy?',
              a: 'No. Outlast is coaching, not therapy, psychotherapy, psychiatry or any form of medical or legal treatment. If your situation calls for clinical support, Outlast is not the right fit and that will always be said plainly. Seeking appropriate professional help when you need it is always the right decision.',
            },
            {
              q: 'What is the difference between the Checkup Call and the Sprint?',
              a: 'The Checkup Call is a single 90-minute session focused on your immediate situation. The Sprint is a six-week engagement that works through all four Outlast stages with ongoing support. Either can be a starting point. The Checkup Call fee is credited toward the Sprint if you continue within seven days.',
            },
            {
              q: 'How does payment work?',
              a: 'For the Checkup Call, full payment is required before the session is confirmed. For the Sprint, 60% is due before the engagement begins and 40% in Week 3. Payment details and next steps are confirmed after your enquiry is reviewed.',
            },
            {
              q: 'Can I join from outside Nigeria?',
              a: 'Yes. Outlast works with people internationally. Sessions are conducted privately and scheduling is handled around your time zone.',
            },
          ].map((faq) => (
            <div key={faq.q} className="py-6">
              <p className="text-base font-medium text-ink">{faq.q}</p>
              <p className="mt-2.5 text-base leading-[1.75] text-ink-soft">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
