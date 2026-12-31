import { localizedPath, useTranslations, type Locale } from '../i18n/ui'
import { PLANS } from './plans'
import { ORGANIZATION_LOGO, SOCIAL_IMAGE } from './site'

const BILLING_INTERVALS = [
  { key: 'monthly', priceKey: 'monthlyPrice', unitCode: 'MON' },
  { key: 'yearly', priceKey: 'yearlyPrice', unitCode: 'ANN' },
] as const

export function getStructuredData(site: URL | undefined, locale: Locale) {
  const t = useTranslations(locale)
  const absolute = (path: string) => new URL(path, site).toString()
  const organizationId = absolute('/#organization')

  const offers = [...PLANS]
    .sort((a, b) => a.displayOrder - b.displayOrder)
    .flatMap((plan) =>
      BILLING_INTERVALS.map((interval) => {
        const price = (plan[interval.priceKey] / 100).toFixed(2)
        return {
          '@type': 'Offer',
          name: `${t(`plans.${plan.code}.name`)} — ${t(`pricing.${interval.key}`)}`,
          description: t(`plans.${plan.code}.description`),
          url: absolute(localizedPath(locale, 'pricing')),
          price,
          priceCurrency: 'EUR',
          seller: { '@id': organizationId },
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price,
            priceCurrency: 'EUR',
            valueAddedTaxIncluded: false,
            referenceQuantity: {
              '@type': 'QuantitativeValue',
              value: 1,
              unitCode: interval.unitCode,
            },
          },
        }
      }),
    )

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': organizationId,
        name: t('meta.siteName'),
        url: absolute('/fr'),
        logo: absolute(ORGANIZATION_LOGO),
      },
      {
        '@type': 'SoftwareApplication',
        '@id': absolute('/#software'),
        name: t('meta.siteName'),
        description: t('meta.homeDescription'),
        url: absolute(localizedPath(locale, '')),
        image: absolute(SOCIAL_IMAGE.path),
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        inLanguage: locale,
        publisher: { '@id': organizationId },
        offers,
      },
    ],
  }
}

// Empêche la fermeture prématurée de la balise script.
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}
