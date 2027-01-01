'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

/**
 * Lightweight event tracker using data-track attributes.
 * Records clicks on any element with data-track="<event-name>".
 * Fires a page_view on every route change.
 * Uses window.gtag when available (add GA4 script to fire in production).
 * Falls back to console.debug in development.
 */
export function TrackEvents() {
  const pathname = usePathname()

  // Page view on route change
  useEffect(() => {
    track('page_view', { path: pathname })
  }, [pathname])

  // CTA click delegation
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      const el = (e.target as HTMLElement).closest('[data-track]') as HTMLElement | null
      if (!el) return
      const name = el.dataset.track
      if (!name) return
      track(name, { path: pathname })
    }

    document.addEventListener('click', handleClick)
    return () => document.removeEventListener('click', handleClick)
  }, [pathname])

  return null
}

function track(event: string, props?: Record<string, string>) {
  if (typeof window === 'undefined') return

  // Google Analytics 4
  if (typeof (window as any).gtag === 'function') {
    ;(window as any).gtag('event', event, props)
    return
  }

  // Development fallback
  if (process.env.NODE_ENV !== 'production') {
    console.debug('[track]', event, props)
  }
}
