import { ProjectType } from '@/types';

import { Translations } from '../types';

export const fr: Translations = {
  nav: {
    home: 'Accueil',
    about: 'À propos',
    works: 'Projets',
    experience: 'Expérience',
    education: 'Formation',
    stack: 'Technologies',
    blog: 'Blog',
    contact: 'Contact',
    menuOpen: 'Ouvrir le menu de navigation',
    menuClose: 'Fermer le menu de navigation'
  },
  intro: {
    badge: 'DÉVELOPPEUR FULL STACK',
    union: 'UNION EUROPÉENNE',
    hello: 'BONJOUR, JE SUIS',
    name: 'Mauricio',
    roleTitle: 'Développeur Full Stack & Spécialiste en Communication',
    bio: 'Je conçois des produits numériques réfléchis avec TypeScript, React et Node.js, en apportant une perspective de communicant à chaque interface et interaction.',
    location: 'Union européenne',
    exploreProjects: 'Explorer les projets',
    downloadCv: 'Télécharger le CV',
    functionalCv: 'Fonctionnel',
    creativeCv: 'Créatif',
    emailLabel: 'E-mail',
    copyEmail: "Copier l'adresse e-mail",
    emailCopied: 'Adresse e-mail copiée',
    emailCopyError:
      "Impossible de copier l'adresse. Utilisez le lien e-mail pour me contacter."
  },
  about: {
    title: 'À propos de moi',
    paragraph1:
      'Je suis un développeur Full Stack qualifié en TypeScript, React, Node et NestJS, fort d’une expérience professionnelle dans le développement logiciel depuis 2021. En tant que journaliste de formation, je possède également de solides compétences en communication. Je suis passionné par le développement durable, la protection de la nature, la politique et l’écotourisme.',
    paragraph2:
      'Entre fin 2020 et 2021, j’ai suivi ma formation de développeur Full Stack (stack MERN) au Digital Career Institute (DCI) en Allemagne. De fin 2021 à mi-2025, j’ai travaillé au sein de la startup I Planted GmbH à Cologne. Durant cette période, j’ai mis à profit les compétences acquises au DCI pour concevoir une application avec React et Nest appuyée sur une base de données SQL. J’ai collaboré étroitement avec une équipe talentueuse afin de concrétiser des idées novatrices, d’enrichir les fonctionnalités du produit et de développer des outils numériques pour le bilan des émissions de CO2.',
    paragraph3Pre:
      'Actuellement, je perfectionne mon allemand dans le but d’atteindre le niveau B2. En parallèle, je suis des cours pour approfondir mes compétences frontend et backend dans divers domaines, tels que Python, DevOps, PHP, l’Intelligence Artificielle, Angular et Vue sur la plateforme ',
    paragraph3Post: '.'
  },
  works: {
    title: 'Projets sélectionnés',
    subtitle:
      'Une sélection mêlant ingénierie produit, narration audiovisuelle, photographie et communication. Filtrez par discipline pour explorer.',
    categories: {
      All: 'Tous',
      [ProjectType.WEBDEV]: 'Développement Web',
      [ProjectType.AUDIOVISUAL]: 'Audiovisuel',
      [ProjectType.COMMUNICATIONS]: 'Communication',
      [ProjectType.PHOTOGRAPHY]: 'Photographie'
    },
    projectsCount: 'PROJETS',
    builtWith: 'CONÇU AVEC',
    repository: 'Dépôt ↗',
    liveProject: 'Voir le projet ↗',
    watchVideo: 'Regarder la vidéo',
    viewDocument: 'Voir le document',
    close: 'Fermer',
    projects: [
      {
        id: 1,
        type: ProjectType.WEBDEV,
        title: 'Site Web Portofolio Personnel',
        description:
          'Conception et développement de ce portfolio avec Next.js et TypeScript, en utilisant Contentful pour la gestion des contenus éditoriaux. Une interface fluide et responsive réunissant mes réalisations en développement logiciel, médias et communication.'
      },
      {
        id: 2,
        type: ProjectType.WEBDEV,
        title: 'Logiciel CO2 Planted',
        description:
          'Contribution à une solution logicielle d’évaluation de l’empreinte carbone permettant aux entreprises de suivre et déclarer leurs émissions. Travail sur le frontend React et le backend NestJS au sein d’une équipe pluridisciplinaire.'
      },
      {
        id: 3,
        type: ProjectType.WEBDEV,
        title: 'Emilia Prieto',
        description:
          'Modernisation du fonds culturel Emilia Prieto en refondant son site Bootstrap original avec Next.js. Cette plateforme rassemble l’œuvre de l’artiste, éducatrice, chanteuse et chercheuse en folklore costaricienne au sein d’une collection numérique dédiée.'
      },
      {
        id: 4,
        type: ProjectType.WEBDEV,
        title: 'Mémorial et archive artistique de Cecilia Amighetti Prieto',
        description:
          'Création d’un mémorial numérique bilingue et d’une archive consultable pour la peintre costaricienne Cecilia Amighetti Prieto. Le site rassemble sa biographie, 36 œuvres, son parcours, ses expositions, des articles de presse et des archives audio.'
      },
      {
        id: 1,
        type: ProjectType.AUDIOVISUAL,
        title: 'Dépôt officiel des traités interaméricains de l’OEA',
        description:
          'Capsule vidéo d’information sur la chambre forte abritant les instruments juridiques majeurs des Amériques. Les traités et accords conservés sont des outils essentiels de diplomatie internationale et représentent la mémoire juridique du continent depuis 1889.'
      },
      {
        id: 2,
        type: ProjectType.AUDIOVISUAL,
        title: 'Programme de bourses universitaires de l’OEA',
        description:
          'Reportage vidéo soulignant le triplement des bénéficiaires de bourses de 2005 à 2015. Interviews menées auprès de la biologiste Irene Guendel (Costa Rica) et de la juriste Constanza Bodini (Argentine).'
      },
      {
        id: 3,
        type: ProjectType.AUDIOVISUAL,
        title: 'Missions d’observation électorale',
        description:
          'Premier projet audiovisuel sur l’un des programmes phares de l’OEA, tourné à La Paz en Bolivie lors des élections générales de 2014. Ces missions évaluent le bon déroulement des scrutins et apportent des recommandations constructives.'
      },
      {
        id: 4,
        type: ProjectType.AUDIOVISUAL,
        title: 'Lutte contre la violence politique envers les femmes',
        description:
          'Projet réalisé pour la Commission interaméricaine des femmes (CIM). Entretiens avec des personnalités politiques éminentes du continent lors d’une table ronde à l’occasion de la Journée des femmes des Amériques et de la Journée internationale des droits des femmes.'
      },
      {
        id: 5,
        type: ProjectType.AUDIOVISUAL,
        title:
          'Participation du Secrétaire général à l’ouverture du Forum de la société civile',
        description:
          'Reportage vidéo sur la participation du Secrétaire général de l’OEA, José Miguel Insulza, au VIIe Sommet des Amériques à Panama (2015). Une couverture marquante lors de laquelle le président américain Barack Obama et le président cubain Raúl Castro se sont serré la main.'
      },
      {
        id: 6,
        type: ProjectType.AUDIOVISUAL,
        title: 'L’Assemblée de la modernisation',
        description:
          'Projet audiovisuel conçu avec le département de presse et de communication de l’OEA, illustrant les coulisses et les sessions plénières de la 45e session ordinaire de l’Assemblée générale à Washington, DC. Montage réalisé en collaboration avec la stagiaire Laura Rincón.'
      },
      {
        id: 7,
        type: ProjectType.AUDIOVISUAL,
        title: 'L’Art de faire de la bière',
        description:
          'Documentaire institutionnel réalisé avec Luis Montenegro et Dayhan Céspedes dans le cadre de notre projet de fin d’études en production audiovisuelle à l’Université fédérée. Il détaille les procédés de brassage artisanal en mettant à l’honneur Costa Rica Craft Brewing.'
      },
      {
        id: 8,
        type: ProjectType.AUDIOVISUAL,
        title: 'La Coupole et le fil du temps',
        description:
          'Rétrospective audiovisuelle des célébrations marquant la fin des travaux de restauration de la coupole du Théâtre National du Costa Rica (juillet 2011), associant projections historiques, danse contemporaine, musique classique et opéra avec le soutien de l’Espagne et de l’Allemagne.'
      },
      {
        id: 1,
        type: ProjectType.PHOTOGRAPHY,
        title: 'José Luis Rodríguez Zapatero, 21 juin 2016',
        description:
          'Série de photographies prises lors de l’intervention devant le Conseil permanent de l’OEA de l’ancien président du gouvernement espagnol et médiateur de l’UNASUR, José Luis Rodríguez Zapatero, exposant sa vision du dialogue au Venezuela.'
      },
      {
        id: 2,
        type: ProjectType.PHOTOGRAPHY,
        title: 'Table ronde : Vers la fermeture de Guantánamo',
        description:
          'Photographies réalisées pour la Commission interaméricaine des droits de l’homme (CIDH) à l’occasion de la Journée internationale des droits de l’homme (10 décembre 2015), lors d’un débat sur la fermeture du centre de détention de Guantánamo.'
      },
      {
        id: 1,
        type: ProjectType.COMMUNICATIONS,
        title: 'Blog de Carlos Lizama Hernández',
        description:
          'Site blog sous WordPress créé pour mon père Carlos Lizama Hernández, expert en politiques touristiques, ancien directeur national du tourisme du Chili (1970-1972) et directeur au sein de l’Institut costaricien du tourisme (1974-1988), rassemblant ses écrits.'
      },
      {
        id: 2,
        type: ProjectType.COMMUNICATIONS,
        title: '« Le Théâtre fait partie de notre famille »',
        description:
          'Recherche et rédaction d’un article sur le parquet en bois du Foyer du Théâtre National du Costa Rica pour la revue Proscenio (2010), mettant en lumière l’histoire de l’artiste Humberto Sáenz Matas à travers les souvenirs de sa fille.'
      },
      {
        id: 3,
        type: ProjectType.COMMUNICATIONS,
        title: '« Paysage Corporel » par Rodolfo Stanley',
        description:
          'Chronique pour le programme de l’exposition « Paysage Corporel » de l’artiste peintre costaricien Rodolfo Stanley, présentée à la galerie Enrique Echandi du Théâtre National du Costa Rica.'
      },
      {
        id: 4,
        type: ProjectType.COMMUNICATIONS,
        title: '« Souvenir d’une amie sans visage et sans nom »',
        description:
          'Supplément commémoratif pour l’ambassade du Chili au Costa Rica lors du 195e anniversaire de l’indépendance chilienne, comprenant une évocation culturelle de la rencontre entre l’ancien ministre de la Culture Guido Sáenz et la poétesse Gabriela Mistral en 1946.'
      },
      {
        id: 5,
        type: ProjectType.COMMUNICATIONS,
        title: '« À la découverte de l’histoire du Théâtre National »',
        description:
          'Communiqué de presse détaillé annonçant la restitution au Théâtre National de deux médaillons peints par l’artiste italien Paolo Serra (1860-1900), disparus après 1960, à l’occasion d’expositions organisées à la galerie Enrique Echandi.'
      }
    ]
  },
  experience: {
    title: 'Expérience professionnelle',
    experiences: [
      {
        company: 'I Planted GmbH',
        location: 'Cologne, Allemagne',
        period: 'Nov. 2021 — Juin 2025',
        role: 'Développeur Full Stack',
        responsibilities: [
          'Développement de fonctionnalités pour une application d’évaluation d’émissions de CO₂ (frontend React, backend NestJS, base de données SQL).',
          'Collaboration avec des équipes pluridisciplinaires pour améliorer en continu les fonctionnalités et la livraison du produit.',
          'Maintenance et support du site Webflow de l’entreprise, planted.green.',
          'Participation à des actions de reforestation locales autour de Cologne.',
          'Validation de la formation « The Joy of React » de Josh W. Comeau.'
        ]
      },
      {
        company: 'Organisation des États Américains (OEA)',
        location: 'Washington, DC, États-Unis',
        period: 'Mai 2014 — Déc. 2016',
        role: 'Chargé de communication et multimédia',
        responsibilities: [
          'Élaboration de stratégies de communication politique et institutionnelle pour le département de presse et de communication.',
          'Production de contenus vidéo et photo pour documenter et valoriser les initiatives de l’OEA.',
          'Couverture et assistance technique lors d’événements politiques internationaux de premier plan.'
        ]
      },
      {
        company: 'Théâtre National du Costa Rica',
        location: 'San José, Costa Rica',
        period: 'Oct. 2008 — Déc. 2011',
        role: 'Chargé de communication',
        responsibilities: [
          'Gestion de la communication stratégique et institutionnelle du département de promotion culturelle.',
          'Analyse des retours des spectateurs pour perfectionner la stratégie de diffusion et d’engagement.',
          'Rédaction de communiqués de presse et création de supports de promotion pour les spectacles, expositions et saisons théâtrales.'
        ]
      }
    ]
  },
  education: {
    title: 'Formation',
    items: [
      {
        institution: 'Digital Career Institute GmbH',
        degree: 'Certificat de Développeur Full Stack',
        location: 'Allemagne',
        startDate: '2020',
        endDate: '2021',
        details: ['Formation professionnelle spécialisée sur la stack MERN.']
      },
      {
        institution: 'Université Fédérée',
        degree: 'Licence en Production Audiovisuelle',
        location: 'Costa Rica',
        startDate: '2012',
        endDate: '2013',
        details: []
      },
      {
        institution: 'Université Créative',
        degree: 'Diplôme en Motion Graphics',
        location: 'Costa Rica',
        startDate: '2007',
        endDate: '2007',
        details: []
      },
      {
        institution: 'Université Latina',
        degree: 'Licence en Journalisme',
        location: 'Costa Rica',
        startDate: '2002',
        endDate: '2005',
        details: []
      }
    ]
  },
  stack: {
    title: 'Technologies & outils'
  },
  blog: {
    title: 'Publications',
    allArticles: 'Tous les articles →',
    subtitle:
      'Réflexions sur le logiciel, la culture et les idées qui les relient.',
    readArticle: 'Lire l’article ↗',
    minRead: 'min de lecture',
    updated: 'Mis à jour',
    journalBadge: 'LE JOURNAL',
    journalTitle: 'Écrits & réflexions',
    journalSubtitle:
      'Des idées sur l’ingénierie logicielle, la culture et l’art de les associer. Parcourez par thème ou prenez le temps d’une lecture.',
    allTopics: 'Tous les sujets',
    articlesCount: 'ARTICLES',
    topics: {
      software: 'Logiciel',
      sustainability: 'Développement durable',
      cultureAndSociety: 'Culture et société',
      careerAndLearning: 'Carrière et apprentissage',
      notes: 'Notes'
    },
    backToPortfolio: '← Retour au portfolio',
    backToAllArticles: '← Tous les articles',
    shareArticle: 'Partager cet article',
    shareVia: 'Partager via {platform}',
    articleOriginalNotice:
      'Note : Le texte intégral de cet article a été initialement rédigé en anglais.',
    articles: [
      {
        slug: 'good-practices-in-programming',
        title: 'La nature subjective des bonnes pratiques de programmation',
        description:
          'L’adoption des bonnes pratiques peut sembler complexe pour une équipe technique. En ciblant les enjeux profonds, nous encourageons des équipes plus épanouies et efficaces, aboutissant à un code lisible et cohérent.'
      },
      {
        slug: 'mario-fernandez-silva-a-wall-is-the-acceptance-of-a-failed-policy',
        title:
          'Mario Fernández Silva : « Un mur est l’aveu d’une politique en échec »',
        description:
          'Analyse et réflexions sur le conflit israélo-palestinien en 2004, dans le cadre de la « guerre contre le terrorisme », par l’historien Mario Fernández Silva (1949-2015).'
      },
      {
        slug: 'chile-from-democratic-transition-to-social-outbreak',
        title: 'Chili : De la transition démocratique au soulèvement social',
        description:
          'Des générations de jeunes ont porté avec courage les aspirations au renouveau pour « ouvrir les grandes avenues ». « Le Chili s’est réveillé » incarne la conscience collective d’une société en quête de justice.'
      },
      {
        slug: 'gaza-relieving-the-minds-of-a-trapped-society',
        title: 'Gaza : Soulager l’esprit d’une société assiégée',
        description:
          'Témoignages de la psychanalyste et psychodramatiste Ursula Hauser en 2004, après six ans d’engagement à Gaza en Palestine, utilisant le psychodrame comme approche thérapeutique.'
      }
    ]
  },
  contact: {
    openForConversation: 'OUVERT À LA DISCUSSION',
    heading: 'Discutons.',
    subtitle:
      'Vous avez un projet ou une idée stimulante ? Échangeons directement.',
    emailLabel: 'E-mail',
    copyEmail: "Copier l'adresse e-mail",
    emailCopied: 'Adresse e-mail copiée',
    emailCopyError:
      "Impossible de copier l'adresse. Utilisez le lien e-mail pour me contacter.",
    allLinks: 'Tous les liens professionnels ↗'
  },
  footer: {
    nextTransmission: 'PROCHAINE TRANSMISSION',
    letsTalk: 'Discutons.',
    subtitle:
      'Logiciel, narration ou un mélange des deux : ma boîte de réception est ouverte.',
    designedBy: 'Conçu et développé par',
    builtWithNext: 'Développé avec Next.js'
  },
  notFound: {
    title: '404 - Page non trouvée',
    message: 'La ressource demandée n’a pas pu être trouvée.',
    backHome: 'Retour à l’accueil'
  }
};
