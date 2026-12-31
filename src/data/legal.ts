export const PUBLISHER = {
  name: 'SAUVTEK',
  director: 'Emmanuel SAUVAGE',
  capital: '1 000 €',
  siren: '133 473 710',
  siret: '133 473 710 00019',
  vat: 'FR01133473710',
  address: 'Erquinghem-Lys (59193), France',
  email: 'contact@sauvtek.com',
  phone: '06 09 92 49 45',
  phoneHref: 'tel:+33609924945',
} as const

export const HOST = {
  name: 'o2switch SAS',
  address: 'Chemin des Pardiaux, 63000 Clermont-Ferrand, France',
  phone: '04 44 44 60 40',
  phoneHref: 'tel:+33444446040',
  website: 'https://www.o2switch.fr',
} as const

export const RETENTION = {
  fr: {
    serverLogs: '12 mois à compter de leur collecte',
    emails: '3 ans à compter du dernier échange',
    appRetention:
      'Pendant toute la durée de l’abonnement, puis suppression dans les 3 mois suivant la fin du contrat (sauf obligation légale contraire). Les factures et pièces comptables sont conservées 10 ans.',
  },
  en: {
    serverLogs: '12 months from collection',
    emails: '3 years from the last exchange',
    appRetention:
      'For the whole subscription period, then deleted within 3 months after the contract ends (unless the law requires otherwise). Invoices and accounting records are kept for 10 years.',
  },
} as const

export const LEGAL_PENDING = {
  appProviders: '[À COMPLÉTER : prestataires de l’application et éventuels transferts hors UE]',
} as const
