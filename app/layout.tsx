import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Instrument_Sans, Newsreader } from 'next/font/google'
import { TrackEvents } from '@/components/track-events'
import './globals.css'

const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  variable: '--font-instrument-sans',
  display: 'swap',
})

const newsreader = Newsreader({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-newsreader',
  display: 'swap',
})

const SITE_URL = 'https://outlastu.vercel.app'

const title = 'Outlast · Clear thinking through loud, empty, and heavy seasons'
const description =
  'Outlast is a calm, practical four-step coaching framework by Olajide Igbalaye for founders, leaders, and private clients navigating loud, empty, and heavy seasons: Anchor, Threat Check, Quiet the Room, Next Move.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  keywords: [
    'Outlast',
    'Olajide Igbalaye',
    'leadership coaching',
    'founder coaching',
    'life coaching',
    'four-step framework',
    '90-minute checkup call',
    '6-week sprint',
  ],
  authors: [{ name: 'Olajide Igbalaye', url: 'https://jdev-live.vercel.app' }],
  creator: 'Olajide Igbalaye',
  openGraph: {
    title,
    description,
    siteName: 'Outlast',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#faf8f5',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${instrumentSans.variable} ${newsreader.variable} bg-paper`}>
      <body className="antialiased">
        <TrackEvents />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
