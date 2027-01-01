import { ArrowRight } from 'lucide-react'

export function Hero() {
  return (
    <section className="relative">
      <div className="mx-auto max-w-6xl px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-20 lg:pb-28 lg:pt-24">
        <div className="max-w-3xl">
          <p className="flex animate-in items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-moss duration-500 fill-mode-both fade-in sm:text-xs">
            <span className="h-px w-6 bg-moss/60 sm:w-8" aria-hidden="true" />
            Private coaching for difficult seasons
          </p>

          <h1 className="mt-6 animate-in text-balance font-serif text-[2.6rem] leading-[1.05] tracking-[-0.02em] text-ink duration-700 delay-100 fill-mode-both fade-in slide-in-from-bottom-2 ease-out sm:mt-7 sm:text-[3.4rem] sm:leading-[1.03] lg:text-[4.25rem]">
            When life becomes difficult, you need room to think clearly about{' '}
            <em className="font-normal italic">what comes next.</em>
          </h1>

          <p className="mt-6 max-w-[38rem] animate-in text-pretty text-[17px] leading-[1.7] text-ink-soft duration-700 delay-200 fill-mode-both fade-in slide-in-from-bottom-2 ease-out sm:mt-8 sm:text-lg sm:leading-[1.75]">
            Outlast offers structured private coaching for people carrying difficult
            responsibilities, facing uncertainty and trying to work out their next move.
          </p>

          <div className="mt-8 animate-in duration-700 delay-300 fill-mode-both fade-in slide-in-from-bottom-2 ease-out sm:mt-10">
            <a
              href="/enquire?service=checkup_call"
              className="inline-flex items-center gap-2.5 rounded-full bg-ink px-6 py-4 text-[15px] font-medium text-paper transition-colors hover:bg-moss focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-moss focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
              data-track="checkup-cta-hero"
            >
              Explore the Checkup Call
              <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
