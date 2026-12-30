import type { Metadata } from 'next'
import { LegalPage } from '@/components/legal-page'

export const metadata: Metadata = {
  title: 'Privacy Policy · Outlast',
  description:
    'How Outlast, the coaching practice of Olajide Igbalaye, handles the small amount of information this site and our conversations touch.',
}

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="30 December 2026"
      intro="This page explains, in plain language, what information the Outlast site collects, what you share when you reach out, what stays private inside coaching, and the choices you have. It is written to be read, not skimmed past."
      sections={[
        {
          heading: 'Who this policy covers',
          body: [
            'Outlast is an independent coaching practice run by Olajide Igbalaye. This policy covers the Outlast website, the WhatsApp conversations that begin here, and any coaching work that follows, including the 90-Minute Checkup Call and the 6-Week 1-on-1 Outlast Sprint.',
          ],
        },
        {
          heading: 'What the site itself collects',
          body: [
            'The site uses Vercel Analytics, a privacy-respecting, cookie-free measurement tool. It records aggregated page views along with your approximate country and the general type of device and browser you use. It does not identify you, it does not follow you to other sites, and it does not support advertising or cross-site tracking.',
            'The site has no accounts, no login, no comment forms, and no newsletter signup, so there are no passwords or profiles to protect. Nothing you read here is tied to your name.',
          ],
        },
        {
          heading: 'What you share when you reach out',
          body: [
            'When you send a message through one of the WhatsApp links on this site, you share your name, your phone number, and whatever you choose to write. WhatsApp carries that message, so it is also handled under the WhatsApp and Meta privacy policies for their part of the journey. On my side, inquiry messages are kept only as long as needed to answer you well.',
          ],
        },
        {
          heading: 'What stays private inside coaching',
          body: [
            'What you share inside sessions belongs to the coaching relationship and is treated as confidential. I keep only the notes I genuinely need to support you, and we can talk openly about what those notes contain.',
            'Confidentiality has a small number of firm limits, and you deserve to know them up front. If there is a serious risk of harm to you or someone else, or if the law requires disclosure, the right professionals may need to be brought in. Wherever it is safely possible, that happens with you, not around you.',
          ],
        },
        {
          heading: 'How information is used',
          body: [
            'The little information that exists is used for three quiet purposes: answering your questions, delivering the coaching you asked for, and keeping this site genuinely useful. It is not used to profile you, and it is not used to sell you anything you did not ask about.',
          ],
        },
        {
          heading: 'What is never done with it',
          body: [
            'Your personal information is not sold, rented, or traded. It is not added to marketing lists without your consent, and it is not shared with partners or advertisers. The only services that touch a piece of your experience are the ones already named on this page: the hosting and analytics that keep the site working, and WhatsApp for the conversations that begin here.',
          ],
        },
        {
          heading: 'How long information is kept',
          body: [
            'Inquiry messages are kept until the conversation is resolved, and then let go. Coaching notes are kept only as long as they serve you, and you can ask for them to be deleted at any point after our work together ends.',
          ],
        },
        {
          heading: 'Your choices',
          body: [
            'You can ask at any time what information is held about you, ask for it to be corrected, or ask for it to be deleted. Reach out through the WhatsApp links on this site and your request will be handled personally and without fuss. Because the site itself sets no cookies and builds no profile, there is nothing further to opt out of on your end.',
          ],
        },
        {
          heading: 'Where the law stands',
          body: [
            'Your information is handled in line with the applicable data protection laws where you live, including the Nigeria Data Protection Act 2023 and, where relevant to you, the GDPR. If you feel something here has gone wrong, you are welcome to raise it directly first, and you also keep every right your local law gives you.',
          ],
        },
        {
          heading: 'Changes to this policy',
          body: [
            'If this policy ever changes, the updated date at the top of this page will move with it, and meaningful changes will be described in plain language.',
          ],
        },
      ]}
    />
  )
}
