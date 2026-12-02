export const en = {
  meta: {
    siteName: 'PACFLOW',
    homeTitle: 'PACFLOW — Customers, projects and field visits',
    homeDescription:
      'PACFLOW brings together CRM, inbound requests, scheduling and technical visits for HVAC professionals.',
    pricingTitle: 'PACFLOW pricing — Essential, Pro, Enterprise',
    pricingDescription:
      'Compare Pacflow Essential, Pro and Enterprise plans. Excl. VAT pricing, SMS volumes and options.',
  },
  nav: {
    home: 'Overview',
    pricing: 'Pricing',
    login: 'Sign in',
    cta: 'Get started',
    lang: 'Language',
  },
  hero: {
    brand: 'PACFLOW',
    headline: 'Workflow built for comfort engineering teams',
    support:
      'From inbound request to on-site visit: one platform for customers, projects and crews.',
    ctaPrimary: 'Open the app',
    ctaSecondary: 'See pricing',
  },
  pillars: {
    title: 'What PACFLOW orchestrates',
    items: [
      {
        title: 'Inbound & CRM',
        text: 'Webhooks, mailbox intake and customer records in one place so no lead is lost.',
      },
      {
        title: 'Projects & visits',
        text: 'Track active projects and schedule field interventions without friction.',
      },
      {
        title: 'Teams & SMS',
        text: 'Team planning, reminders and SMS packs tailored to your plan.',
      },
    ],
  },
  value: {
    title: 'Built for multi-site organisations',
    text: 'Switch the active establishment, manage subscriptions and keep clear visibility on user, mailbox and SMS quotas.',
  },
  pricing: {
    title: 'Pricing',
    subtitle: 'Prices excl. VAT. Monthly or yearly billing (2 months free on yearly).',
    monthly: 'Monthly',
    yearly: 'Yearly',
    perMonth: 'excl. VAT / month',
    perYear: 'excl. VAT / year',
    recommended: 'Recommended',
    twoMonthsFree: '2 months free',
    unlimited: 'Unlimited',
    cta: 'Choose this plan',
    compareTitle: 'Plan comparison',
    compareSubtitle: 'Excl. VAT pricing and billing options by plan.',
    feature: 'Feature',
    monthlyHt: 'Monthly price excl. VAT',
    yearlyHt: 'Yearly price excl. VAT',
    yearlySavings: 'Yearly savings',
    extraUser: 'Extra user',
    extraUserPrice: '{price} excl. VAT/month',
    yes: 'Yes',
    no: 'No',
    smsPacksTitle: 'SMS top-ups',
    smsPacksIntro:
      'Available with Pro and Enterprise. Purchased top-up credits carry over month to month. Monthly included plan SMS are generally not carryable.',
    smsCredits: '{count} SMS',
    smsRestricted: 'Pro & Enterprise',
    note: 'Prices are excl. VAT. Subscription is completed inside the application. Included plan SMS are generally not carryable, unlike purchased top-ups.',
  },
  plans: {
    ESSENTIAL: {
      name: 'Pacflow Essential',
      description: 'CRM, projects, visits and individual planning for small teams.',
    },
    PROFESSIONAL: {
      name: 'Pacflow Pro',
      description:
        'Everything in Essential, plus teams, team planning, 50 SMS / month (not carryable), email reminders and advanced stats.',
    },
    ENTERPRISE: {
      name: 'Pacflow Enterprise',
      description:
        'Everything in Pro, with 200 SMS / month (not carryable), full API, branding and priority support.',
    },
  },
  features: {
    INCLUDES_ESSENTIAL: 'Everything in Pacflow Essential',
    INCLUDES_PROFESSIONAL: 'Everything in Pacflow Pro',
    WEBHOOK_RECEIVE: 'Webhook intake',
    MAILBOX_CONNECTION: 'Mailbox connection',
    MAIL_AUTO_IMPORT: 'Automatic mail import',
    CRM: 'Customer CRM',
    TECHNICAL_VISITS: 'Technical visits',
    INDIVIDUAL_PLANNING: 'Individual planning',
    TEAM_PLANNING: 'Team planning',
    TEAM_MANAGEMENT: 'Team management',
    EMAIL_REMINDERS: 'Email reminders',
    SMS_REMINDERS: 'SMS management',
    AI: 'AI assistants',
    EMAIL_TEMPLATES: 'Email templates',
    BASIC_STATISTICS: 'Basic statistics',
    ADVANCED_STATISTICS: 'Advanced statistics',
    CSV_EXPORT: 'CSV export',
    EXCEL_EXPORT: 'Excel export',
    API_READ: 'API read',
    API_WRITE: 'API write',
    CUSTOM_BRANDING: 'Custom branding',
    AUDIT_LOG: 'Audit log',
  },
  limits: {
    monthlyHt: 'Monthly price excl. VAT',
    yearlyHt: 'Yearly price excl. VAT',
    max_users: 'Users',
    max_active_projects: 'Active projects',
    max_mailboxes: 'Mailboxes',
    max_sms_per_month: 'Included SMS / month (not carryable)',
    extra_user: 'Extra user',
    smsPacks: 'SMS top-up purchase',
  },
  footer: {
    rights: '© {year} PACFLOW. All rights reserved.',
    app: 'Application space',
  },
} as const
