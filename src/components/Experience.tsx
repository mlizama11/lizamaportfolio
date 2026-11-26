'use client';

import { useLanguage } from '@/i18n/LanguageContext';

import { Section, SectionTitle } from './layout/Section';

export default function Experience() {
  const { t } = useLanguage();

  return (
    <Section id="experience">
      <SectionTitle>{t.experience.title}</SectionTitle>
      <div className="flex flex-col gap-10">
        {t.experience.experiences.map(
          ({ company, location, period, role, responsibilities }) => (
            <div
              key={company}
              className="border-border relative flex flex-col gap-4 border-l pl-6 sm:pl-8"
            >
              <span className="bg-primary absolute top-1 -left-1.25 size-2 rounded-full" />
              <div>
                <h3 className="font-montserrat text-foreground text-xl font-semibold sm:text-2xl">
                  {company}
                </h3>
                <p className="text-muted-foreground mt-1 text-sm">{location}</p>
                <p className="text-primary mt-3 font-mono text-xs font-medium tracking-wide">
                  {role}
                </p>
                <p className="text-muted-foreground mt-1 font-mono text-[11px]">
                  {period}
                </p>
              </div>
              <ul className="text-muted-foreground flex max-w-3xl flex-col gap-2 text-sm leading-7">
                {responsibilities.map((item, index) => (
                  <li key={index} className="flex gap-3">
                    <span className="bg-accent mt-3 size-1 shrink-0 rounded-full" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )
        )}
      </div>
    </Section>
  );
}
