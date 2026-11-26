import { education } from '@/constants/education';
import { EducationItem } from '@/types';

import { Section, SectionTitle } from './layout/Section';

export default function Education() {
  return (
    <Section id="education">
      <SectionTitle>Education</SectionTitle>
      <div className="flex flex-col gap-12">
        {education.map(
          ({
            id,
            institution,
            degree,
            location,
            startDate,
            endDate,
            details
          }: EducationItem) => (
            <div
              key={id || institution}
              className="flex flex-col gap-2 border-l border-border pl-6 sm:pl-8"
            >
              <div>
                <h3 className="font-montserrat text-xl font-semibold text-foreground">
                  {institution}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {location} | {startDate} - {endDate}
                </p>
              </div>
              <div>
                <p className="mt-3 font-mono text-xs text-primary">
                  {degree}
                </p>
                {details && (
                  <ul className="mt-2 flex flex-col gap-1 text-sm leading-7 text-muted-foreground">
                    {details.map((item, index) => (
                      <li key={index} className="flex gap-3">
                        <span className="mt-3 size-1 shrink-0 rounded-full bg-accent" />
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
