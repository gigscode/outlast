import Image from 'next/image'

export function AboutSection() {
  return (
    <section id="about" className="bg-ink text-paper">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-12 lg:gap-14 lg:py-28">
        <div className="lg:col-span-7">
          <p className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-moss-light sm:text-xs">
            <span className="h-px w-6 bg-moss-light/60 sm:w-8" aria-hidden="true" />
            About Oladunjoye / Olajide Igbalaye
          </p>

          <h2 className="mt-6 max-w-2xl text-balance font-serif text-[2rem] leading-[1.14] tracking-[-0.015em] text-paper sm:text-4xl lg:text-[2.8rem]">
            Built from 15 years of <em className="italic">fixing broken systems</em> and{' '}
            <span className="whitespace-nowrap">10+ years</span> of{' '}
            <em className="italic">walking with people</em>.
          </h2>

          <p className="mt-6 max-w-[38rem] text-pretty text-[17px] leading-[1.75] text-paper/70 sm:mt-7 sm:text-lg">
            I am Olajide Igbalaye. Over 15 years of building more than 100 tech products taught me
            how to spot what is broken under pressure and fix it step by step. Over ten years as a
            pastor, counselor, and life coach taught me how to sit with people through shame,
            stress, bad habits, and heavy seasons without rushing them.
          </p>

          <p className="mt-5 font-serif text-xl italic text-paper sm:text-2xl">
            Outlast brings both worlds together.
          </p>
        </div>

        <div className="lg:col-span-5">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-paper/10 sm:aspect-[16/10] lg:aspect-[4/5]">
            <Image
              src="/images/quiet-room.webp"
              alt="A quiet room corner with a wooden chair beside a sunlit window, a folded cream blanket on the seat, and a ceramic cup on the sill."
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
