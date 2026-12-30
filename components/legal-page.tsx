import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'

export type LegalSection = {
  heading: string
  body: string[]
}

export function LegalPage({
  title,
  updated,
  intro,
  sections,
}: {
  title: string
  updated: string
  intro: string
  sections: LegalSection[]
}) {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <SiteHeader />

      <main id="main">
        <section className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
          <p className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-moss sm:text-xs">
            <span className="h-px w-6 bg-moss/60" aria-hidden="true" />
            Outlast
          </p>

          <h1 className="mt-6 font-serif text-[2.2rem] leading-[1.1] tracking-[-0.015em] text-ink sm:text-[2.8rem]">
            {title}
          </h1>

          <p className="mt-4 text-sm text-ink-soft">Last updated {updated}</p>

          <p className="mt-8 text-[17px] leading-[1.75] text-ink-soft">{intro}</p>

          {sections.map((section) => (
            <div key={section.heading} className="mt-10 sm:mt-12">
              <h2 className="font-serif text-[1.45rem] leading-snug text-ink sm:text-[1.6rem]">
                {section.heading}
              </h2>
              {section.body.map((paragraph) => (
                <p key={paragraph} className="mt-4 text-base leading-[1.7] text-ink-soft">
                  {paragraph}
                </p>
              ))}
            </div>
          ))}
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
