export interface LegalDetail {
  label: string
  value: string
  href?: string
}

export type LegalBlock =
  | { paragraph: string }
  | { list: string[] }
  | { details: LegalDetail[] }
  | { link: { label: string; href: string } }
  | { pageLink: { label: string; page: 'legal' | 'privacy' } }
  | { appLink: { label: string } }

export interface LegalDocument {
  title: string
  description: string
  sections: { title: string; blocks: LegalBlock[] }[]
}

export interface LegalDictionary {
  updated: string
  legal: LegalDocument
  privacy: LegalDocument
}
