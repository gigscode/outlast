import { ChapterHeader } from '@/components/chapter-header'

const steps = [
  {
    number: '01',
    title: 'Anchor',
    subtitle: 'Do not tie your worth to the numbers',
    body: 'Written before a crisis when possible. You put on paper who you are and what stays true about your work even in a terrible month, so a slow season does not make you question your value.',
  },
  {
    number: '02',
    title: 'Threat Check',
    subtitle: 'Face the thing you are dodging',
    body: 'List the three things scaring you most, pick the one you hate looking at, and write down roughly what it could cost, what you will do in the next 30 days, and what stays safe.',
  },
  {
    number: '03',
    title: 'Quiet the Room',
    subtitle: 'Public noise and private storms',
    body: 'First, check real facts: actual messages, refunds, or records instead of guessing. For public noise, step back for a set number of days, mute the apps, and draft angry replies in a private notes app without sending them. For private storms like cash fear, marriage strain, or burnout, put simple walls around your phone and schedule and bring in one trusted person.',
  },
  {
    number: '04',
    title: 'Next Move',
    subtitle: 'Get moving again',
    body: 'Once the loudest noise settles, check in with the people who matter most, calm your team or partner, and finish one small task within 24 hours that nobody can block or delay.',
  },
]

export function StepsSection() {
  return (
    <section id="steps" className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      <ChapterHeader index="02" label="The Four Steps in Plain English" />

      <ol className="mt-9 grid gap-4 sm:mt-11 sm:gap-5 md:grid-cols-2">
        {steps.map((step) => (
          <li
            key={step.number}
            className="flex h-full flex-col rounded-2xl border border-line bg-surface p-6 sm:p-8"
          >
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="text-xs font-semibold uppercase tabular-nums tracking-[0.18em] text-moss"
              >
                {step.number}
              </span>
              <span className="h-px flex-1 bg-line" aria-hidden="true" />
            </div>

            <h3 className="mt-5 font-serif text-[1.7rem] leading-tight tracking-[-0.01em] text-ink sm:mt-6 sm:text-[1.9rem]">
              {step.title}
            </h3>
            <p className="mt-1.5 font-serif text-[1.08rem] italic leading-snug text-ink-soft">
              {step.subtitle}
            </p>
            <p className="mt-5 text-base leading-[1.7] text-ink-soft">{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
