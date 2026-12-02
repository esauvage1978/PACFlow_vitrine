export const fr = {
  meta: {
    siteName: 'PACFLOW',
    homeTitle: 'PACFLOW — Pilotage clients, projets et interventions',
    homeDescription:
      'PACFLOW centralise CRM, demandes entrantes, planning et visites techniques pour les professionnels du génie climatique.',
    pricingTitle: 'Tarifs PACFLOW — Essentiel, Pro, Entreprise',
    pricingDescription:
      'Comparez les offres Pacflow Essentiel, Pro et Entreprise. Tarifs HT, volumes SMS et options.',
  },
  nav: {
    home: 'Présentation',
    pricing: 'Tarifs',
    login: 'Connexion',
    cta: 'Démarrer',
    lang: 'Langue',
  },
  hero: {
    brand: 'PACFLOW',
    headline: 'Le flux de travail des pros du confort thermique',
    support:
      'De la demande entrante à la visite technique : un seul outil pour vos clients, projets et équipes.',
    ctaPrimary: 'Accéder à l’application',
    ctaSecondary: 'Voir les tarifs',
  },
  pillars: {
    title: 'Ce que PACFLOW orchestre',
    items: [
      {
        title: 'Demandes & CRM',
        text: 'Webhooks, mails et fiches clients regroupés pour ne plus perdre une opportunité.',
      },
      {
        title: 'Projets & visites',
        text: 'Suivez les projets actifs et planifiez les interventions terrain sans friction.',
      },
      {
        title: 'Équipes & SMS',
        text: 'Planning d’équipe, rappels et packs SMS selon votre offre.',
      },
    ],
  },
  value: {
    title: 'Pensé pour les établissements multi-sites',
    text: 'Choisissez l’établissement actif, gérez les abonnements et gardez une vision claire des quotas utilisateurs, boîtes mail et SMS.',
  },
  pricing: {
    title: 'Tarifs',
    subtitle: 'Tarifs HT. Engagement mensuel ou annuel (2 mois offerts à l’année).',
    monthly: 'Mensuel',
    yearly: 'Annuel',
    perMonth: 'HT / mois',
    perYear: 'HT / an',
    recommended: 'Recommandé',
    twoMonthsFree: '2 mois offerts',
    unlimited: 'Illimité',
    cta: 'Choisir cette offre',
    compareTitle: 'Comparatif des offres',
    compareSubtitle: 'Tarifs HT et options tarifaires par offre.',
    feature: 'Fonctionnalité',
    monthlyHt: 'Prix mensuel HT',
    yearlyHt: 'Prix annuel HT',
    yearlySavings: 'Économie annuelle',
    extraUser: 'Utilisateur supplémentaire',
    extraUserPrice: '{price} HT/mois',
    yes: 'Oui',
    no: 'Non',
    smsPacksTitle: 'Recharges SMS',
    smsPacksIntro:
      'Disponibles avec les offres Pro et Entreprise. Les crédits des recharges achetées se reportent d’un mois sur l’autre. Les SMS inclus mensuellement dans l’offre ne sont en principe pas reportables.',
    smsCredits: '{count} SMS',
    smsRestricted: 'Pro & Entreprise',
    note: 'Les prix affichés sont hors taxes. La souscription se fait dans l’application. Les SMS inclus de l’offre ne sont en principe pas reportables, contrairement aux recharges achetées.',
  },
  plans: {
    ESSENTIAL: {
      name: 'Pacflow Essentiel',
      description: 'CRM, projets, visites et planning individuel pour les petites structures.',
    },
    PROFESSIONAL: {
      name: 'Pacflow Pro',
      description:
        'Tout Essentiel, plus équipes, planning d’équipe, 50 SMS / mois (non reportables), rappels e-mail et statistiques avancées.',
    },
    ENTERPRISE: {
      name: 'Pacflow Entreprise',
      description:
        'Tout Pro, avec 200 SMS / mois (non reportables), API complète, personnalisation et support prioritaire.',
    },
  },
  features: {
    INCLUDES_ESSENTIAL: 'Tout Pacflow Essentiel',
    INCLUDES_PROFESSIONAL: 'Tout Pacflow Pro',
    WEBHOOK_RECEIVE: 'Réception webhook',
    MAILBOX_CONNECTION: 'Connexion boîte mail',
    MAIL_AUTO_IMPORT: 'Import automatique des mails',
    CRM: 'CRM clients',
    TECHNICAL_VISITS: 'Visites techniques',
    INDIVIDUAL_PLANNING: 'Planning individuel',
    TEAM_PLANNING: 'Planning d’équipe',
    TEAM_MANAGEMENT: 'Gestion des équipes',
    EMAIL_REMINDERS: 'Rappels e-mail',
    SMS_REMINDERS: 'Gestion des SMS',
    AI: 'Assistants IA',
    EMAIL_TEMPLATES: 'Modèles d’e-mail',
    BASIC_STATISTICS: 'Statistiques de base',
    ADVANCED_STATISTICS: 'Statistiques avancées',
    CSV_EXPORT: 'Export CSV',
    EXCEL_EXPORT: 'Export Excel',
    API_READ: 'API lecture',
    API_WRITE: 'API écriture',
    CUSTOM_BRANDING: 'Personnalisation',
    AUDIT_LOG: 'Journal d’audit',
  },
  limits: {
    monthlyHt: 'Prix mensuel HT',
    yearlyHt: 'Prix annuel HT',
    max_users: 'Utilisateurs',
    max_active_projects: 'Projets actifs',
    max_mailboxes: 'Boîtes mail',
    max_sms_per_month: 'SMS inclus / mois (non reportables)',
    extra_user: 'Utilisateur supplémentaire',
    smsPacks: 'Achat de recharges SMS',
  },
  footer: {
    rights: '© {year} PACFLOW. Tous droits réservés.',
    app: 'Espace application',
  },
} as const
