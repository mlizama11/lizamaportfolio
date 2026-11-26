import { Experience } from '@/types';

// Experience Data
export const experiences: Experience[] = [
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
];
