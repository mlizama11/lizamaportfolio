import { ProjectsList } from './ProjectsList';
import { Section, SectionTitle } from './layout/Section';

export default function Works() {
  return (
    <Section id="works">
      <SectionTitle>Selected work</SectionTitle>
      <p className="text-foreground/60 max-w-3xl text-sm leading-7 sm:text-base">
        A selection across product engineering, audiovisual storytelling,
        photography, and communications. Filter by discipline to find your way
        through.
      </p>
      <ProjectsList />
    </Section>
  );
}
