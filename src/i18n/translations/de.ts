import { ProjectType } from '@/types';

import { Translations } from '../types';

export const de: Translations = {
  nav: {
    home: 'Intro',
    about: 'Über mich',
    works: 'Projekte',
    experience: 'Erfahrung',
    education: 'Ausbildung',
    stack: 'Stack',
    blog: 'Blog',
    contact: 'Kontakt',
    menuOpen: 'Navigationsmenü öffnen',
    menuClose: 'Navigationsmenü schließen'
  },
  intro: {
    badge: 'FULL-STACK-ENTWICKLER',
    union: 'EUROPÄISCHE UNION',
    hello: 'HALLO, ICH BIN',
    name: 'Mauricio',
    roleTitle: 'Full-Stack-Entwickler & Kommunikationsspezialist',
    bio: 'Ich entwickle durchdachte digitale Produkte mit TypeScript, React und Node.js – und bringe die Perspektive eines Kommunikators in jede Schnittstelle und Interaktion ein.',
    location: 'Europäische Union',
    exploreProjects: 'Projekte entdecken',
    downloadCv: 'Lebenslauf herunterladen',
    functionalCv: 'Funktional',
    creativeCv: 'Kreativ',
    emailLabel: 'E-Mail',
    copyEmail: 'E-Mail-Adresse kopieren',
    emailCopied: 'E-Mail-Adresse kopiert',
    emailCopyError:
      'Adresse konnte nicht kopiert werden. Bitte nutzen Sie den E-Mail-Link.'
  },
  about: {
    title: 'Über mich',
    paragraph1:
      'Ich bin Full-Stack-Entwickler mit Fachkenntnissen in TypeScript, React, Node und NestJS und verfüge über professionelle Erfahrung in der Softwareentwicklung seit 2021. Als ausgebildeter Journalist besitze ich zudem fundierte Kommunikationsfähigkeiten. Meine Leidenschaft gilt nachhaltiger Entwicklung, Naturschutz, Politik und Ökotourismus.',
    paragraph2:
      'Zwischen Ende 2020 und 2021 absolvierte ich meine Weiterbildung zum Full-Stack-Entwickler (MERN-Stack) am Digital Career Institute (DCI) in Deutschland. Von Ende 2021 bis Mitte 2025 war ich beim Startup I Planted GmbH in Köln tätig. In dieser Zeit setzte ich die am DCI erworbenen Kenntnisse ein, um eine Softwareanwendung mit React und Nest auf Basis einer SQL-Datenbank zu entwickeln. In enger Abstimmung mit einem talentierten Team setzte ich innovative Ideen um, erweiterte den Funktionsumfang und trug zur Entwicklung digitaler Tools für die CO2-Emissionsberichterstattung bei.',
    paragraph3Pre:
      'Aktuell vertiefe ich meine Deutschkenntnisse mit dem Ziel, das B2-Niveau zu erlangen. Parallel dazu bilde ich mich kontinuierlich in Frontend- und Backend-Themen wie Python, DevOps, PHP, Künstlicher Intelligenz, Angular und Vue weiter, unter anderem auf der Plattform ',
    paragraph3Post: '.'
  },
  works: {
    title: 'Ausgewählte Arbeiten',
    subtitle:
      'Eine Auswahl aus Produktentwicklung, audiovisueller Narration, Fotografie und Kommunikation. Filtern Sie nach Disziplin, um mehr zu erfahren.',
    categories: {
      All: 'Alle',
      [ProjectType.WEBDEV]: 'Webentwicklung',
      [ProjectType.AUDIOVISUAL]: 'Audiovisuell',
      [ProjectType.COMMUNICATIONS]: 'Kommunikation',
      [ProjectType.PHOTOGRAPHY]: 'Fotografie'
    },
    projectsCount: 'PROJEKTE',
    builtWith: 'ENTWICKELT MIT',
    repository: 'Repository ↗',
    liveProject: 'Live-Projekt ↗',
    watchVideo: 'Video ansehen',
    viewDocument: 'Dokument ansehen',
    close: 'Schließen',
    projects: [
      {
        id: 1,
        type: ProjectType.WEBDEV,
        title: 'Persönliche Portfolio-Website',
        description:
          'Konzeption und Umsetzung dieses Portfolios mit Next.js und TypeScript, inklusive redaktioneller Inhaltsverwaltung über Contentful. Das responsive Design vereint meine Arbeiten aus Softwareentwicklung, Medien und Kommunikation an einem Ort.'
      },
      {
        id: 2,
        type: ProjectType.WEBDEV,
        title: 'Planted CO2-Software',
        description:
          'Mitwirkung an einer Software zur Erfassung und Berichterstattung von CO2-Emissionen für Unternehmen. Entwicklung im React-Frontend und NestJS-Backend in Zusammenarbeit mit einem interdisziplinären Team.'
      },
      {
        id: 3,
        type: ProjectType.WEBDEV,
        title: 'Emilia Prieto',
        description:
          'Modernisierung des Kulturarchivs von Emilia Prieto durch Neugestaltung der ursprünglichen Bootstrap-Website mit Next.js. Die Plattform bündelt das Schaffen der costa-ricanischen Künstlerin, Pädagogin, Sängerin und Folkloreforscherin in einer digitalen Sammlung.'
      },
      {
        id: 4,
        type: ProjectType.WEBDEV,
        title: 'Gedenkseite und Kunstarchiv für Cecilia Amighetti Prieto',
        description:
          'Entwickelte eine zweisprachige, durchsuchbare digitale Gedenkseite und ein Kunstarchiv für die costa-ricanische Malerin Cecilia Amighetti Prieto. Die Website bündelt ihre Biografie, 36 Werke, ihren Werdegang, Ausstellungen, Presseberichte und Archivaufnahmen.'
      },
      {
        id: 1,
        type: ProjectType.AUDIOVISUAL,
        title: 'Offizielles Archiv interamerikanischer Verträge der OAS',
        description:
          'Video-Nachrichtenbeitrag über das Sicherheitsarchiv, in dem die wichtigsten Rechtsinstrumente Amerikas aufbewahrt werden. Die multilateralen und bilateralen Verträge bilden das rechtliche Gedächtnis des Kontinents von 1889 bis heute.'
      },
      {
        id: 2,
        type: ProjectType.AUDIOVISUAL,
        title: 'Akademisches Stipendienprogramm der OAS',
        description:
          'Kurzbeitrag über die Verdreifachung der Stipendiaten von 2005 bis 2015, mit Interviews der Biologin Irene Guendel (Costa Rica) und der Juristin Constanza Bodini (Argentinien).'
      },
      {
        id: 3,
        type: ProjectType.AUDIOVISUAL,
        title: 'Wahlbeobachtungsmissionen der OAS',
        description:
          'Erstes audiovisuelles Projekt über eines der bedeutendsten Kooperationsprogramme der OAS, gedreht in La Paz (Bolivien) während der Parlaments- und Präsidentschaftswahlen 2014 zur Dokumentation und Evaluierung des Wahlprozesses.'
      },
      {
        id: 4,
        type: ProjectType.AUDIOVISUAL,
        title: 'Bekämpfung politischer Gewalt gegen Frauen',
        description:
          'Projekt für die Interamerikanische Frauenkommission (CIM) mit Interviews führender Politikerinnen der Hemisphäre anlässlich des Frauentags der Amerikas und des Internationalen Frauentags.'
      },
      {
        id: 5,
        type: ProjectType.AUDIOVISUAL,
        title:
          'Eröffnung des Forums der Zivilgesellschaft durch den Generalsekretär',
        description:
          'Videobericht über die Teilnahme von OAS-Generalsekretär José Miguel Insulza am VII. Amerika-Gipfel in Panama-Stadt (2015), bei dem es zum historischen Handschlag zwischen US-Präsident Barack Obama und Kubas Präsident Raúl Castro kam.'
      },
      {
        id: 6,
        type: ProjectType.AUDIOVISUAL,
        title: 'Die Versammlung der Modernisierung',
        description:
          'Audiovisuelles Projekt mit Einblicken hinter die Kulissen und in die Plenarsitzungen der 45. Ordentlichen Generalversammlung der OAS in Washington, DC, erstellt in Kooperation mit der Abteilung für Presse und Kommunikation.'
      },
      {
        id: 7,
        type: ProjectType.AUDIOVISUAL,
        title: 'Die Kunst des Bierbrauens',
        description:
          'Dokumentarfilm als Abschlussarbeit im Studiengang Audiovisuelle Produktion an der Universidad Federada, zusammen mit Luis Montenegro und Dayhan Céspedes, über traditionelle Brauverfahren und die Craft-Beer-Pioniere Costa Rica Craft Brewing.'
      },
      {
        id: 8,
        type: ProjectType.AUDIOVISUAL,
        title: 'Die Kuppel im Wandel der Zeit',
        description:
          'Zusammenfassender Rückblick auf die Feierlichkeiten zum Abschluss der Restaurierung der Kuppel des Nationaltheaters von Costa Rica (Juli 2011) mit historischen Lichtprojektionen, zeitgenössischem Tanz, Klassik und Oper.'
      },
      {
        id: 1,
        type: ProjectType.PHOTOGRAPHY,
        title: 'José Luis Rodríguez Zapatero, 21. Juni 2016',
        description:
          'Fotoreihe des Auftritts des ehemaligen spanischen Ministerpräsidenten und UNASUR-Vermittlers José Luis Rodríguez Zapatero vor dem Ständigen Rat der OAS über den Dialogprozess in Venezuela.'
      },
      {
        id: 2,
        type: ProjectType.PHOTOGRAPHY,
        title: 'Podiumsdiskussion: Wege zur Schließung von Guantánamo',
        description:
          'Fotografische Dokumentation für die Interamerikanische Kommission für Menschenrechte (CIDH) am Internationalen Tag der Menschenrechte (10. Dezember 2015) zur Debatte über die Schließung des US-Gefangenenlagers in Guantánamo, Kuba.'
      },
      {
        id: 1,
        type: ProjectType.COMMUNICATIONS,
        title: 'Blog von Carlos Lizama Hernández',
        description:
          'WordPress-Blog für meinen Vater Carlos Lizama Hernández, Experte für Tourismuspolitik, ehemaliger Nationaldirektor für Tourismus in Chile (1970–1972) und Entwicklungsdirektor des costa-ricanischen Tourismusinstituts (1974–1988).'
      },
      {
        id: 2,
        type: ProjectType.COMMUNICATIONS,
        title: '„Das Theater ist wie ein Teil unserer Familie“',
        description:
          'Recherche und Artikel über das historische Parkett des Foyers im Nationaltheater von Costa Rica für das Magazin Proscenio (2010), basierend auf Erinnerungen der Tochter des Holzhandwerkers Humberto Sáenz Matas.'
      },
      {
        id: 3,
        type: ProjectType.COMMUNICATIONS,
        title: '„Körperlandschaft“ von Rodolfo Stanley',
        description:
          'Ausstellungsrezension im Programmheft zur Ausstellung „Körperlandschaft“ des costa-ricanischen Künstlers Rodolfo Stanley in der Galerie Enrique Echandi des Nationaltheaters.'
      },
      {
        id: 4,
        type: ProjectType.COMMUNICATIONS,
        title: '„Erinnerung an einen gesichtslosen Freund“',
        description:
          'Gedenkbeilage für die chilenische Botschaft in Costa Rica zum 195. Unabhängigkeitstag Chiles, inklusive eines Beitrags über die Begegnung des ehemaligen Kulturministers Guido Sáenz mit der Dichterin Gabriela Mistral 1946.'
      },
      {
        id: 5,
        type: ProjectType.COMMUNICATIONS,
        title: '„Die Entdeckung der Geschichte des Nationaltheaters“',
        description:
          'Ausführliche Pressemitteilung über die Wiederauffindung zweier Medaillongemälde des italienischen Künstlers Paolo Serra (1860–1900), die seit 1960 verschollen waren, anlässlich der Sonderausstellungen in der Galerie Enrique Echandi.'
      }
    ]
  },
  experience: {
    title: 'Berufserfahrung',
    experiences: [
      {
        company: 'I Planted GmbH',
        location: 'Köln, Deutschland',
        period: 'Nov. 2021 — Juni 2025',
        role: 'Full-Stack-Entwickler',
        responsibilities: [
          'Entwicklung von Funktionen für eine CO2-Berichterstattungssoftware im React-Frontend und NestJS-Backend auf Basis einer SQL-Datenbank.',
          'Zusammenarbeit in interdisziplinären Teams zur kontinuierlichen Verbesserung der Produktqualität und -auslieferung.',
          'Wartung und Pflege der Webflow-Unternehmenswebsite planted.green.',
          'Aktive Teilnahme an Baumpflanzaktionen im Raum Köln.',
          'Erfolgreicher Abschluss des Kurses „The Joy of React“ von Josh W. Comeau.'
        ]
      },
      {
        company: 'Organisation Amerikanischer Staaten (OAS)',
        location: 'Washington, DC, USA',
        period: 'Mai 2014 — Dez. 2016',
        role: 'Referent für Multimedia und Kommunikation',
        responsibilities: [
          'Entwicklung politischer und institutioneller Kommunikationsstrategien für die Presse- und Kommunikationsabteilung.',
          'Erstellung von Video- und Fotomaterial zur Begleitung und Dokumentation von OAS-Initiativen.',
          'Mediale Betreuung hochrangiger politischer Veranstaltungen auf internationaler Ebene.'
        ]
      },
      {
        company: 'Nationaltheater von Costa Rica',
        location: 'San José, Costa Rica',
        period: 'Okt. 2008 — Dez. 2011',
        role: 'Kommunikationsreferent',
        responsibilities: [
          'Leitung der strategischen und institutionellen Kommunikation der Abteilung für Kulturförderung.',
          'Nutzung von Publikumsfeedback zur Optimierung von Reichweite und Programmkommunikation.',
          'Verfassen von Pressemitteilungen und Konzeption von Werbematerialien für Events, Ausstellungen und Spielzeiten.'
        ]
      }
    ]
  },
  education: {
    title: 'Ausbildung',
    items: [
      {
        institution: 'Digital Career Institute GmbH',
        degree: 'Zertifikat Full-Stack-Entwickler',
        location: 'Deutschland',
        startDate: '2020',
        endDate: '2021',
        details: ['Fachausbildung mit Schwerpunkt MERN-Stack.']
      },
      {
        institution: 'Universidad Federada',
        degree: 'Bachelor in Audiovisueller Produktion',
        location: 'Costa Rica',
        startDate: '2012',
        endDate: '2013',
        details: []
      },
      {
        institution: 'Universidad Creativa',
        degree: 'Diplom in Motion Graphics',
        location: 'Costa Rica',
        startDate: '2007',
        endDate: '2007',
        details: []
      },
      {
        institution: 'Universidad Latina',
        degree: 'Bachelor in Journalismus',
        location: 'Costa Rica',
        startDate: '2002',
        endDate: '2005',
        details: []
      }
    ]
  },
  stack: {
    title: 'Technologien & Werkzeuge'
  },
  blog: {
    title: 'Artikel',
    allArticles: 'Alle Artikel →',
    subtitle: 'Gedanken zu Software, Kultur und den Ideen, die sie verbinden.',
    readArticle: 'Artikel lesen ↗',
    minRead: 'Min. Lesezeit',
    updated: 'Aktualisiert',
    journalBadge: 'DAS JOURNAL',
    journalTitle: 'Texte & Notizen',
    journalSubtitle:
      'Gedanken zu Software, Kultur und deren Verbindung. Nach Themen filtern oder in Ruhe lesen.',
    allTopics: 'Alle Themen',
    articlesCount: 'ARTIKEL',
    topics: {
      software: 'Software',
      sustainability: 'Nachhaltigkeit',
      cultureAndSociety: 'Kultur und Gesellschaft',
      careerAndLearning: 'Karriere und Lernen',
      notes: 'Notizen'
    },
    backToPortfolio: '← Zurück zum Portfolio',
    backToAllArticles: '← Alle Artikel',
    shareArticle: 'Diesen Artikel teilen',
    shareVia: 'Teilen über {platform}',
    articleOriginalNotice:
      'Hinweis: Der vollständige Originaltext dieses Artikels wurde auf Englisch verfasst.',
    articles: [
      {
        slug: 'good-practices-in-programming',
        title: 'Die subjektive Natur guter Programmierpraktiken',
        description:
          'Die Einführung bewährter Praktiken kann herausfordernd sein. Wenn wir jedoch die Ursachen erkennen, schaffen wir zufriedenere und produktivere Teams mit nachhaltig klarem und verlässlichem Code.'
      },
      {
        slug: 'mario-fernandez-silva-a-wall-is-the-acceptance-of-a-failed-policy',
        title:
          'Mario Fernández Silva: „Eine Mauer ist das Eingeständnis einer gescheiterten Politik“',
        description:
          'Analysen und Gedanken zum israelisch-palästinensischen Konflikt im Jahr 2004 im Rahmen des US-geführten „Kriegs gegen den Terror“ durch den Historiker Mario Fernández Silva (1949–2015).'
      },
      {
        slug: 'chile-from-democratic-transition-to-social-outbreak',
        title: 'Chile: Vom demokratischen Übergang zum sozialen Aufstand',
        description:
          'Generationen junger Menschen haben von der Diktatur bis zur Gegenwart unter großen Opfern soziale Veränderungen vorangetrieben, um „die großen Alleen zu öffnen“. „Chile despertó“ ist das kollektive Gewissen einer Gesellschaft.'
      },
      {
        slug: 'gaza-relieving-the-minds-of-a-trapped-society',
        title: 'Gaza: Die seelische Entlastung einer gefangenen Gesellschaft',
        description:
          'Erfahrungen der Psychoanalytikerin und Psychodramatikerin Ursula Hauser im Jahr 2004 nach sechs Jahren Arbeit im Gazastreifen, in denen sie ihre Psychodrama-Methode therapeutisch einsetzte.'
      }
    ]
  },
  contact: {
    openForConversation: 'OFFEN FÜR EIN GESPRÄCH',
    heading: 'Lass uns sprechen.',
    subtitle:
      'Haben Sie ein Projekt oder eine interessante Idee? Schreiben Sie mir direkt.',
    emailLabel: 'E-Mail',
    copyEmail: 'E-Mail-Adresse kopieren',
    emailCopied: 'E-Mail-Adresse kopiert',
    emailCopyError:
      'Adresse konnte nicht kopiert werden. Bitte nutzen Sie den E-Mail-Link.',
    allLinks: 'Alle beruflichen Links ↗'
  },
  footer: {
    nextTransmission: 'NÄCHSTE NACHRICHT',
    letsTalk: 'Lass uns sprechen.',
    subtitle:
      'Software, Storytelling oder etwas dazwischen – mein Posteingang ist offen.',
    designedBy: 'Gestaltet & entwickelt von',
    builtWithNext: 'Erstellt mit Next.js'
  },
  notFound: {
    title: '404 - Seite nicht gefunden',
    message: 'Die gewünschte Seite konnte nicht gefunden werden.',
    backHome: 'Zurück zur Startseite'
  }
};
