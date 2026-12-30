import { ArrowDown, MessageCircle } from 'lucide-react'
import { WHATSAPP_CHECKUP } from '@/lib/links'

export function Hero() {
  return (
    <section className="relative">
      <div className="mx-auto max-w-6xl px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-20 lg:pb-28 lg:pt-24">
        <div className="max-w-4xl">
          <p className="flex animate-in items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-moss duration-500 fill-mode-both fade-in sm:text-xs">
            <span className="h-px w-6 bg-moss/60 sm:w-8" aria-hidden="true" />
            A four-step guide for heavy, empty, and loud seasons
          </p>

          <h1 className="mt-6 max-w-[19ch] animate-in text-balance font-serif text-[2.6rem] leading-[1.05] tracking-[-0.02em] text-ink duration-700 delay-100 fill-mode-both fade-in slide-in-from-bottom-2 ease-out sm:mt-7 sm:text-[3.4rem] sm:leading-[1.03] lg:text-[4.25rem]">
            Think clearly when life, work, or relationships{' '}
            <em className="font-normal italic">test your footing.</em>
          </h1>

          <p className="mt-6 max-w-[40rem] animate-in text-pretty text-[17px] leading-[1.65] text-ink-soft duration-700 delay-200 fill-mode-both fade-in slide-in-from-bottom-2 ease-out sm:mt-8 sm:text-lg sm:leading-[1.7]">
            Not every hard season makes noise. Sometimes it is a quiet, fiery stretch, an empty
            season where nothing seems to move, or an unpalatable chapter in your career, marriage,
            or life&apos;s work. You do not have to freeze, and you do not have to pretend you are
            fine. Outlast is a calm, practical framework to help you walk through it one steady
            step at a time.
          </p>

          <div className="mt-8 flex animate-in flex-col items-stretch gap-5 duration-700 delay-300 fill-mode-both fade-in slide-in-from-bottom-2 ease-out sm:mt-10 sm:flex-row sm:items-center sm:gap-7">
            <a
              href={WHATSAPP_CHECKUP}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-ink px-6 py-4 text-center text-[15px] font-medium text-paper transition-colors hover:bg-moss focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-moss focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
            >
              <MessageCircle className="size-[18px] shrink-0" aria-hidden="true" />
              Ask about the 90-Minute Checkup Call
            </a>

            <a
              href="#steps"
              className="group inline-flex items-center justify-center gap-2 text-[15px] font-medium text-ink underline decoration-line underline-offset-[6px] transition-colors hover:text-moss hover:decoration-moss/40 sm:justify-start"
            >
              Read how the four steps work
              <ArrowDown
                className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
