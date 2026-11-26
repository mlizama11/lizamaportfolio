'use client';

import { myStack } from '@/constants/stack';
import { useLanguage } from '@/i18n/LanguageContext';

import { Section, SectionTitle } from './layout/Section';

export default function Stack() {
  const { t } = useLanguage();

  return (
    <Section id="stack">
      <SectionTitle>{t.stack.title}</SectionTitle>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {myStack.map(({ name, icon: Icon, color }) => (
          <div
            key={name}
            className="border-border bg-card hover:border-primary/40 hover:bg-muted flex items-center gap-4 rounded-xl border p-4 transition-colors"
          >
            <div>
              <Icon className={`inline-block text-3xl ${color}`} />
            </div>
            <div>
              <div className="text-card-foreground font-mono text-sm">
                {name}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
