import { ChapterHeader } from '@/components/chapter-header'

const steps = [
  {
    number: '01',
    title: 'Anchor',
    subtitle: 'Your worth is not tied to the numbers',
    body: 'Written before a crisis when possible, an Anchor statement puts on paper who you are and what stays true about your work even in a terrible month, so a slow season never has to make you question your value.',
  },
  {
    number: '02',
    title: 'Threat Check',
    subtitle: 'The thing you have been avoiding, gently named',
    body: 'When you feel able, you can name the three things scaring you most, sit gently with the hardest one, and get clearer on roughly what it could cost, what the next 30 days could hold, and what stays safe.',
  },
  {
    number: '03',
    title: 'Quiet the Room',
    subtitle: 'Staying grounded when the outside world presses in',
    body: 'Separate facts from fear\'s story: look at actual numbers, messages, and records instead of guessing. Write down what is actually true today, and separate it from the exaggerated "always" or "never" stories exhaustion writes when you are carrying too much. When the voices and opinions of others start pulling at you, you can choose to step back a little and let any reactive responses settle before they go anywhere. For the quieter, heavier storms, like cash fear, marriage strain, or burnout, protect your rest with whatever small boundaries fit your week, and let one trusted person walk with you instead of carrying it alone.',
  },
  {
    number: '04',
    title: 'Next Move',
    subtitle: 'Moving again, gently',
    body: 'Once the loudest noise settles, you can check in with the people who matter most, steady your team or partner, and choose one small task you can finish within 24 hours that nobody can block or delay.',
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
