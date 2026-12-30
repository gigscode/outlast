import type { Metadata } from 'next'
import { LegalPage } from '@/components/legal-page'

export const metadata: Metadata = {
  title: 'Terms of Service · Outlast',
  description:
    'The plain-language terms that apply to the Outlast coaching site and to the 90-Minute Checkup Call and 6-Week Outlast Sprint.',
}

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      updated="30 December 2026"
      intro="These terms describe what Outlast is, what it deliberately is not, and how we work together if you choose to. They are written plainly, because the people this work serves are often already carrying enough fine print."
      sections={[
        {
          heading: 'What Outlast is',
          body: [
            'Outlast is a practical coaching practice run by Olajide Igbalaye. It offers two ways to work together: a 90-Minute Checkup Call, which is one focused private session, and a 6-Week 1-on-1 Outlast Sprint, which pairs weekly private calls with daytime message check-ins. Using this site to read, learn, and reach out is free and carries no obligation.',
          ],
        },
        {
          heading: 'What Outlast is not',
          body: [
            'Outlast is coaching and practical guidance. It is not medical care, mental health care, therapy, legal advice, or financial advice, and nothing on this site should be read as any of those.',
            'If you are ever facing a medical, safety, or legal emergency, please contact your local emergency services or the right licensed professional first. If something like that surfaces during our work together, I will always point you toward the right help rather than past it.',
          ],
        },
        {
          heading: 'Scheduling, fees, and changes',
          body: [
            'Any fees, payment schedule, rescheduling arrangements, and refund expectations are discussed and agreed with you plainly, before any paid work begins. Nothing on this site is a quote or a commitment, and you never owe payment for conversations that happen before those details are settled together.',
            'If a session needs to move, it can be moved. Life during a heavy season does not always keep appointments, and rescheduling is handled conversationally, without penalty games.',
          ],
        },
        {
          heading: 'Confidentiality and its limits',
          body: [
            'What you share inside coaching stays inside the coaching relationship, subject only to the limits described in the Privacy Policy: serious risk of harm to you or someone else, or a legal requirement to disclose. Wherever it is safely possible, any disclosure happens with you, not around you.',
          ],
        },
        {
          heading: 'Your part of the work',
          body: [
            'Coaching works best when it is honest, and you get to decide what honesty looks like at your own pace. You remain fully responsible for your own decisions throughout. Outlast offers clarity, structure, and company; the choices, and the credit for them, stay yours.',
            'No specific outcome, result, or turnaround time is promised or guaranteed. What is promised is careful, steady attention and a framework you can actually use.',
          ],
        },
        {
          heading: 'Content on this site',
          body: [
            'The words and design of this site belong to Olajide Igbalaye. You are welcome to read it, share it, and quote short passages with attribution. Please do not reuse the content commercially or present it as your own without written permission.',
          ],
        },
        {
          heading: 'Liability',
          body: [
            'The site is provided as it is, with its content offered in good faith. To the fullest extent the law allows, liability arising from the site or from coaching together is limited to the fees actually paid for the session in question.',
          ],
        },
        {
          heading: 'Governing law',
          body: [
            'These terms are governed by the laws of the Federal Republic of Nigeria. Where a rule of your local law protects you more strongly, that protection still stands.',
          ],
        },
        {
          heading: 'Changes to these terms',
          body: [
            'If these terms ever change, the updated date at the top of this page will move with it, and the current version on this page is the one that applies to our work together.',
          ],
        },
      ]}
    />
  )
}
