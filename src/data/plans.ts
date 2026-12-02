/**
 * Offres alignées sur SeedSubscriptionPlansCommand (App/backend)
 * et PlanComparisonTable du frontend.
 * Montants en centimes HT.
 */
import smsRechargePacks from '../../../shared/pricing/sms-recharge-packs.json'

export type PlanCode = 'ESSENTIAL' | 'PROFESSIONAL' | 'ENTERPRISE'

export interface PlanLimits {
  maxUsers: number | null
  maxActiveProjects: number | null
  maxMailboxes: number
  maxSmsPerMonth: number
  extraUserMonthlyPrice: number
}

export interface PlanDefinition {
  code: PlanCode
  monthlyPrice: number
  yearlyPrice: number
  isRecommended: boolean
  displayOrder: number
  limits: PlanLimits
  /** Points marketing affichés sur la carte */
  highlightKeys: string[]
  /** Features techniques pour le comparatif (comme l’API) */
  features: string[]
}

export const SMS_PACKS = smsRechargePacks as ReadonlyArray<{
  credits: number
  priceHtCents: number
}>

const ESSENTIAL_FEATURES = [
  'WEBHOOK_RECEIVE',
  'MAILBOX_CONNECTION',
  'MAIL_AUTO_IMPORT',
  'CRM',
  'TECHNICAL_VISITS',
  'INDIVIDUAL_PLANNING',
  'EMAIL_TEMPLATES',
  'BASIC_STATISTICS',
]

const PROFESSIONAL_FEATURES = [
  ...ESSENTIAL_FEATURES,
  'TEAM_MANAGEMENT',
  'TEAM_PLANNING',
  'EMAIL_REMINDERS',
  'ADVANCED_STATISTICS',
  'SMS_REMINDERS',
  'AI',
]

const ENTERPRISE_FEATURES = [
  ...PROFESSIONAL_FEATURES,
  'CSV_EXPORT',
  'EXCEL_EXPORT',
  'API_READ',
  'API_WRITE',
  'CUSTOM_BRANDING',
  'AUDIT_LOG',
]

/** Même ordre que PlanComparisonTable (frontend). */
export const COMPARISON_LIMIT_KEYS = [
  'max_users',
  'max_active_projects',
  'max_mailboxes',
  'max_sms_per_month',
] as const

export const COMPARISON_FEATURES = [
  'WEBHOOK_RECEIVE',
  'MAILBOX_CONNECTION',
  'MAIL_AUTO_IMPORT',
  'CRM',
  'TECHNICAL_VISITS',
  'INDIVIDUAL_PLANNING',
  'EMAIL_TEMPLATES',
  'BASIC_STATISTICS',
  'TEAM_MANAGEMENT',
  'TEAM_PLANNING',
  'EMAIL_REMINDERS',
  'ADVANCED_STATISTICS',
  'SMS_REMINDERS',
  'AI',
  'CSV_EXPORT',
  'EXCEL_EXPORT',
  'API_READ',
  'API_WRITE',
  'CUSTOM_BRANDING',
  'AUDIT_LOG',
] as const

export const PLANS: PlanDefinition[] = [
  {
    code: 'ESSENTIAL',
    monthlyPrice: 8900,
    yearlyPrice: 89000,
    isRecommended: false,
    displayOrder: 1,
    limits: {
      maxUsers: 3,
      maxActiveProjects: 100,
      maxMailboxes: 1,
      maxSmsPerMonth: 0,
      extraUserMonthlyPrice: 900,
    },
    highlightKeys: ESSENTIAL_FEATURES,
    features: ESSENTIAL_FEATURES,
  },
  {
    code: 'PROFESSIONAL',
    monthlyPrice: 13900,
    yearlyPrice: 139000,
    isRecommended: true,
    displayOrder: 2,
    limits: {
      maxUsers: 5,
      maxActiveProjects: null,
      maxMailboxes: 3,
      maxSmsPerMonth: 50,
      extraUserMonthlyPrice: 700,
    },
    highlightKeys: [
      'INCLUDES_ESSENTIAL',
      'TEAM_MANAGEMENT',
      'TEAM_PLANNING',
      'EMAIL_REMINDERS',
      'ADVANCED_STATISTICS',
      'SMS_REMINDERS',
    ],
    features: PROFESSIONAL_FEATURES,
  },
  {
    code: 'ENTERPRISE',
    monthlyPrice: 19900,
    yearlyPrice: 199000,
    isRecommended: false,
    displayOrder: 3,
    limits: {
      maxUsers: 10,
      maxActiveProjects: null,
      maxMailboxes: 10,
      maxSmsPerMonth: 200,
      extraUserMonthlyPrice: 500,
    },
    highlightKeys: [
      'INCLUDES_PROFESSIONAL',
      'SMS_REMINDERS',
      'API_READ',
      'API_WRITE',
      'CUSTOM_BRANDING',
      'AUDIT_LOG',
      'CSV_EXPORT',
      'EXCEL_EXPORT',
    ],
    features: ENTERPRISE_FEATURES,
  },
]

export function formatPriceFromCents(cents: number, locale: string): string {
  return new Intl.NumberFormat(locale === 'en' ? 'en-GB' : 'fr-FR', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: cents % 100 === 0 ? 0 : 2,
  }).format(cents / 100)
}

export function getLimitValue(
  plan: PlanDefinition,
  key: (typeof COMPARISON_LIMIT_KEYS)[number],
): number | null {
  switch (key) {
    case 'max_users':
      return plan.limits.maxUsers
    case 'max_active_projects':
      return plan.limits.maxActiveProjects
    case 'max_mailboxes':
      return plan.limits.maxMailboxes
    case 'max_sms_per_month':
      return plan.limits.maxSmsPerMonth
  }
}

export function planHasFeature(plan: PlanDefinition, featureKey: string): boolean {
  return plan.features.includes(featureKey)
}

export function canPurchaseSmsPacks(plan: PlanDefinition): boolean {
  return plan.code === 'PROFESSIONAL' || plan.code === 'ENTERPRISE'
}
