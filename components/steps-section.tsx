const steps = [
  {
    number: '01',
    title: 'Anchor',
    body: 'Understand your present situation and what actually matters. Establish what is true about who you are, separate from the pressure of the moment.',
  },
  {
    number: '02',
    title: 'Threat Check',
    body: 'Examine the difficult situation honestly. Identify what genuinely needs attention and what is assumption, fear or noise.',
  },
  {
    number: '03',
    title: 'Quiet the Room',
    body: 'Separate facts, fears, assumptions and unknowns. Get clearer on what you actually know, what you do not, and what is within your reach.',
  },
  {
    number: '04',
    title: 'Next Move',
    body: 'Identify one practical, considered action. Not a complete solution, but a clear step you can take from where you are now.',
  },
]

export function StepsSection() {
  return (
    <section id="steps" className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-moss sm:text-xs">
        The Outlast approach
      </p>

      <h2 className="mt-5 max-w-2xl text-balance font-serif text-[1.9rem] leading-[1.12] tracking-[-0.015em] text-ink sm:text-[2.4rem]">
        A structured way to think through what is happening and what to do next.
      </h2>

      <ol className="mt-10 grid gap-4 sm:mt-12 sm:gap-5 md:grid-cols-2 lg:grid-cols-4">
        {steps.map((step) => (
          <li
            key={step.number}
            className="flex flex-col rounded-2xl border border-line bg-surface p-6"
          >
            <span
              aria-hidden="true"
              className="text-xs font-semibold uppercase tabular-nums tracking-[0.18em] text-moss"
            >
              {step.number}
            </span>

            <h3 className="mt-4 font-serif text-[1.4rem] leading-tight tracking-[-0.01em] text-ink">
              {step.title}
            </h3>
            <p className="mt-3 text-sm leading-[1.7] text-ink-soft">{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
