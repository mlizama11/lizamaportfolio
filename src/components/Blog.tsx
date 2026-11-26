import { BlogPostsList } from './BlogPostsList';
import { NextLink } from './NextLink';
import { Section, SectionTitle } from './layout/Section';

export default function Blog() {
  return (
    <Section id="blog">
      <div className="flex items-center justify-between">
        <SectionTitle>Writing</SectionTitle>
        <NextLink variant="primary" href="/blog" className="font-mono text-xs">
          All articles →
        </NextLink>
      </div>
      <p className="text-foreground/60 max-w-3xl text-sm leading-7 sm:text-base">
        Notes on software, culture, and the ideas that connect them.
      </p>
      <BlogPostsList />
    </Section>
  );
}
