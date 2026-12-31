import { HOST, LEGAL_PENDING, PUBLISHER } from '../data/legal'
import type { LegalDictionary } from './legal-types'

export const legalFr: LegalDictionary = {
  updated: 'Dernière mise à jour : 31 décembre 2026',
  legal: {
    title: 'Mentions légales',
    description: 'Mentions légales du site PACFLOW : éditeur, directeur de la publication, hébergement et propriété intellectuelle.',
    sections: [
      {
        title: 'Éditeur du site',
        blocks: [
          { paragraph: 'Le site pacflow.fr, qui présente PACFLOW, est édité par :' },
          {
            details: [
              { label: 'Raison sociale', value: `${PUBLISHER.name}` },
              { label: 'Forme juridique', value: 'Société à responsabilité limitée (SARL)' },
              { label: 'Capital social', value: `${PUBLISHER.capital}` },
              { label: 'Adresse', value: `${PUBLISHER.address}` },
              { label: 'SIREN', value: `${PUBLISHER.siren}` },
              { label: 'SIRET', value: `${PUBLISHER.siret}` },
              { label: 'TVA intracommunautaire', value: `${PUBLISHER.vat}` },
              { label: 'E-mail', value: `${PUBLISHER.email}`, href: `mailto:${PUBLISHER.email}` },
              { label: 'Téléphone', value: `${PUBLISHER.phone}`, href: `${PUBLISHER.phoneHref}` },
            ],
          },
        ],
      },
      {
        title: 'Directeur de la publication',
        blocks: [
          { paragraph: `${PUBLISHER.director}, gérant de ${PUBLISHER.name}.` },
        ],
      },
      {
        title: 'Hébergement',
        blocks: [
          { paragraph: 'Le site vitrine et l’application PACFLOW sont hébergés par :' },
          {
            details: [
              { label: 'Hébergeur', value: `${HOST.name}` },
              { label: 'Adresse', value: `${HOST.address}` },
              { label: 'Téléphone', value: `${HOST.phone}`, href: `${HOST.phoneHref}` },
              { label: 'Site web', value: 'www.o2switch.fr', href: `${HOST.website}` },
            ],
          },
        ],
      },
      {
        title: 'Propriété intellectuelle',
        blocks: [
          {
            paragraph: 'Sauf mention contraire, les contenus du site (textes, éléments graphiques, logos, marques) appartiennent à l’éditeur ou à leurs titulaires respectifs. Toute reproduction, représentation ou adaptation totale ou partielle sans autorisation écrite préalable est interdite, sous réserve des exceptions prévues par la loi.',
          },
        ],
      },
      {
        title: 'Responsabilité et liens externes',
        blocks: [
          {
            paragraph: 'L’éditeur s’efforce de fournir des informations exactes et à jour, sans garantir l’absence totale d’erreur ni la disponibilité continue du site. Les liens vers des sites tiers sont fournis à titre informatif ; l’éditeur n’est pas responsable de leur contenu.',
          },
        ],
      },
      {
        title: 'Données personnelles',
        blocks: [
          {
            pageLink: { label: 'Consulter la politique de confidentialité', page: 'privacy' },
          },
        ],
      },
      {
        title: 'Droit applicable',
        blocks: [
          {
            paragraph: 'Le présent site et les présentes mentions légales sont soumis au droit français. En cas de difficulté, vous pouvez contacter l’éditeur à l’adresse e-mail indiquée ci-dessus afin de rechercher une solution amiable.',
          },
        ],
      },
    ],
  },
  privacy: {
    title: 'Politique de confidentialité',
    description: 'Politique de confidentialité de PACFLOW : données personnelles traitées, finalités, durées de conservation, cookies et droits RGPD.',
    sections: [
      {
        title: 'Responsable du traitement',
        blocks: [
          {
            paragraph: 'Le responsable du traitement des données personnelles collectées par le site pacflow.fr et, pour ses propres besoins, par l’application PACFLOW est :',
          },
          {
            details: [
              { label: 'Responsable', value: `${PUBLISHER.name} SARL, représentée par ${PUBLISHER.director}` },
              { label: 'Adresse', value: `${PUBLISHER.address}` },
              { label: 'E-mail', value: `${PUBLISHER.email}`, href: `mailto:${PUBLISHER.email}` },
            ],
          },
        ],
      },
      {
        title: 'Visite du site vitrine',
        blocks: [
          {
            paragraph: 'Le site vitrine ne comporte aucun formulaire et n’utilise aucun outil de mesure d’audience ni aucun traceur publicitaire. Les polices de caractères sont hébergées sur le site lui-même.',
          },
          {
            paragraph: 'Lorsque vous consultez le site, le serveur de l’hébergeur traite des données techniques de connexion, telles que votre adresse IP, la date et l’heure de la requête, la page demandée et les informations transmises par votre navigateur. Ces données peuvent être enregistrées dans les journaux techniques du serveur. Elles servent à afficher le site, à maintenir son fonctionnement et à assurer sa sécurité.',
          },
          {
            paragraph: 'Ces traitements reposent sur l’intérêt légitime de l’éditeur à fournir un site disponible et sécurisé (article 6.1.f du RGPD), ainsi que sur les obligations légales applicables, le cas échéant (article 6.1.c du RGPD).',
          },
        ],
      },
      {
        title: 'Cookies et stockage local',
        blocks: [
          {
            paragraph: 'Le site vitrine ne dépose pas de cookie et n’enregistre pas de données dans le stockage local de votre navigateur. Le choix de la langue se fait par l’adresse de la page (français ou anglais).',
          },
          {
            paragraph: 'L’application PACFLOW, accessible sur un sous-domaine distinct, utilise le stockage local de votre navigateur pour maintenir votre session, mémoriser votre langue et retenir le choix de votre établissement. Ces informations sont nécessaires à son fonctionnement.',
          },
          {
            paragraph: 'Vous pouvez supprimer les données enregistrées par un site depuis les paramètres de votre navigateur. La suppression des données de l’application peut vous déconnecter.',
          },
        ],
      },
      {
        title: 'Contact par e-mail',
        blocks: [
          {
            paragraph: `Si vous nous écrivez à ${PUBLISHER.email}, nous traitons votre adresse e-mail, le contenu de votre message et les informations que vous y ajoutez, afin de vous répondre et de suivre nos échanges. Selon votre demande, ce traitement repose sur notre intérêt légitime à répondre aux messages reçus, sur des mesures précontractuelles ou sur l’exécution d’un contrat (article 6.1.f et 6.1.b du RGPD). Nous vous invitons à ne pas transmettre de données sensibles par e-mail.`,
          },
        ],
      },
      {
        title: 'Application PACFLOW',
        blocks: [
          {
            paragraph: 'PACFLOW est une application de gestion destinée aux professionnels du confort thermique. Les utilisateurs se connectent avec leur adresse e-mail et un mot de passe ou un lien de connexion envoyé par e-mail. Les abonnements sont souscrits dans l’application.',
          },
          {
            paragraph: 'Les données de compte et de préférences (notamment adresse e-mail, rôle, langue et fuseau horaire) ainsi que les données relatives aux abonnements sont traitées pour fournir l’accès au service, gérer les comptes et les abonnements et assurer la sécurité. Ces traitements reposent sur l’exécution du contrat, sur l’intérêt légitime de l’éditeur à sécuriser le service et, pour la facturation, sur ses obligations légales.',
          },
          {
            paragraph: 'Selon l’offre souscrite, les établissements utilisateurs peuvent enregistrer et traiter dans PACFLOW des données concernant leurs propres clients, leurs collaborateurs et leurs interventions : fiches clients, projets, visites techniques, planning, documents, e-mails, SMS, ainsi que des contenus traités par les assistants d’intelligence artificielle. Pour ces données saisies pour le compte d’un établissement, l’éditeur agit en principe comme sous-traitant de cet établissement.',
          },
          {
            appLink: { label: 'Accéder à l’application' },
          },
        ],
      },
      {
        title: 'Durées de conservation',
        blocks: [
          {
            details: [
              { label: 'Journaux techniques du site', value: `${LEGAL_PENDING.serverLogs}` },
              { label: 'E-mails de contact', value: `${LEGAL_PENDING.emails}` },
              { label: 'Données de l’application', value: `${LEGAL_PENDING.appRetention}` },
              {
                label: 'Stockage local de l’application',
                value: 'Jusqu’à leur suppression par l’application (notamment à la déconnexion pour les données de session) ou par l’utilisateur depuis son navigateur.',
              },
            ],
          },
        ],
      },
      {
        title: 'Destinataires',
        blocks: [
          {
            paragraph: `Vos données sont destinées à ${PUBLISHER.name} et aux prestataires techniques qui l’assistent dans le cadre de leurs missions, notamment ${HOST.name}, qui assure l’hébergement, ainsi que les services de messagerie. Elles peuvent également être communiquées aux autorités lorsque la loi l’exige. L’éditeur ne vend pas vos données personnelles.`,
          },
          {
            details: [
              { label: 'Autres prestataires de l’application', value: `${LEGAL_PENDING.appProviders}` },
            ],
          },
        ],
      },
      {
        title: 'Vos droits',
        blocks: [
          {
            paragraph: 'Conformément au RGPD et à la loi Informatique et Libertés, vous disposez, dans les conditions prévues par ces textes, des droits suivants :',
          },
          {
            list: [
              'droit d’accès à vos données ;',
              'droit de rectification des données inexactes ou incomplètes ;',
              'droit à l’effacement ;',
              'droit à la limitation du traitement ;',
              'droit d’opposition au traitement fondé sur l’intérêt légitime ;',
              'droit à la portabilité des données que vous avez fournies ;',
              'droit de retirer votre consentement à tout moment, lorsque le traitement repose sur celui-ci ;',
              'droit de définir des directives relatives au sort de vos données après votre décès.',
            ],
          },
          {
            paragraph: `Pour exercer ces droits, écrivez à ${PUBLISHER.email}. Nous répondons dans un délai d’un mois, qui peut être prolongé de deux mois pour les demandes complexes ou nombreuses, conformément au RGPD. Si vos données ont été enregistrées dans l’application par un établissement client de PACFLOW, nous pouvons transmettre votre demande à cet établissement.`,
          },
          {
            details: [
              { label: 'E-mail', value: `${PUBLISHER.email}`, href: `mailto:${PUBLISHER.email}` },
            ],
          },
          {
            paragraph: 'Vous avez également le droit d’introduire une réclamation auprès de la Commission nationale de l’informatique et des libertés (CNIL).',
          },
          {
            link: { label: 'www.cnil.fr', href: 'https://www.cnil.fr' },
          },
        ],
      },
      {
        title: 'Évolution de cette politique',
        blocks: [
          {
            paragraph: 'Cette politique peut être mise à jour, notamment en cas d’évolution du site ou de l’application. La date de dernière mise à jour figure en haut de cette page.',
          },
        ],
      },
    ],
  },
}
