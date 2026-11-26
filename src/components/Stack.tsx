import { myStack } from '@/constants/stack';

import { Section, SectionTitle } from './layout/Section';

export default function Stack() {
  return (
    <Section id="stack">
      <SectionTitle>Tools of the trade</SectionTitle>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {myStack.map(({ name, icon: Icon, color }) => (
          <div
            key={name}
            className="flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/40 hover:bg-muted"
          >
            <div>
              <Icon className={`inline-block text-3xl ${color}`} />
            </div>
            <div>
              <div className="font-mono text-sm text-card-foreground">{name}</div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
