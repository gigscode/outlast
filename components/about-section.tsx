import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

export function AboutSection() {
  return (
    <section id="about" className="bg-ink text-paper">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-12 lg:gap-14 lg:py-28">
        <div className="lg:col-span-7">
          <p className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-moss-light sm:text-xs">
            <span className="h-px w-6 bg-moss-light/60 sm:w-8" aria-hidden="true" />
            About Olajide Igbalaye
          </p>

          <h2 className="mt-6 max-w-2xl text-balance font-serif text-[2rem] leading-[1.14] tracking-[-0.015em] text-paper sm:text-4xl lg:text-[2.8rem]">
            Fifteen years building under pressure. Ten years sitting with people through it.
          </h2>

          <p className="mt-6 max-w-[38rem] text-pretty text-[17px] leading-[1.75] text-paper/70 sm:mt-7 sm:text-lg">
            I am Olajide Igbalaye. I have spent fifteen years building and fixing technology
            products, which taught me how to think clearly about problems under pressure and
            find what actually needs attention. Over ten years as a pastor, counsellor and
            life coach, I learned how to sit with people through difficult seasons without
            rushing them toward easy answers.
          </p>

          <p className="mt-5 font-serif text-xl italic text-paper sm:text-2xl">
            Outlast brings both together.
          </p>

          <div className="mt-8">
            <a
              href="/enquire?service=checkup_call"
              className="inline-flex items-center gap-2 text-sm font-medium text-moss-light underline decoration-moss-light/40 underline-offset-[5px] transition-colors hover:text-paper hover:decoration-paper/40"
              data-track="checkup-cta-about"
            >
              Enquire about a Checkup Call
              <ArrowRight className="size-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-paper/10 sm:aspect-[16/10]">
            <Image
              src="/headshot.png"
              alt="Headshot portrait of Olajide Igbalaye."
              fill
              sizes="(min-width: 1024px) 440px, (min-width: 640px) 512px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
