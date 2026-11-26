import { ProjectType } from '@/types';

export type Locale = 'en' | 'es' | 'fr' | 'de';

export type LocaleInfo = {
  code: Locale;
  label: string;
  shortLabel: string;
};

export type BlogTopic =
  | 'software'
  | 'sustainability'
  | 'cultureAndSociety'
  | 'careerAndLearning'
  | 'notes';

export type ProjectTranslation = {
  id: number;
  type: ProjectType;
  title: string;
  description: string;
};

export type ExperienceTranslation = {
  company: string;
  location: string;
  period: string;
  role: string;
  responsibilities: string[];
};

export type EducationTranslation = {
  institution: string;
  degree: string;
  location: string;
  startDate: string;
  endDate: string;
  details: string[];
};

export type BlogArticleTranslation = {
  slug: string;
  title: string;
  description: string;
};

export type Translations = {
  nav: {
    home: string;
    about: string;
    works: string;
    experience: string;
    education: string;
    stack: string;
    blog: string;
    contact: string;
    menuOpen: string;
    menuClose: string;
  };
  intro: {
    badge: string;
    union: string;
    hello: string;
    name: string;
    roleTitle: string;
    bio: string;
    location: string;
    exploreProjects: string;
    downloadCv: string;
    functionalCv: string;
    creativeCv: string;
    emailLabel: string;
    copyEmail: string;
    emailCopied: string;
    emailCopyError: string;
  };
  about: {
    title: string;
    paragraph1: string;
    paragraph2: string;
    paragraph3Pre: string;
    paragraph3Post: string;
  };
  works: {
    title: string;
    subtitle: string;
    categories: Record<ProjectType | 'All', string>;
    projectsCount: string;
    builtWith: string;
    repository: string;
    liveProject: string;
    watchVideo: string;
    viewDocument: string;
    close: string;
    projects: ProjectTranslation[];
  };
  experience: {
    title: string;
    experiences: ExperienceTranslation[];
  };
  education: {
    title: string;
    items: EducationTranslation[];
  };
  stack: {
    title: string;
  };
  blog: {
    title: string;
    allArticles: string;
    subtitle: string;
    readArticle: string;
    minRead: string;
    updated: string;
    journalBadge: string;
    journalTitle: string;
    journalSubtitle: string;
    allTopics: string;
    articlesCount: string;
    topics: Record<BlogTopic, string>;
    backToPortfolio: string;
    backToAllArticles: string;
    shareArticle: string;
    shareVia: string;
    articleOriginalNotice: string;
    articles: BlogArticleTranslation[];
  };
  contact: {
    openForConversation: string;
    heading: string;
    subtitle: string;
    emailLabel: string;
    copyEmail: string;
    emailCopied: string;
    emailCopyError: string;
    allLinks: string;
  };
  footer: {
    nextTransmission: string;
    letsTalk: string;
    subtitle: string;
    designedBy: string;
    builtWithNext: string;
  };
  notFound: {
    title: string;
    message: string;
    backHome: string;
  };
};
