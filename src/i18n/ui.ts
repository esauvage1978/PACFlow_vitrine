import { en } from './en'
import { fr } from './fr'

export const locales = ['fr', 'en'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'fr'

export type Dict = typeof fr | typeof en

const dictionaries: Record<Locale, Dict> = { fr, en }

export function isLocale(value: string | undefined): value is Locale {
  return value === 'fr' || value === 'en'
}

export function getLangFromUrl(url: URL): Locale {
  const [, maybe] = url.pathname.split('/')
  return isLocale(maybe) ? maybe : defaultLocale
}

export function useTranslations(locale: Locale) {
  const dict = dictionaries[locale]

  return function t(key: string): string {
    const parts = key.split('.')
    let current: unknown = dict
    for (const part of parts) {
      if (current && typeof current === 'object' && part in current) {
        current = (current as Record<string, unknown>)[part]
      } else {
        return key
      }
    }
    return typeof current === 'string' ? current : key
  }
}

export function localizedPath(locale: Locale, path: '' | 'pricing'): string {
  if (path === 'pricing') {
    return locale === 'fr' ? '/fr/tarifs' : '/en/pricing'
  }
  return locale === 'fr' ? '/fr' : '/en'
}

export function switchLocalePath(currentLocale: Locale, targetLocale: Locale, pathname: string): string {
  const isPricing =
    pathname.includes('/tarifs') || pathname.includes('/pricing')
  return localizedPath(targetLocale, isPricing ? 'pricing' : '')
}

export function getAppUrl(): string {
  const raw = import.meta.env.PUBLIC_APP_URL as string | undefined
  return (raw && raw.trim() !== '' ? raw.trim() : 'http://localhost:5173').replace(/\/$/, '')
}
