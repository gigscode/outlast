import { AboutSection } from '@/components/about-section'
import { Hero } from '@/components/hero'
import { RecognitionSection } from '@/components/recognition-section'
import { ServicesSection } from '@/components/services-section'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { StepsSection } from '@/components/steps-section'
import { LINKEDIN_URL, PORTFOLIO_URL } from '@/lib/links'

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${PORTFOLIO_URL}/#person`,
      name: 'Olajide Igbalaye',
      jobTitle: 'Private coach and counsellor',
      url: PORTFOLIO_URL,
      sameAs: [LINKEDIN_URL, PORTFOLIO_URL],
    },
    {
      '@type': 'Service',
      '@id': `${PORTFOLIO_URL}/#outlast`,
      name: 'Outlast',
      serviceType: 'Private coaching',
      description:
        'Structured private coaching for people carrying difficult responsibilities, facing uncertainty and trying to work out their next move.',
      provider: { '@id': `${PORTFOLIO_URL}/#person` },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Ways to work together',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Outlast Checkup Call',
              description:
                'One private 90-minute session to understand what is happening, separate facts from fear and leave with a considered next step.',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Six-Week Outlast Private Sprint',
              description:
                'Six weeks of private 1-on-1 coaching working through all four Outlast stages with weekly sessions, check-ins and written summaries.',
            },
          },
        ],
      },
    },
  ],
}

export default function Page() {
  return (
    <div id="top" className="min-h-screen bg-paper text-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-paper"
      >
        Skip to content
      </a>

      <SiteHeader />

      <main id="main">
        <Hero />
        <RecognitionSection />
        <StepsSection />
        <ServicesSection />
        <AboutSection />
      </main>

      <SiteFooter />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </div>
  )
}
