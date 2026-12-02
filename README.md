# PACFLOW — Site vitrine

Site marketing Astro (statique) pour présenter Pacflow et ses tarifs.

## Fonctionnalités

- **i18n** FR / EN (`/fr`, `/fr/tarifs`, `/en`, `/en/pricing`)
- **Pages** : présentation + tarifs (offres Essentiel / Pro / Entreprise alignées sur le seed backend)
- **Typo** : Outfit (UI) + Newsreader (titres), self-hostées
- **Sécurité** : en-têtes HTTP (CSP, clickjacking, MIME sniffing…), fonts self-hostées, `security.txt`, pas de scripts tiers
- Lien vers l’app via `PUBLIC_APP_URL`

## Démarrage

```bash
cd vitrine
cp .env.example .env
npm install
npm run dev
```

Build :

```bash
npm run build
npm run preview
```

## Structure utile

- `src/data/plans.ts` — données d’abonnements / packs SMS
- `src/i18n/` — dictionnaires FR/EN
- `src/middleware.ts` — en-têtes de sécurité
- `public/_headers` — en-têtes pour hébergeurs type Netlify
