'use client';

import { useLanguage } from '@/i18n/LanguageContext';

import { Section, SectionTitle } from './layout/Section';

export default function Education() {
  const { t } = useLanguage();

  return (
    <Section id="education">
      <SectionTitle>{t.education.title}</SectionTitle>
      <div className="flex flex-col gap-12">
        {t.education.items.map(
          ({ institution, degree, location, startDate, endDate, details }) => (
            <div
              key={institution}
              className="border-border flex flex-col gap-2 border-l pl-6 sm:pl-8"
            >
              <div>
                <h3 className="font-montserrat text-foreground text-xl font-semibold">
                  {institution}
                </h3>
                <p className="text-muted-foreground mt-1 text-sm">
                  {location} | {startDate} - {endDate}
                </p>
              </div>
              <div>
                <p className="text-primary mt-3 font-mono text-xs">{degree}</p>
                {details && details.length > 0 && (
                  <ul className="text-muted-foreground mt-2 flex flex-col gap-1 text-sm leading-7">
                    {details.map((item, index) => (
                      <li key={index} className="flex gap-3">
                        <span className="bg-accent mt-3 size-1 shrink-0 rounded-full" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          )
        )}
      </div>
    </Section>
  );
}
