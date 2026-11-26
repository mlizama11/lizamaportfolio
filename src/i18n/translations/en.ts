import { ProjectType } from '@/types';

import { Translations } from '../types';

export const en: Translations = {
  nav: {
    home: 'Intro',
    about: 'About',
    works: 'Works',
    experience: 'Experience',
    education: 'Education',
    stack: 'Stack',
    blog: 'Blog',
    contact: 'Contact',
    menuOpen: 'Open navigation menu',
    menuClose: 'Close navigation menu'
  },
  intro: {
    badge: 'FULL STACK DEVELOPER',
    union: 'EUROPEAN UNION',
    hello: "HELLO, I'M",
    name: 'Mauricio',
    roleTitle: 'Full Stack Developer & Communications Specialist',
    bio: "I build thoughtful digital products with TypeScript, React, and Node.js—bringing a communicator's perspective to every interface and interaction.",
    location: 'European Union',
    exploreProjects: 'Explore projects',
    downloadCv: 'Download CV',
    functionalCv: 'Functional',
    creativeCv: 'Creative',
    emailLabel: 'Email',
    copyEmail: 'Copy email address',
    emailCopied: 'Email address copied',
    emailCopyError:
      'Could not copy the address. Use the email link to contact me.'
  },
  about: {
    title: 'About Me',
    paragraph1:
      'I am a Full Stack Developer skilled in TypeScript, React, Node, and NestJS, with professional experience in software development since 2021. Also, as a professional journalist, I have strong skills in communications. I’m passionate about sustainable development, nature conservation, politics, and ecotourism.',
    paragraph2:
      'Between late 2020 and 2021, I completed my studies as a Full Stack Developer (MERN stack) at the Digital Career Institute (DCI) in Germany. From late 2021 to mid-2025, I worked at a startup called I Planted GmbH in Cologne. During this period, I applied the skills I acquired at DCI to develop a software application utilizing React and Nest with a SQL database. I collaborated closely with a talented team to implement innovative ideas, enhance the application’s functionality, and contribute to the development of digital tools for CO2 emissions reporting.',
    paragraph3Pre:
      'Currently, I am pursuing German language proficiency with the objective of attaining the B2 level. Concurrently, I am enrolled in courses aimed at enhancing my frontend and backend skills in various domains, including Python, DevOps, PHP, Artificial Intelligence, Angular, and Vue. These courses are on the platform ',
    paragraph3Post: '.'
  },
  works: {
    title: 'Selected work',
    subtitle:
      'A selection across product engineering, audiovisual storytelling, photography, and communications. Filter by discipline to find your way through.',
    categories: {
      All: 'All work',
      [ProjectType.WEBDEV]: 'Web Development',
      [ProjectType.AUDIOVISUAL]: 'Audiovisual',
      [ProjectType.COMMUNICATIONS]: 'Communications',
      [ProjectType.PHOTOGRAPHY]: 'Photography'
    },
    projectsCount: 'PROJECTS',
    builtWith: 'BUILT WITH',
    repository: 'Repository ↗',
    liveProject: 'Live project ↗',
    watchVideo: 'Watch video',
    viewDocument: 'View document',
    close: 'Close',
    projects: [
      {
        id: 1,
        type: ProjectType.WEBDEV,
        title: 'Personal Portfolio Website',
        description:
          'Designed and built this portfolio with Next.js and TypeScript, using Contentful to manage editorial content. The responsive interface brings my software, media, and communications work together in one place.'
      },
      {
        id: 2,
        type: ProjectType.WEBDEV,
        title: 'Planted CO2 Software',
        description:
          'Contributed to a carbon-reporting product that helps businesses track and report emissions. Built across the React frontend and NestJS backend, working with a cross-functional team to deliver product improvements.'
      },
      {
        id: 3,
        type: ProjectType.WEBDEV,
        title: 'Emilia Prieto',
        description:
          'Modernized the Emilia Prieto cultural archive by rebuilding its original Bootstrap site in Next.js. The platform brings together the Costa Rican artist, educator, singer, and folklore scholar’s work in a focused digital collection.'
      },
      {
        id: 4,
        type: ProjectType.WEBDEV,
        title: 'Cecilia Amighetti Prieto Memorial & Archive',
        description:
          'Built a bilingual, searchable digital memorial and archive for Costa Rican painter Cecilia Amighetti Prieto. The site brings together her biography, 36 artworks, career timeline, exhibitions, press coverage, and archival audio.'
      },
      {
        id: 1,
        type: ProjectType.AUDIOVISUAL,
        title: 'OAS Official Repository of Inter-American Treaties',
        description:
          'Small video news capsule about the vault that safeguards the main legal instruments of the Americas. The treaties and agreements, either bilateral or multilateral, contained in the safe are key tools in international diplomacy and conflict resolution. They represent the legal memory of the Americas from 1889 until today.'
      },
      {
        id: 2,
        type: ProjectType.AUDIOVISUAL,
        title: 'OAS Academic Scholarship Program',
        description:
          'Small video news capsule highlighting that the scholarships tripled their beneficiaries from 2005 to 2015. Two interviews were conducted: One with biologist, Irene Guendel, Costa Rica, and other with the lawyer, Constanza Bodini, Argentina.'
      },
      {
        id: 3,
        type: ProjectType.AUDIOVISUAL,
        title: 'The Electoral Observation Missions',
        description:
          'My first audiovisual project about one of the most important and efficient programs of the OAS. It was recorded in La Paz, Bolivia, during the 2014 general elections. These missions are a cooperation instrument that evaluate the whole electoral processes and offer recommendations for the countries of the Americas.'
      },
      {
        id: 4,
        type: ProjectType.AUDIOVISUAL,
        title: 'Combating Political Violence against Women',
        description:
          'Project made for the Inter-American Commission of Women (CIM). We recorded interviews with outstanding feminine political personalities of the Hemisphere during a roundtable debate in the celebration of Women’s Day of the Americas (February 18) and the International Day of Women (March 8).'
      },
      {
        id: 5,
        type: ProjectType.AUDIOVISUAL,
        title:
          'Participation of the Secretary General in the opening of the Forum of Civil Society',
        description:
          'Video news about the participation of the OAS Secretary General José Miguel Insulza in the activities of the Seventh Summit of the Americas, held in Panama City, Panama, on April 8, 2015. It was a valuable experience to cover activities in such ahistorical event where the President of the United States, Barack Obama, and the President of Cuba, Raúl Castro, shook hands.'
      },
      {
        id: 6,
        type: ProjectType.AUDIOVISUAL,
        title: 'The Assembly of Modernization',
        description:
          'Audiovisual project created with help of the entire OAS Press and Communications Department. It was designed to show the backstage as well as the main meetings of the 45th Regular Session of the General Assembly (June 2015), which took place in Washington, DC, United States. The edition process was done between the intern Laura Rincón and myself.'
      },
      {
        id: 7,
        type: ProjectType.AUDIOVISUAL,
        title: 'The Art of Making Beer',
        description:
          'It is an institutional documentary made with my colleagues Luis Montenegro and Dayhan Céspedes. It was our final thesis project to obtain our degree in Audiovisual Production from the Federated University. Our project explains the craft beer manufacturing processes and their differences from industrial beer. Costa Rica Craft Brewing are the pioneers of the craft beer movement in the country. The documentary has so far recorded 12,830 views on YouTube, a significant achievement for us.'
      },
      {
        id: 8,
        type: ProjectType.AUDIOVISUAL,
        title: 'The Dome and the passage of time',
        description:
          'This audiovisual project with basic edition was a summary of the celebration of the end of the dome’s restauration works (July 2011). The audience was amused by the projections of historic images and animations as well as the presentation of contemporary dance, classical music and opera. The restauration received economic support of the governments of Spain and Germany, Holcim Costa Rica and the Friends of the National Theater Foundation.'
      },
      {
        id: 1,
        type: ProjectType.PHOTOGRAPHY,
        title: 'José Luis Rodríguez Zapatero, on June 21, 2016',
        description:
          'A set of photographs taken during the presentation on the Permanent Council of the OAS of the former president of the government of Spain and mediator designed by the Union of South American Nations (UNASUR), José Luis Rodríguez Zapatero, on June 21, 2016. At the occasion, he presented his vision of the dialogue process in the conflict between the government of the Bolivarian Republic of Venezuela and the opposition. To see the full photo gallery on the OAS Flickr, just click on the Visit Website button.'
      },
      {
        id: 2,
        type: ProjectType.PHOTOGRAPHY,
        title: 'Roundtable Towards the closure of Guantánamo',
        description:
          'Photographs taken for the Inter-American Commission on Human Rights (IACHR), in the framework of the Human Rights International Day, on December 10, 2015. The Roundtable Towards the closure of Guantánamo , gathered panelists who discussed the need to shutdown the controversial US detention center in Guantánamo, Cuba. To see the full photo gallery on the IACHR’s Flickr, just click on the Visit Website button.'
      },
      {
        id: 1,
        type: ProjectType.COMMUNICATIONS,
        title: 'Carlos Lizama Hernández Blog',
        description:
          'A worpress blog website created for my father Carlos Lizama Hernández, an expert in tourism policy. He was the National Director of Tourism of the Republic of Chile (1970-1972), during the government of Salvador Allende, and later, during his exile in Costa Rica, he held the position of Director of Development, Resources and Tourist Services of the Costa Rican Tourism Institute (1974-1988). In this blog, we collected many of his writings that were published in various media.'
      },
      {
        id: 2,
        type: ProjectType.COMMUNICATIONS,
        title: '“The Theater is like part of our family”',
        description:
          'Investigation and writing of an article about the wooden floor of the Foyer of the National Theater of Costa Rica. Several other articles were published under my supervision in the Proscenio Magazine, a single edition publication in 2010. The objective was to keep alive the historical memory of the Theater and record the visit of Mrs. María del Carmen Sáenz Meza, daughter of the artist in charge of working on the wooden floor of the Foyer, Mr. Humberto Sáenz Matas. He was unable to finish the job due to the Costa Rican Civil War of 1948.'
      },
      {
        id: 3,
        type: ProjectType.COMMUNICATIONS,
        title: '“Body Landscape” by Rodolfo Stanley',
        description:
          'Review for the hand program of the exposition “Body Landscape” of the Costa Rican artist Rodolfo Stanley. The exhibition was held at the Cafe of the National Theater from June to July: “When you enter in the workshop of the painter Rodolfo Stanley (1950), it is like to enter in a world that will inevitably leave you amazed. In his paintings you will discover, the craftiness and cleverness, of an artist who explores with his strokes and colors, the most controversial subjects of the Costa Rican society.”'
      },
      {
        id: 4,
        type: ProjectType.COMMUNICATIONS,
        title: '“Memory of an Unknown and Faceless Friend”',
        description:
          'Supplement made for the Chilean Embassy in Costa Rica, for the celebration of the 195th Anniversary of the National Independence of Chile. Two articles were written for this supplement: The Revolution towards Digital Government and Memory of an Unknown and Faceless Friend. The latter was a cultural piece about the remembrance of the Minister of Culture, Guido Sáenz, on his encounter with the famous Chilean poet Gabriela Mistral in 1946.'
      },
      {
        id: 5,
        type: ProjectType.COMMUNICATIONS,
        title: '“Discovering the history of the National Theatre”',
        description:
          'This was an extensive press release to report on the recovery by the National Theater of two medallion paintings by Italian artist Paolo Serra (1860-1900), which disappeared after 1960. The National Theater administration organized two exhibitions at the Enrique Echandi Gallery: Medallions of Paolo Serra: Il retorno and The secrets of its history: National Theater 1897-2010.'
      }
    ]
  },
  experience: {
    title: 'Work experience',
    experiences: [
      {
        company: 'I Planted GmbH',
        location: 'Cologne, Germany',
        period: 'Nov 2021 — Jun 2025',
        role: 'Full Stack Developer',
        responsibilities: [
          'Built features for a CO₂ reporting application across its React frontend and NestJS backend, backed by a SQL database.',
          'Partnered with cross-functional teammates to improve product functionality and delivery.',
          'Maintained and supported the company’s Webflow website, planted.green.',
          'Took part in local tree-planting initiatives around Cologne.',
          'Completed Josh W. Comeau’s “The Joy of React” course.'
        ]
      },
      {
        company: 'Organization of American States (OAS)',
        location: 'Washington, DC, USA',
        period: 'May 2014 — Dec 2016',
        role: 'Multimedia and Communications Officer',
        responsibilities: [
          'Developed strategic, political, and corporate communications for the Press and Communications Department.',
          'Produced video and photography content to document and support OAS initiatives.',
          'Covered and supported high-level political events.'
        ]
      },
      {
        company: 'National Theatre of Costa Rica',
        location: 'San José, Costa Rica',
        period: 'Oct 2008 — Dec 2011',
        role: 'Communications Officer',
        responsibilities: [
          'Led corporate and strategic communications for the Cultural Promotion Department.',
          'Used audience feedback to refine promotional strategy and outreach.',
          'Wrote press releases and created marketing materials for events, exhibitions, and theatre programs.'
        ]
      }
    ]
  },
  education: {
    title: 'Education',
    items: [
      {
        institution: 'Digital Career Institute GmbH',
        degree: 'Full Stack Developer Certificate',
        location: 'Germany',
        startDate: '2020',
        endDate: '2021',
        details: ['Professional training in MERN stack.']
      },
      {
        institution: 'Federated University',
        degree: 'Bachelor in Audiovisual Production',
        location: 'Costa Rica',
        startDate: '2012',
        endDate: '2013',
        details: []
      },
      {
        institution: 'Creativity University',
        degree: 'Diploma in Motion Graphics',
        location: 'Costa Rica',
        startDate: '2007',
        endDate: '2007',
        details: []
      },
      {
        institution: 'Latina University',
        degree: 'Bachelor in Journalism',
        location: 'Costa Rica',
        startDate: '2002',
        endDate: '2005',
        details: []
      }
    ]
  },
  stack: {
    title: 'Tools of the trade'
  },
  blog: {
    title: 'Writing',
    allArticles: 'All articles →',
    subtitle: 'Notes on software, culture, and the ideas that connect them.',
    readArticle: 'Read article ↗',
    minRead: 'min read',
    updated: 'Updated',
    journalBadge: 'THE JOURNAL',
    journalTitle: 'Writing & notes',
    journalSubtitle:
      'Ideas on software, culture, and the work of bringing them together. Browse by topic or settle into a good read.',
    allTopics: 'All topics',
    articlesCount: 'ARTICLES',
    topics: {
      software: 'Software',
      sustainability: 'Sustainability',
      cultureAndSociety: 'Culture & Society',
      careerAndLearning: 'Career & Learning',
      notes: 'Notes'
    },
    backToPortfolio: '← Back to portfolio',
    backToAllArticles: '← All articles',
    shareArticle: 'Share this article',
    shareVia: 'Share via {platform}',
    articleOriginalNotice:
      'The full article is presented in its original publication language: English.',
    articles: [
      {
        slug: 'good-practices-in-programming',
        title: 'The subjective nature of good programming practices',
        description:
          'Adopting best practices can be overwhelming for any technology team. However, by identifying the underlying causes of these challenges, we can cultivate happier and more productive teams. Ultimately, our goal should be to prioritize practices that foster happiness, leading to consistent and clear code development.'
      },
      {
        slug: 'mario-fernandez-silva-a-wall-is-the-acceptance-of-a-failed-policy',
        title:
          'Mario Fernández Silva: “A wall is the acceptance of a failed policy”',
        description:
          'Analysis and thoughts on the Israeli-Palestinian conflict in 2004, in the context of the US-led “War on Terror”, by historian Mario Fernández Silva (1949-2015).'
      },
      {
        slug: 'chile-from-democratic-transition-to-social-outbreak',
        title: 'Chile: From Democratic Transition to Social Outbreak',
        description:
          'The different generations of young people, from the dictatorship to the present day, have built with enormous sacrifices the social changes towards the path of “opening the great avenues,” as foretold Salvador Allende in his last speech at the Moneda presidential palace in September 11, 1973. The motto “Chile woke up” is the memory and collective conscience of a society weary of an unjust model.'
      },
      {
        slug: 'gaza-relieving-the-minds-of-a-trapped-society',
        title: 'Gaza: Relieving the minds of a trapped society',
        description:
          'Experiences of the psychoanalyst and psychodramatist Ursula Hauser in 2004, after six years of work in Gaza, Palestine. She applied and taught her psychodrama method as therapy for the people.'
      }
    ]
  },
  contact: {
    openForConversation: 'OPEN FOR A CONVERSATION',
    heading: "Let's talk.",
    subtitle: 'Have a project or an interesting idea? Get in touch directly.',
    emailLabel: 'Email',
    copyEmail: 'Copy email address',
    emailCopied: 'Email address copied',
    emailCopyError:
      'Could not copy the address. Use the email link to contact me.',
    allLinks: 'All professional links ↗'
  },
  footer: {
    nextTransmission: 'NEXT TRANSMISSION',
    letsTalk: "Let's talk.",
    subtitle:
      'Software, storytelling, or something in between—my inbox is open.',
    designedBy: 'Designed & built by',
    builtWithNext: 'Built with Next.js'
  },
  notFound: {
    title: '404 - Page Not Found',
    message: 'The requested resource could not be found.',
    backHome: 'Go back to Home'
  }
};
