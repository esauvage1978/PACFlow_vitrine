import { HOST, LEGAL_PENDING, PUBLISHER } from '../data/legal'
import type { LegalDictionary } from './legal-types'

export const legalEn: LegalDictionary = {
  updated: 'Last updated: 31 December 2026',
  legal: {
    title: 'Legal notice',
    description: 'Legal notice for the PACFLOW website: publisher, publication director, hosting and intellectual property.',
    sections: [
      {
        title: 'Website publisher',
        blocks: [
          { paragraph: 'The pacflow.fr website, which presents PACFLOW, is published by:' },
          {
            details: [
              { label: 'Company name', value: `${PUBLISHER.name}` },
              { label: 'Legal form', value: 'French limited liability company (SARL)' },
              { label: 'Share capital', value: '€1,000' },
              { label: 'Address', value: `${PUBLISHER.address}` },
              { label: 'SIREN', value: `${PUBLISHER.siren}` },
              { label: 'SIRET', value: `${PUBLISHER.siret}` },
              { label: 'EU VAT number', value: `${PUBLISHER.vat}` },
              { label: 'Email', value: `${PUBLISHER.email}`, href: `mailto:${PUBLISHER.email}` },
              { label: 'Phone', value: `${PUBLISHER.phone}`, href: `${PUBLISHER.phoneHref}` },
            ],
          },
        ],
      },
      {
        title: 'Publication director',
        blocks: [
          { paragraph: `${PUBLISHER.director}, managing director of ${PUBLISHER.name}.` },
        ],
      },
      {
        title: 'Hosting',
        blocks: [
          { paragraph: 'The PACFLOW website and application are hosted by:' },
          {
            details: [
              { label: 'Host', value: `${HOST.name}` },
              { label: 'Address', value: `${HOST.address}` },
              { label: 'Phone', value: `${HOST.phone}`, href: `${HOST.phoneHref}` },
              { label: 'Website', value: 'www.o2switch.fr', href: `${HOST.website}` },
            ],
          },
        ],
      },
      {
        title: 'Intellectual property',
        blocks: [
          {
            paragraph: 'Unless otherwise stated, the content of this website (text, graphics, logos and trademarks) belongs to the publisher or its respective owners. Any full or partial reproduction, representation or adaptation without prior written permission is prohibited, subject to the exceptions provided by law.',
          },
        ],
      },
      {
        title: 'Liability and external links',
        blocks: [
          {
            paragraph: 'The publisher strives to provide accurate and up-to-date information, but does not guarantee that the website is entirely free of errors or continuously available. Links to third-party websites are provided for information purposes; the publisher is not responsible for their content.',
          },
        ],
      },
      {
        title: 'Personal data',
        blocks: [
          {
            pageLink: { label: 'Read the privacy policy', page: 'privacy' },
          },
        ],
      },
      {
        title: 'Applicable law',
        blocks: [
          {
            paragraph: 'This website and this legal notice are governed by French law. If you encounter any difficulty, you can contact the publisher at the email address above to seek an amicable solution.',
          },
        ],
      },
    ],
  },
  privacy: {
    title: 'Privacy policy',
    description: 'PACFLOW privacy policy: personal data processed, purposes, retention periods, cookies and your rights under the GDPR.',
    sections: [
      {
        title: 'Data controller',
        blocks: [
          {
            paragraph: 'The controller of the personal data collected through pacflow.fr and, for its own purposes, through the PACFLOW application is:',
          },
          {
            details: [
              { label: 'Controller', value: `${PUBLISHER.name} SARL, represented by ${PUBLISHER.director}` },
              { label: 'Address', value: `${PUBLISHER.address}` },
              { label: 'Email', value: `${PUBLISHER.email}`, href: `mailto:${PUBLISHER.email}` },
            ],
          },
        ],
      },
      {
        title: 'Visiting the website',
        blocks: [
          {
            paragraph: 'This website contains no forms and uses no analytics tools or advertising trackers. Fonts are hosted on the website itself.',
          },
          {
            paragraph: 'When you visit the website, the hosting server processes technical connection data, such as your IP address, the date and time of the request, the requested page and information sent by your browser. This data may be recorded in the server’s technical logs. It is used to display the website, keep it running and ensure its security.',
          },
          {
            paragraph: 'This processing is based on the publisher’s legitimate interest in providing an available and secure website (Article 6(1)(f) GDPR) and, where applicable, on legal obligations (Article 6(1)(c) GDPR).',
          },
        ],
      },
      {
        title: 'Cookies and local storage',
        blocks: [
          {
            paragraph: 'This website does not set cookies and does not save data in your browser’s local storage. The language is determined by the page address (French or English).',
          },
          {
            paragraph: 'The PACFLOW application, available on a separate subdomain, uses your browser’s local storage to maintain your session, remember your language and remember your selected establishment. This information is necessary for the application to work.',
          },
          {
            paragraph: 'You can delete data stored by a website in your browser settings. Deleting the application’s data may sign you out.',
          },
        ],
      },
      {
        title: 'Contact by email',
        blocks: [
          {
            paragraph: `If you write to us at ${PUBLISHER.email}, we process your email address, the content of your message and any information you include, in order to reply and follow up on our exchanges. Depending on your request, this processing is based on our legitimate interest in answering messages, on pre-contractual steps or on the performance of a contract (Article 6(1)(f) and 6(1)(b) GDPR). Please do not send sensitive data by email.`,
          },
        ],
      },
      {
        title: 'PACFLOW application',
        blocks: [
          {
            paragraph: 'PACFLOW is a management application for heating and cooling professionals. Users sign in with their email address and a password, or with a sign-in link sent by email. Subscriptions are taken out within the application.',
          },
          {
            paragraph: 'Account and preference data (including email address, role, language and time zone) and subscription data are processed to provide access to the service, manage accounts and subscriptions, and ensure security. This processing is based on the performance of a contract, the publisher’s legitimate interest in securing the service and, for billing, its legal obligations.',
          },
          {
            paragraph: 'Depending on the subscription, customer establishments can store and process data in PACFLOW about their own customers, staff and jobs: customer records, projects, technical visits, schedules, documents, emails, text messages and content processed by artificial intelligence assistants. For data entered on behalf of an establishment, the publisher generally acts as a processor for that establishment.',
          },
          {
            appLink: { label: 'Open the application' },
          },
        ],
      },
      {
        title: 'Retention periods',
        blocks: [
          {
            details: [
              { label: 'Website technical logs', value: `${LEGAL_PENDING.serverLogs}` },
              { label: 'Contact emails', value: `${LEGAL_PENDING.emails}` },
              { label: 'Application data', value: `${LEGAL_PENDING.appRetention}` },
              {
                label: 'Application local storage',
                value: 'Until deleted by the application (including when signing out, for session data) or by the user in their browser.',
              },
            ],
          },
        ],
      },
      {
        title: 'Recipients',
        blocks: [
          {
            paragraph: `Your data is available to ${PUBLISHER.name} and to the technical service providers that assist it in carrying out their duties, including ${HOST.name}, which provides hosting, as well as email service providers. It may also be disclosed to authorities where required by law. The publisher does not sell your personal data.`,
          },
          {
            details: [
              { label: 'Other application service providers', value: `${LEGAL_PENDING.appProviders}` },
            ],
          },
        ],
      },
      {
        title: 'Your rights',
        blocks: [
          {
            paragraph: 'Under the GDPR and the French Data Protection Act, and subject to the conditions set out therein, you have the following rights:',
          },
          {
            list: [
              'the right to access your data;',
              'the right to rectify inaccurate or incomplete data;',
              'the right to erasure;',
              'the right to restrict processing;',
              'the right to object to processing based on legitimate interest;',
              'the right to data portability for data you have provided;',
              'the right to withdraw your consent at any time, where processing is based on consent;',
              'the right to give instructions concerning your data after your death.',
            ],
          },
          {
            paragraph: `To exercise these rights, write to ${PUBLISHER.email}. We respond within one month. This period may be extended by two months for complex or numerous requests, in accordance with the GDPR. If your data was recorded in the application by an establishment that is a PACFLOW customer, we may forward your request to that establishment.`,
          },
          {
            details: [
              { label: 'Email', value: `${PUBLISHER.email}`, href: `mailto:${PUBLISHER.email}` },
            ],
          },
          {
            paragraph: 'You also have the right to lodge a complaint with the French data protection authority, the Commission nationale de l’informatique et des libertés (CNIL).',
          },
          {
            link: { label: 'www.cnil.fr', href: 'https://www.cnil.fr' },
          },
        ],
      },
      {
        title: 'Changes to this policy',
        blocks: [
          {
            paragraph: 'This policy may be updated, particularly if the website or the application changes. The date of the latest update is shown at the top of this page.',
          },
        ],
      },
    ],
  },
}
