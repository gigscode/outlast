import { ChapterHeader } from '@/components/chapter-header'

export function HeartSection() {
  return (
    <section id="heart" className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      <ChapterHeader index="01" label="The Heart of Outlast" variant="eyebrow" />

      <h2 className="mt-5 max-w-4xl text-balance font-serif text-[2.15rem] leading-[1.1] tracking-[-0.02em] text-ink sm:mt-7 sm:text-5xl lg:text-[3.5rem]">
        Rest if you need to. Then take the next clear step.
      </h2>

      <div className="mt-8 max-w-[40rem] space-y-5 text-[17px] leading-[1.7] text-ink-soft sm:mt-10 sm:text-lg sm:leading-[1.75]">
        <p className="first-letter:float-left first-letter:mr-2.5 first-letter:mt-1 first-letter:font-serif first-letter:text-[3.7rem] first-letter:leading-[0.78] first-letter:text-moss">
          It is easy for people on the outside to tell you not to quit.
        </p>
        <p>
          When you are walking through a loud crisis, a quiet fiery trial, an empty season with
          no visible fruit, or unpalatable strain in your career, marriage, or relationships,
          louder motivation does not help.
        </p>
        <p>
          Inspired by the rhythm in Acts 20:1, Outlast helps you pause without abandoning what
          matters, separate real facts from panic, gather trusted people around you, and move
          forward again.
        </p>
      </div>
    </section>
  )
}
