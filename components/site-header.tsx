'use client'

import { useEffect, useState } from 'react'
import { Menu, MessageCircle, X } from 'lucide-react'
import { WHATSAPP_CHECKUP } from '@/lib/links'

const navLinks = [
  { label: 'The 4 Steps', href: '/#steps' },
  { label: 'Services', href: '/#services' },
  { label: 'About', href: '/#about' },
  { label: 'Enquire', href: '/enquire' },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    const desktop = window.matchMedia('(min-width: 1024px)')
    const onBreakpoint = () => {
      if (desktop.matches) setOpen(false)
    }

    window.addEventListener('keydown', onKeyDown)
    desktop.addEventListener('change', onBreakpoint)

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      desktop.removeEventListener('change', onBreakpoint)
    }
  }, [open])

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5 sm:h-[72px] sm:gap-6 sm:px-8">
        <a
          href="/"
          className="flex min-w-0 flex-col gap-1 sm:flex-row sm:items-center sm:gap-4"
          aria-label="Outlast, by Olajide Igbalaye. Back to the homepage."
          onClick={() => setOpen(false)}
        >
          <span className="font-serif text-[1.3rem] font-medium uppercase leading-none tracking-[0.2em] text-ink sm:text-[1.35rem]">
            Outlast
          </span>
          <span className="hidden h-5 w-px bg-line sm:block" aria-hidden="true" />
          <span className="text-xs leading-none text-ink-soft">by Olajide Igbalaye</span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-ink-soft transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={WHATSAPP_CHECKUP}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center justify-center rounded-full bg-ink px-3.5 text-[13px] font-medium text-paper transition-colors hover:bg-moss focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-moss focus-visible:ring-offset-2 focus-visible:ring-offset-paper sm:h-10 sm:px-5 sm:text-sm"
          >
            <span className="sm:hidden">Ask about a call</span>
            <span className="hidden sm:inline">Ask about a Checkup Call</span>
          </a>

          <button
            type="button"
            className="inline-flex size-9 items-center justify-center rounded-full border border-line text-ink transition-colors hover:bg-paper-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-moss focus-visible:ring-offset-2 focus-visible:ring-offset-paper sm:size-10 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full border-b border-line bg-paper px-5 pb-6 pt-1 shadow-menu sm:px-8 lg:hidden"
        >
          <nav className="flex flex-col" aria-label="Mobile">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b border-line/80 py-4 font-serif text-xl text-ink transition-colors hover:text-moss"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href={WHATSAPP_CHECKUP}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="mt-5 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-ink px-5 py-3.5 text-sm font-medium text-paper transition-colors hover:bg-moss"
          >
            <MessageCircle className="size-[18px]" aria-hidden="true" />
            Ask about a Checkup Call
          </a>
        </div>
      )}
    </header>
  )
}
