import { ProjectType, Works } from '@/types';

// Projects Data
export const works: Works[] = [
  {
    id: 1,
    type: ProjectType.WEBDEV,
    projects: [
      {
        id: 1,
        title: 'Personal Portfolio Website',
        description:
          'Designed and built this portfolio with Next.js and TypeScript, using Contentful to manage editorial content. The responsive interface brings my software, media, and communications work together in one place.',
        img: '/assets/mlportfolio.jpg',
        techStack: [
          { title: 'TypeScript', logo: 'typescript' },
          { title: 'Next.js', logo: 'next.js' },
          { title: 'React', logo: 'react' },
          { title: 'Tailwind CSS', logo: 'tailwindcss' },
          { title: 'Shadcn', logo: 'shadcnui' },
          { title: 'Radix UI', logo: 'radixui' },
          { title: 'Motion', logo: 'framer' },
          { title: 'Contentful', logo: 'contentful' }
        ],
        link: 'https://www.mlizama.eu/',
        sourceCode: 'https://github.com/mlizama11/lizamaportfolio'
      },
      {
        id: 2,
        title: 'Planted CO2 Software',
        description:
          'Contributed to a carbon-reporting product that helps businesses track and report emissions. Built across the React frontend and NestJS backend, working with a cross-functional team to deliver product improvements.',
        img: '/assets/plantedgreen.jpg',
        techStack: [
          { title: 'TypeScript', logo: 'typescript' },
          { title: 'Next.js', logo: 'next.js' },
          { title: 'React', logo: 'react' },
          { title: 'Tailwind CSS', logo: 'tailwindcss' },
          { title: 'Shadcn', logo: 'shadcnui' },
          { title: 'Radix UI', logo: 'radixui' },
          { title: 'Auth0', logo: 'auth0' },
          { title: 'NestJS', logo: 'nestjs' },
          { title: 'Prisma', logo: 'prisma' },
          { title: 'MySQL', logo: 'mysql' }
        ],
        link: 'https://planted.green/preise'
      },
      {
        id: 3,
        title: 'Emilia Prieto',
        description:
          'Modernized the Emilia Prieto cultural archive by rebuilding its original Bootstrap site in Next.js. The platform brings together the Costa Rican artist, educator, singer, and folklore scholar’s work in a focused digital collection.',
        img: '/assets/emiliaprietowebsite.jpg',
        techStack: [
          { title: 'TypeScript', logo: 'typescript' },
          { title: 'Next.js', logo: 'next.js' },
          { title: 'React', logo: 'react' },
          { title: 'Tailwind CSS', logo: 'tailwindcss' },
          { title: 'Shadcn', logo: 'shadcnui' },
          { title: 'Radix UI', logo: 'radixui' },
          { title: 'Motion', logo: 'framer' },
          { title: 'MDX', logo: 'markdown' }
        ],
        link: 'https://emiliaprieto.com/'
      },
      {
        id: 4,
        title: 'Cecilia Amighetti Prieto Memorial & Archive',
        description:
          'Built a bilingual, searchable digital memorial and archive for Costa Rican painter Cecilia Amighetti Prieto. The site brings together her biography, 36 artworks, career timeline, exhibitions, press coverage, and archival audio.',
        img: '/assets/ceciliaamighetti.webp',
        techStack: [
          { title: 'React', logo: 'react' },
          { title: 'TypeScript', logo: 'typescript' },
          { title: 'Vite', logo: 'vite' },
          { title: 'Tailwind CSS', logo: 'tailwindcss' },
          { title: 'Radix UI', logo: 'radixui' },
          { title: 'Motion', logo: 'framer' },
          { title: 'Lucide React', logo: 'lucide' },
          { title: 'React Share', logo: 'react-share' },
          { title: 'Antigravity', logo: 'antigravity' },
          { title: 'GitHub Copilot', logo: 'githubcopilot' },
          { title: 'OpenAI Codex', logo: 'openai' }
        ],
        link: 'https://www.ceciliaamighetti.com/',
        sourceCode: 'https://github.com/mlizama11/ceciliaamighetti'
      }
    ]
  },
  {
    id: 2,
    type: ProjectType.AUDIOVISUAL,
    projects: [
      {
        id: 1,
        title: 'OAS Official Repository of Inter-American',
        description:
          'Small video news capsule about the vault that safeguards the main legal instruments of the Americas. The treaties and agreements, either bilateral or multilateral, contained in the safe are key tools in international diplomacy and conflict resolution. They represent the legal memory of the Americas from 1889 until today.',
        img: '/assets/oasinteramericantreaties.jpg',
        link: 'https://player.vimeo.com/video/247341360?h=25d69368d5'
      },
      {
        id: 2,
        title: 'OAS Academic Scholarship Program',
        description:
          'Small video news capsule highlighting that the scholarships tripled their beneficiaries from 2005 to 2015. Two interviews were conducted: One with biologist, Irene Guendel, Costa Rica, and other with the lawyer, Constanza Bodini, Argentina.',
        img: '/assets/oasscholarships.jpg',
        link: 'https://player.vimeo.com/video/247501858?h=3527b9da24'
      },
      {
        id: 3,
        title: 'The Electoral Observation Missions',
        description:
          'My first audiovisual project about one of the most important and efficient programs of the OAS. It was recorded in La Paz, Bolivia, during the 2014 general elections. These missions are a cooperation instrument that evaluate the whole electoral processes and offer recommendations for the countries of the Americas.',
        img: '/assets/oaseombolivia.jpg',
        link: 'https://player.vimeo.com/video/247500556?h=99a3c3414f'
      },
      {
        id: 4,
        title: 'Combating Political Violence against Women',
        description:
          'Project made for the Inter-American Commission of Women (CIM). We recorded interviews with outstanding feminine political personalities of the Hemisphere during a roundtable debate in the celebration of Women’s Day of the Americas (February 18) and the International Day of Women (March 8).',
        img: '/assets/oaspoliticalviolencewomen.jpg',
        link: 'https://player.vimeo.com/video/247500555?h=59ffbcd0ba'
      },
      {
        id: 5,
        title:
          'Participation of the Secretary General in the opening of the Forum of Civil Society',
        description:
          'Video news about the participation of the OAS Secretary General José Miguel Insulza in the activities of the Seventh Summit of the Americas, held in Panama City, Panama, on April 8, 2015. It was a valuable experience to cover activities in such ahistorical event where the President of the United States, Barack Obama, and the President of Cuba, Raúl Castro, shook hands.',
        img: '/assets/summitamericaspanama.jpg',
        link: 'https://player.vimeo.com/video/248659451?h=e8e5900ab6'
      },
      {
        id: 6,
        title: 'The Assembly of Modernization',
        description:
          'Audiovisual project created with help of the entire OAS Press and Communications Department. It was designed to show the backstage as well as the main meetings of the 45th Regular Session of the General Assembly (June 2015), which took place in Washington, DC, United States. The edition process was done between the intern Laura Rincón and myself. ',
        img: '/assets/oaschange.jpg',
        link: 'https://player.vimeo.com/video/248660372?h=4dff85db28'
      },
      {
        id: 7,
        title: 'The Art of Making Beer',
        description:
          'It is an institutional documentary made with my colleagues Luis Montenegro and Dayhan Céspedes. It was our final thesis project to obtain our degree in Audiovisual Production from the Federated University. Our project explains the craft beer manufacturing processes and their differences from industrial beer. Costa Rica Craft Brewing are the pioneers of the craft beer movement in the country. The documentary has so far recorded 12,830 views on YouTube, a significant achievement for us.',
        img: '/assets/craftbeercrcbco.jpg',
        link: 'https://www.youtube.com/embed/gWEbKtsgoN4?si=S2Xm9s1Srr0XgKlv'
      },
      {
        id: 8,
        title: 'The Dome and the passage of time',
        description:
          'This audiovisual project with basic edition was a summary of the celebration of the end of the dome’s restauration works (July 2011). The audience was amused by the projections of historic images and animations as well as the presentation of contemporary dance, classical music and opera. The restauration received economic support of the governments of Spain and Germany, Holcim Costa Rica and the Friends of the National Theater Foundation.',
        img: '/assets/thedomenationaltheatrecr.jpg',
        link: 'https://www.youtube.com/embed/4Ex_tJW4Yc8?si=TvLf2K5x7nV7cPcv'
      }
    ]
  },
  {
    id: 3,
    type: ProjectType.PHOTOGRAPHY,
    projects: [
      {
        id: 1,
        title: ' José Luis Rodríguez Zapatero, on June 21, 2016',
        description:
          'A set of photographs taken during the presentation on the Permanent Council of the OAS of the former president of the government of Spain and mediator designed by the Union of South American Nations (UNASUR), José Luis Rodríguez Zapatero, on June 21, 2016. At the occasion, he presented his vision of the dialogue process in the conflict between the government of the Bolivarian Republic of Venezuela and the opposition. To see the full photo gallery on the OAS Flickr, just click on the Visit Website button.',
        img: '/assets/zapaterooea.jpg',
        link: 'https://www.flickr.com/photos/oasoea/albums/72157670069574925/'
      },
      {
        id: 2,
        title: 'Roundtable Towards the closure of Guantánamo',
        description:
          'Photographs taken for the Inter-American Commission on Human Rights (IACHR), in the framework of the Human Rights International Day, on December 10, 2015. The Roundtable Towards the closure of Guantánamo , gathered panelists who discussed the need to shutdown the controversial US detention center in Guantánamo, Cuba. To see the full photo gallery on the IACHR’s Flickr,  just click on the Visit Website button.',
        img: '/assets/guantanamocidh.jpg',
        link: 'https://www.flickr.com/photos/cidh/albums/72157661548742789/'
      }
    ]
  },
  {
    id: 4,
    type: ProjectType.COMMUNICATIONS,
    projects: [
      {
        id: 1,
        title: 'Carlos Lizama Hernández Blog',
        description:
          'A worpress blog website created for my father Carlos Lizama Hernández, an expert in tourism policy. He was the National Director of Tourism of the Republic of Chile (1970-1972), during the government of Salvador Allende, and later, during his exile in Costa Rica, he held the position of Director of Development, Resources and Tourist Services of the Costa Rican Tourism Institute (1974-1988). In this blog, we collected many of his writings that were published in various media.',
        img: '/assets/carloslizamablog.jpg',
        link: 'https://www.carloslizama.com/'
      },
      {
        id: 2,
        title: `“The Theater is like part of our family”`,
        description:
          'Investigation and writing of an article about the wooden floor of the Foyer of the National Theater of Costa Rica. Several other articles were published under my supervision in the Proscenio Magazine, a single edition publication in 2010. The objective was to keep alive the historical memory of the Theater and record the visit of Mrs. María del Carmen Sáenz Meza, daughter of the artist in charge of working on the wooden floor of the Foyer, Mr. Humberto Sáenz Matas. He was unable to finish the job due to the Costa Rican Civil War of 1948.',
        img: '/assets/proscenio.jpg',
        link: '/assets/proscenio.pdf'
      },
      {
        id: 3,
        title: `“Body Landscape” by Rodolfo Stanley`,
        description:
          'Review for the hand program of the exposition “Body Landscape” of the Costa Rican artist Rodolfo Stanley. The exhibition was held at the Cafe of the National Theater from June to July: “When you enter in the workshop of the painter Rodolfo Stanley (1950), it is like to enter in a world that will inevitably leave you amazed. In his paintings you will discover, the craftiness and cleverness, of an artist who explores with his strokes and colors, the most controversial subjects of the Costa Rican society.”',
        img: '/assets/paisajecorporal.jpg',
        link: '/assets/rodolfostanleyprograma.pdf'
      },
      {
        id: 4,
        title: '“Memory of an Unknown and Faceless Friend”',
        description:
          'Supplement made for the Chilean Embassy in Costa Rica, for the celebration of the 195th Anniversary of the National Independence of Chile. Two articles were written for this supplement: The Revolution towards Digital Government and Memory of an Unknown and Faceless Friend. The latter was a cultural piece about the remembrance of the Minister of Culture, Guido Sáenz, on his encounter with the famous Chilean poet Gabriela Mistral in 1946.',
        img: '/assets/chile.jpg',
        link: '/assets/gabrielmistralguidosaenz.pdf'
      },
      {
        id: 5,
        title: '“Discovering the history of the National Theatre”',
        description:
          'This was an extensive press release to report on the recovery by the National Theater of two medallion paintings by Italian artist Paolo Serra (1860-1900), which disappeared after 1960. The National Theater administration organized two exhibitions at the Enrique Echandi Gallery: Medallions of Paolo Serra: Il retorno and The secrets of its history: National Theater 1897-2010. ',
        img: '/assets/medallones.jpg',
        link: '/assets/exposicionhistoriateatronacional.pdf'
      }
    ]
  }
];
