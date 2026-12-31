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
- `public/.htaccess` — redirections vers les URL sans slash final et en-têtes de sécurité pour Apache (o2switch)
- `public/_headers` — en-têtes pour hébergeurs type Netlify

## Mise en ligne sur o2switch

Transférer le contenu de `dist/` à la racine web du site, y compris les fichiers cachés comme `.htaccess`.
Les URL publiques n’ont pas de slash final (`/fr/tarifs`), conformément aux URL canoniques et au sitemap.
Les recharges SMS sont définies dans `src/data/sms-recharge-packs.json` afin que le dépôt puisse être construit de manière autonome.
Pour modifier le visuel de partage, conserver un fichier `public/og-image.png` de 1200 × 630 pixels.
