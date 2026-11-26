'use client';

import { useLanguage } from '@/i18n/LanguageContext';

import { Section, SectionTitle } from './layout/Section';

export default function About() {
  const { t } = useLanguage();

  return (
    <Section id="about">
      <SectionTitle className="text-3xl font-bold">
        {t.about.title}
      </SectionTitle>
      <p className="text-foreground/70 max-w-3xl text-sm leading-8 sm:text-base">
        {t.about.paragraph1}
      </p>
      <p className="text-foreground/70 max-w-3xl text-sm leading-8 sm:text-base">
        {t.about.paragraph2}
      </p>
      <p className="text-foreground/70 max-w-3xl text-sm leading-8 sm:text-base">
        {t.about.paragraph3Pre}
        <a
          className="underline"
          target="_blank"
          rel="noreferrer"
          href="https://master.dev/"
        >
          master.dev
        </a>
        {t.about.paragraph3Post}
      </p>
    </Section>
  );
}
