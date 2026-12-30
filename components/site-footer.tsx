import { ArrowUpRight } from 'lucide-react'
import { LINKEDIN_URL, PORTFOLIO_URL } from '@/lib/links'

export function SiteFooter() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto max-w-6xl px-5 pb-10 pt-8 sm:px-8 sm:pt-10">
        <div className="flex flex-col gap-6 border-t border-paper/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <a href="#top" className="flex items-baseline gap-3">
            <span className="font-serif text-lg font-medium uppercase leading-none tracking-[0.2em] text-paper">
              Outlast
            </span>
            <span className="text-xs text-paper/55">by Olajide Igbalaye</span>
          </a>

          <nav className="flex items-center gap-6" aria-label="Elsewhere">
            <a
              href="/privacy"
              className="text-sm text-paper/70 transition-colors hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-moss-light focus-visible:ring-offset-4 focus-visible:ring-offset-ink"
            >
              Privacy
            </a>
            <a
              href="/terms"
              className="text-sm text-paper/70 transition-colors hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-moss-light focus-visible:ring-offset-4 focus-visible:ring-offset-ink"
            >
              Terms
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-sm text-paper/70 transition-colors hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-moss-light focus-visible:ring-offset-4 focus-visible:ring-offset-ink"
            >
              LinkedIn
              <ArrowUpRight
                className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href={PORTFOLIO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-sm text-paper/70 transition-colors hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-moss-light focus-visible:ring-offset-4 focus-visible:ring-offset-ink"
            >
              Portfolio
              <ArrowUpRight
                className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </nav>
        </div>

        <p className="mt-8 text-xs text-paper/50">© 2026 Olajide Igbalaye. All rights reserved.</p>
      </div>
    </footer>
  )
}
