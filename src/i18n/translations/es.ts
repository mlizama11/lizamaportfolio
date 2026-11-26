import { ProjectType } from '@/types';

import { Translations } from '../types';

export const es: Translations = {
  nav: {
    home: 'Inicio',
    about: 'Sobre mí',
    works: 'Proyectos',
    experience: 'Experiencia',
    education: 'Educación',
    stack: 'Tecnologías',
    blog: 'Blog',
    contact: 'Contacto',
    menuOpen: 'Abrir menú de navegación',
    menuClose: 'Cerrar menú de navegación'
  },
  intro: {
    badge: 'DESARROLLADOR FULL STACK',
    union: 'UNIÓN EUROPEA',
    hello: 'HOLA, SOY',
    name: 'Mauricio',
    roleTitle: 'Desarrollador Full Stack y Especialista en Comunicación',
    bio: 'Construyo productos digitales con TypeScript, React y Node.js, aportando una perspectiva de comunicador a cada interfaz e interacción.',
    location: 'Unión Europea',
    exploreProjects: 'Explorar proyectos',
    downloadCv: 'Descargar CV',
    functionalCv: 'Funcional',
    creativeCv: 'Creativo',
    emailLabel: 'Correo',
    copyEmail: 'Copiar correo electrónico',
    emailCopied: 'Dirección de correo copiada',
    emailCopyError:
      'No se pudo copiar la dirección. Usa el enlace de correo para contactarme.'
  },
  about: {
    title: 'Sobre mí',
    paragraph1:
      'Soy un Desarrollador Full Stack especializado en TypeScript, React, Node y NestJS, con experiencia profesional en desarrollo de software desde 2021. Además, como periodista profesional, poseo sólidas habilidades en comunicación. Me apasionan el desarrollo sostenible, la conservación de la naturaleza, la política y el ecoturismo.',
    paragraph2:
      'Entre finales de 2020 y 2021, completé mis estudios como Desarrollador Full Stack (stack MERN) en el Digital Career Institute (DCI) en Alemania. Desde finales de 2021 hasta mediados de 2025, trabajé en una startup llamada I Planted GmbH en Colonia. Durante este período, apliqué las habilidades adquiridas en DCI para desarrollar una aplicación de software utilizando React y Nest con una base de datos SQL. Colaboré estrechamente con un equipo talentoso para implementar ideas innovadoras, mejorar la funcionalidad de la aplicación y contribuir al desarrollo de herramientas digitales para el reporte de emisiones de CO2.',
    paragraph3Pre:
      'Actualmente, estoy perfeccionando mi nivel de alemán con el objetivo de alcanzar el nivel B2. Paralelamente, realizo cursos para potenciar mis habilidades de frontend y backend en diversas áreas, como Python, DevOps, PHP, Inteligencia Artificial, Angular y Vue en la plataforma ',
    paragraph3Post: '.'
  },
  works: {
    title: 'Proyectos destacados',
    subtitle:
      'Una selección de ingeniería de producto, narrativa audiovisual, fotografía y comunicación. Filtra por disciplina para explorarla.',
    categories: {
      All: 'Todos',
      [ProjectType.WEBDEV]: 'Desarrollo Web',
      [ProjectType.AUDIOVISUAL]: 'Audiovisual',
      [ProjectType.COMMUNICATIONS]: 'Comunicación',
      [ProjectType.PHOTOGRAPHY]: 'Fotografía'
    },
    projectsCount: 'PROYECTOS',
    builtWith: 'TECNOLOGÍAS',
    repository: 'Repositorio ↗',
    liveProject: 'Proyecto en vivo ↗',
    watchVideo: 'Ver video',
    viewDocument: 'Ver documento',
    close: 'Cerrar',
    projects: [
      {
        id: 1,
        type: ProjectType.WEBDEV,
        title: 'Sitio Web de Portafolio Personal',
        description:
          'Diseñé y construí este portafolio con Next.js y TypeScript, utilizando Contentful para gestionar el contenido editorial. La interfaz responsiva reúne mi trabajo en software, medios y comunicación en un solo lugar.'
      },
      {
        id: 2,
        type: ProjectType.WEBDEV,
        title: 'Software de CO2 Planted',
        description:
          'Contribuí al desarrollo de una plataforma de reporte de carbono que ayuda a las empresas a medir y reportar sus emisiones. Trabajé en el frontend con React y en el backend con NestJS, colaborando con un equipo multidisciplinario en mejoras continuas del producto.'
      },
      {
        id: 3,
        type: ProjectType.WEBDEV,
        title: 'Emilia Prieto',
        description:
          'Modernicé el archivo cultural de Emilia Prieto reconstruyendo su sitio original en Bootstrap con Next.js. La plataforma recopila la obra de la artista, educadora, cantante y folclorista costarricense en una colección digital accesible.'
      },
      {
        id: 4,
        type: ProjectType.WEBDEV,
        title: 'Memorial y archivo artístico de Cecilia Amighetti Prieto',
        description:
          'Creé un memorial digital bilingüe y un archivo consultable para la pintora costarricense Cecilia Amighetti Prieto. El sitio reúne su biografía, 36 obras, trayectoria, exposiciones, cobertura de prensa y audio de archivo.'
      },
      {
        id: 1,
        type: ProjectType.AUDIOVISUAL,
        title: 'Repositorio Oficial de Tratados Interamericanos de la OEA',
        description:
          'Cápsula informativa en video sobre la bóveda que resguarda los principales instrumentos jurídicos de las Américas. Los tratados y acuerdos, bilaterales o multilaterales, representan la memoria jurídica continental desde 1889 hasta la fecha.'
      },
      {
        id: 2,
        type: ProjectType.AUDIOVISUAL,
        title: 'Programa de Becas Académicas de la OEA',
        description:
          'Cápsula informativa en video destacando que las becas triplicaron sus beneficiarios entre 2005 y 2015. Se realizaron entrevistas con la bióloga Irene Guendel (Costa Rica) y la abogada Constanza Bodini (Argentina).'
      },
      {
        id: 3,
        type: ProjectType.AUDIOVISUAL,
        title: 'Misiones de Observación Electoral',
        description:
          'Mi primer proyecto audiovisual sobre uno de los programas más relevantes de la OEA. Grabado en La Paz, Bolivia, durante las elecciones generales de 2014, documentando cómo estas misiones evalúan los comicios y aportan recomendaciones.'
      },
      {
        id: 4,
        type: ProjectType.AUDIOVISUAL,
        title: 'Combate a la Violencia Política contra las Mujeres',
        description:
          'Proyecto realizado para la Comisión Interamericana de Mujeres (CIM). Grabamos entrevistas con destacadas líderes políticas del Hemisferio durante una mesa redonda en el marco del Día de la Mujer de las Américas y el Día Internacional de la Mujer.'
      },
      {
        id: 5,
        type: ProjectType.AUDIOVISUAL,
        title:
          'Participación del Secretario General en la apertura del Foro de la Sociedad Civil',
        description:
          'Nota en video sobre la participación del Secretario General de la OEA, José Miguel Insulza, en la VII Cumbre de las Américas en Ciudad de Panamá (2015). Una cobertura histórica en la que el presidente de EE. UU., Barack Obama, y el presidente de Cuba, Raúl Castro, estrecharon manos.'
      },
      {
        id: 6,
        type: ProjectType.AUDIOVISUAL,
        title: 'La Asamblea de la Modernización',
        description:
          'Proyecto audiovisual desarrollado junto al Departamento de Prensa y Comunicación de la OEA, mostrando el detrás de escena y las sesiones del 45.° Período Ordinario de Sesiones de la Asamblea General en Washington, DC. Edición realizada junto a la pasante Laura Rincón.'
      },
      {
        id: 7,
        type: ProjectType.AUDIOVISUAL,
        title: 'El Arte de Hacer Cerveza',
        description:
          'Documental institucional realizado junto a Luis Montenegro y Dayhan Céspedes como tesis de graduación en Producción Audiovisual por la Universidad Federada. Explica los procesos de elaboración artesanal frente a la industrial, destacando a Costa Rica Craft Brewing.'
      },
      {
        id: 8,
        type: ProjectType.AUDIOVISUAL,
        title: 'La Cúpula y el paso del tiempo',
        description:
          'Resumen audiovisual de la celebración por la conclusión de las obras de restauración de la cúpula del Teatro Nacional de Costa Rica (julio 2011), con proyecciones históricas, danza contemporánea, música clásica y ópera, con apoyo de España, Alemania y Holcim.'
      },
      {
        id: 1,
        type: ProjectType.PHOTOGRAPHY,
        title: 'José Luis Rodríguez Zapatero, 21 de junio de 2016',
        description:
          'Serie de fotografías captadas durante la presentación ante el Consejo Permanente de la OEA del expresidente del Gobierno de España y mediador de UNASUR, José Luis Rodríguez Zapatero, sobre el proceso de diálogo en Venezuela.'
      },
      {
        id: 2,
        type: ProjectType.PHOTOGRAPHY,
        title: 'Mesa Redonda: Hacia el cierre de Guantánamo',
        description:
          'Fotografías realizadas para la Comisión Interamericana de Derechos Humanos (CIDH) en el marco del Día Internacional de los Derechos Humanos (10 de diciembre de 2015), en un debate sobre el cierre del centro de detención en Guantánamo, Cuba.'
      },
      {
        id: 1,
        type: ProjectType.COMMUNICATIONS,
        title: 'Blog de Carlos Lizama Hernández',
        description:
          'Sitio web en WordPress creado para mi padre Carlos Lizama Hernández, experto en políticas turísticas, exdirector Nacional de Turismo de Chile (1970-1972) y director de Desarrollo del Instituto Costarricense de Turismo (1974-1988), recopilando sus publicaciones.'
      },
      {
        id: 2,
        type: ProjectType.COMMUNICATIONS,
        title: '“El Teatro es como parte de nuestra familia”',
        description:
          'Investigación y redacción de un artículo sobre el piso de madera del Foyer del Teatro Nacional de Costa Rica para la revista Proscenio (2010), documentando la historia del artista Humberto Sáenz Matas a través del testimonio de su hija.'
      },
      {
        id: 3,
        type: ProjectType.COMMUNICATIONS,
        title: '“Paisaje Corporal” de Rodolfo Stanley',
        description:
          'Reseña para el programa de mano de la exposición “Paisaje Corporal” del destacado artista costarricense Rodolfo Stanley, realizada en la Galería Enrique Echandi del Teatro Nacional de Costa Rica.'
      },
      {
        id: 4,
        type: ProjectType.COMMUNICATIONS,
        title: '“Memoria de una amiga sin rostro ni nombre”',
        description:
          'Suplemento conmemorativo para la Embajada de Chile en Costa Rica en el 195.° Aniversario de la Independencia de Chile, incluyendo una semblanza cultural sobre el encuentro del exministro de Cultura Guido Sáenz con la poeta Gabriela Mistral en 1946.'
      },
      {
        id: 5,
        type: ProjectType.COMMUNICATIONS,
        title: '“Descubriendo la historia del Teatro Nacional”',
        description:
          'Extenso comunicado de prensa sobre la recuperación por parte del Teatro Nacional de dos medallones pintados por el artista italiano Paolo Serra (1860-1900), extraviados desde 1960, con motivo de las exposiciones en la Galería Enrique Echandi.'
      }
    ]
  },
  experience: {
    title: 'Experiencia laboral',
    experiences: [
      {
        company: 'I Planted GmbH',
        location: 'Colonia, Alemania',
        period: 'Nov 2021 — Jun 2025',
        role: 'Desarrollador Full Stack',
        responsibilities: [
          'Desarrollé funcionalidades para una aplicación de reporte de CO₂ en su frontend con React y backend con NestJS, conectada a una base de datos SQL.',
          'Colaboré con equipos interdisciplinarios para optimizar la funcionalidad y entrega continua del producto.',
          'Mantuve y di soporte al sitio web en Webflow de la empresa, planted.green.',
          'Participé en iniciativas comunitarias de plantación de árboles en los alrededores de Colonia.',
          'Completé el curso “The Joy of React” de Josh W. Comeau.'
        ]
      },
      {
        company: 'Organización de los Estados Americanos (OEA)',
        location: 'Washington, DC, EE. UU.',
        period: 'May 2014 — Dic 2016',
        role: 'Oficial de Multimedia y Comunicación',
        responsibilities: [
          'Desarrollé estrategias de comunicación política y corporativa para el Departamento de Prensa y Comunicación.',
          'Produje contenido en video y fotografía para documentar y respaldar iniciativas de la OEA.',
          'Brindé cobertura y soporte en eventos políticos de alto nivel continental.'
        ]
      },
      {
        company: 'Teatro Nacional de Costa Rica',
        location: 'San José, Costa Rica',
        period: 'Oct 2008 — Dic 2011',
        role: 'Oficial de Comunicación',
        responsibilities: [
          'Lideré la comunicación corporativa y estratégica del Departamento de Promoción Cultural.',
          'Utilicé la retroalimentación del público para perfeccionar las estrategias de difusión y alcance.',
          'Redacté comunicados de prensa y elaboré material promocional para eventos, exposiciones y temporadas de teatro.'
        ]
      }
    ]
  },
  education: {
    title: 'Educación',
    items: [
      {
        institution: 'Digital Career Institute GmbH',
        degree: 'Certificado de Desarrollador Full Stack',
        location: 'Alemania',
        startDate: '2020',
        endDate: '2021',
        details: ['Formación profesional en stack MERN.']
      },
      {
        institution: 'Universidad Federada',
        degree: 'Licenciatura en Producción Audiovisual',
        location: 'Costa Rica',
        startDate: '2012',
        endDate: '2013',
        details: []
      },
      {
        institution: 'Universidad Creativa',
        degree: 'Diplomado en Motion Graphics',
        location: 'Costa Rica',
        startDate: '2007',
        endDate: '2007',
        details: []
      },
      {
        institution: 'Universidad Latina',
        degree: 'Licenciatura en Periodismo',
        location: 'Costa Rica',
        startDate: '2002',
        endDate: '2005',
        details: []
      }
    ]
  },
  stack: {
    title: 'Tecnologías y herramientas'
  },
  blog: {
    title: 'Artículos',
    allArticles: 'Todos los artículos →',
    subtitle: 'Notas sobre software, cultura y las ideas que los conectan.',
    readArticle: 'Leer artículo ↗',
    minRead: 'min de lectura',
    updated: 'Actualizado',
    journalBadge: 'EL DIARIO',
    journalTitle: 'Escritos y notas',
    journalSubtitle:
      'Ideas sobre software, cultura y el arte de unirlos. Explora por tema o disfruta de una buena lectura.',
    allTopics: 'Todos los temas',
    articlesCount: 'ARTÍCULOS',
    topics: {
      software: 'Software',
      sustainability: 'Sostenibilidad',
      cultureAndSociety: 'Cultura y sociedad',
      careerAndLearning: 'Carrera y aprendizaje',
      notes: 'Notas'
    },
    backToPortfolio: '← Volver al portafolio',
    backToAllArticles: '← Todos los artículos',
    shareArticle: 'Compartir este artículo',
    shareVia: 'Compartir por {platform}',
    articleOriginalNotice:
      'Nota: El contenido completo de este artículo fue publicado originalmente en inglés.',
    articles: [
      {
        slug: 'good-practices-in-programming',
        title:
          'La naturaleza subjetiva de las buenas prácticas de programación',
        description:
          'Adoptar buenas prácticas puede resultar abrumador para cualquier equipo tecnológico. Sin embargo, al identificar las causas de fondo, podemos fomentar equipos más motivados y productivos, priorizando prácticas que conduzcan a un código claro y consistente.'
      },
      {
        slug: 'mario-fernandez-silva-a-wall-is-the-acceptance-of-a-failed-policy',
        title:
          'Mario Fernández Silva: “Un muro es la aceptación de una política fallida”',
        description:
          'Análisis y reflexiones sobre el conflicto palestino-israelí en 2004, en el contexto de la “Guerra contra el Terror” de EE. UU., por el historiador Mario Fernández Silva (1949-2015).'
      },
      {
        slug: 'chile-from-democratic-transition-to-social-outbreak',
        title: 'Chile: De la transición democrática al estallido social',
        description:
          'Las distintas generaciones de jóvenes, desde la dictadura hasta la actualidad, construyeron con enormes sacrificios los cambios para “abrir las grandes alamedas”. El lema “Chile despertó” refleja la memoria colectiva de una sociedad cansada de un modelo injusto.'
      },
      {
        slug: 'gaza-relieving-the-minds-of-a-trapped-society',
        title: 'Gaza: Aliviando la mente de una sociedad atrapada',
        description:
          'Vivencias de la psicoanalista y psicodramatista Ursula Hauser en 2004, tras seis años de labor en Gaza, Palestina, aplicando y transmitiendo su método de psicodrama como terapia comunitaria.'
      }
    ]
  },
  contact: {
    openForConversation: 'ABIERTO A CONVERSAR',
    heading: 'Hablemos.',
    subtitle:
      '¿Tienes un proyecto o una idea interesante? Ponte en contacto directamente.',
    emailLabel: 'Correo',
    copyEmail: 'Copiar correo electrónico',
    emailCopied: 'Dirección de correo copiada',
    emailCopyError:
      'No se pudo copiar la dirección. Usa el enlace de correo para contactarme.',
    allLinks: 'Todos los enlaces profesionales ↗'
  },
  footer: {
    nextTransmission: 'PRÓXIMA TRANSMISIÓN',
    letsTalk: 'Hablemos.',
    subtitle: 'Software, narrativa o algo en el medio: mi buzón está abierto.',
    designedBy: 'Diseñado y desarrollado por',
    builtWithNext: 'Creado con Next.js'
  },
  notFound: {
    title: '404 - Página no encontrada',
    message: 'El recurso solicitado no se pudo encontrar.',
    backHome: 'Volver al Inicio'
  }
};
