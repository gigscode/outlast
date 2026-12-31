import { AboutSection } from '@/components/about-section'
import { EngagementSection } from '@/components/engagement-section'
import { HeartSection } from '@/components/heart-section'
import { Hero } from '@/components/hero'
import { OutcomesSection } from '@/components/outcomes-section'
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
      jobTitle: 'Coach, counselor, and product builder',
      url: PORTFOLIO_URL,
      sameAs: [LINKEDIN_URL, PORTFOLIO_URL],
    },
    {
      '@type': 'Service',
      '@id': `${PORTFOLIO_URL}/#outlast`,
      name: 'Outlast',
      serviceType: 'Personal and leadership coaching',
      description:
        'A calm, practical four-step coaching framework for founders, leaders, and private clients navigating heavy seasons.',
      provider: { '@id': `${PORTFOLIO_URL}/#person` },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Ways to work together',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: '90-Minute Checkup Call',
              description:
                'One focused private session to separate facts from panic and map out the immediate next move.',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: '6-Week 1-on-1 Outlast Sprint',
              description:
                'Weekly private calls and reasonable daytime check-ins to build an Anchor statement, a 30-day threat plan, and a 90-day habit rhythm.',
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
        <HeartSection />
        <StepsSection />
        <OutcomesSection />
        <ServicesSection />
        <EngagementSection />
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
