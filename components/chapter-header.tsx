type ChapterHeaderProps = {
  index: string
  label: string
  variant?: 'display' | 'eyebrow'
}

export function ChapterHeader({ index, label, variant = 'display' }: ChapterHeaderProps) {
  return (
    <header>
      <div className="flex items-center gap-4 sm:gap-5">
        <span className="text-[11px] font-medium uppercase tabular-nums tracking-[0.2em] text-moss">
          {index} / 04
        </span>
        <span className="h-px flex-1 bg-line" aria-hidden="true" />
      </div>

      {variant === 'display' ? (
        <h2 className="mt-5 max-w-3xl text-balance font-serif text-[2rem] leading-[1.12] tracking-[-0.015em] text-ink sm:mt-6 sm:text-[2.6rem]">
          {label}
        </h2>
      ) : (
        <p className="mt-5 text-[11px] font-medium uppercase tracking-[0.2em] text-ink-soft sm:mt-6 sm:text-xs">
          {label}
        </p>
      )}
    </header>
  )
}
