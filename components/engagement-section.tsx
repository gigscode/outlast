import { Info, MessageCircle } from 'lucide-react'
import { ChapterHeader } from '@/components/chapter-header'
import { WHATSAPP_CHECKUP, WHATSAPP_SPRINT } from '@/lib/links'

const ctaClassName =
  'inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-ink px-4 py-4 text-center text-sm font-medium text-paper transition-colors hover:bg-moss focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-moss focus-visible:ring-offset-2 focus-visible:ring-offset-surface sm:px-5 sm:text-[15px]'

export function EngagementSection() {
  return (
    <section id="work" className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      <ChapterHeader index="04" label="How People Work With Me" />

      <div className="mt-9 grid gap-4 sm:mt-11 sm:gap-5 md:grid-cols-2">
        <article className="flex h-full flex-col rounded-3xl border border-line bg-surface p-6 sm:p-8 lg:p-10">
          <h3 className="font-serif text-2xl leading-tight tracking-[-0.01em] text-ink sm:text-[1.9rem]">
            90-Minute Checkup Call
          </h3>
          <p className="mt-2 font-serif text-lg italic leading-snug text-moss">
            One focused private session
          </p>
          <p className="mt-5 text-base leading-[1.7] text-ink-soft">
            We look calmly at what is really going wrong, separate facts from panic, and map out
            your immediate next move. It is also a relaxed way to see whether the 6-week sprint
            feels like a good fit for you.
          </p>

          <div className="mt-8 md:mt-auto md:pt-10">
            <a
              href={WHATSAPP_CHECKUP}
              target="_blank"
              rel="noopener noreferrer"
              className={ctaClassName}
            >
              <MessageCircle className="size-[18px] shrink-0" aria-hidden="true" />
              Ask about a Checkup Call
            </a>
          </div>
        </article>

        <article className="flex h-full flex-col rounded-3xl border border-line bg-paper-deep p-6 sm:p-8 lg:p-10">
          <h3 className="font-serif text-2xl leading-tight tracking-[-0.01em] text-ink sm:text-[1.9rem]">
            6-Week 1-on-1 Outlast Sprint
          </h3>
          <p className="mt-2 font-serif text-lg italic leading-snug text-moss">
            Deep, steady support over six weeks
          </p>
          <p className="mt-5 text-base leading-[1.7] text-ink-soft">
            Weekly private 1-on-1 calls plus daytime message check-ins that respect both of our
            rhythms, as we build your Anchor statement, 30-day threat plan, and 90-day habit
            rhythm.
          </p>

          <div className="mt-8 md:mt-auto md:pt-10">
            <a
              href={WHATSAPP_SPRINT}
              target="_blank"
              rel="noopener noreferrer"
              className={`${ctaClassName} focus-visible:ring-offset-paper-deep`}
            >
              <MessageCircle className="size-[18px] shrink-0" aria-hidden="true" />
              Ask about the 6-Week Sprint
            </a>
          </div>
        </article>
      </div>

      <div className="mt-5 flex items-start gap-3.5 rounded-2xl border border-line bg-surface/70 px-5 py-5 sm:mt-6 sm:gap-4 sm:px-7">
        <Info className="mt-0.5 size-[18px] shrink-0 text-moss" aria-hidden="true" />
        <p className="text-sm leading-[1.7] text-ink-soft sm:text-[15px]">
          <strong className="font-semibold text-ink">A gentle note:</strong> Outlast is
          practical guidance and coaching, not medical, mental health, or legal care. If something
          is ever a legal, safety, or health emergency, a licensed professional is the right
          person to turn to, and I will always point you there.
        </p>
      </div>
    </section>
  )
}
