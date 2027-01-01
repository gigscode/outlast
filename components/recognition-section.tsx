const situations = [
  'Carrying significant responsibilities while privately feeling overwhelmed.',
  'Facing decisions with incomplete information and no clear right answer.',
  'Replaying difficult conversations, trying to work out what you should have said.',
  'Feeling responsible for everyone around you while rarely checking in on yourself.',
  'Struggling to separate what is actually happening from what you fear might happen.',
  'Knowing you need to make a move but unsure which one, or whether now is the right time.',
]

export function RecognitionSection() {
  return (
    <section
      id="recognition"
      className="border-y border-line bg-paper-deep"
    >
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-moss sm:text-xs">
          You may recognise some of this
        </p>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {situations.map((s) => (
            <li
              key={s}
              className="flex items-start gap-3 rounded-2xl border border-line bg-paper px-5 py-4"
            >
              <span
                className="mt-1.5 size-1.5 shrink-0 rounded-full bg-moss"
                aria-hidden="true"
              />
              <span className="text-[15px] leading-[1.65] text-ink-soft">{s}</span>
            </li>
          ))}
        </ul>

        <p className="mt-8 max-w-xl text-[15px] leading-[1.75] text-ink-soft">
          These are not signs that something is wrong with you. They are signs that you are
          carrying something real and that some structured thinking space might help.
        </p>
      </div>
    </section>
  )
}
