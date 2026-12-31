import { Check } from 'lucide-react'
import { ChapterHeader } from '@/components/chapter-header'

const outcomes = [
  'A clearer sense of who you are outside of this season — something to hold onto when things feel uncertain.',
  'A more honest picture of what is actually happening, separate from the fear and noise around it.',
  'At least one difficult thing named, faced, and given a practical shape instead of left to grow in the dark.',
  'A steadier rhythm for the days ahead — not a perfect plan, but a real one you can actually follow.',
]

export function OutcomesSection() {
  return (
    <section id="outcomes" className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      <ChapterHeader index="03" label="What Changes When You Work Through This" />

      <div className="mt-9 rounded-3xl border border-line bg-paper-deep p-6 sm:mt-11 sm:p-10 lg:p-12">
        <ul className="grid gap-x-12 gap-y-5 md:grid-cols-2 md:gap-y-7">
          {outcomes.map((outcome) => (
            <li key={outcome} className="flex items-start gap-3.5">
              <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-moss text-paper">
                <Check className="size-3" strokeWidth={3} aria-hidden="true" />
              </span>
              <span className="text-pretty text-base leading-[1.65] text-ink">{outcome}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
