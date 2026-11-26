'use client';

import { useLanguage } from '@/i18n/LanguageContext';

import { ProjectsList } from './ProjectsList';
import { Section, SectionTitle } from './layout/Section';

export default function Works() {
  const { t } = useLanguage();

  return (
    <Section id="works">
      <SectionTitle>{t.works.title}</SectionTitle>
      <p className="text-foreground/60 max-w-3xl text-sm leading-7 sm:text-base">
        {t.works.subtitle}
      </p>
      <ProjectsList />
    </Section>
  );
}
