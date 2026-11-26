'use client';

import type { BlogPost } from '@/contentful/blogPosts';
import { useLanguage } from '@/i18n/LanguageContext';

import { BlogPostsListClient } from './BlogPostsListClient';
import { NextLink } from './NextLink';
import { Section, SectionTitle } from './layout/Section';

export function BlogSectionClient({ blogPosts }: { blogPosts: BlogPost[] }) {
  const { t } = useLanguage();

  return (
    <Section id="blog">
      <div className="flex items-center justify-between">
        <SectionTitle>{t.blog.title}</SectionTitle>
        <NextLink variant="primary" href="/blog" className="font-mono text-xs">
          {t.blog.allArticles}
        </NextLink>
      </div>
      <p className="text-foreground/60 max-w-3xl text-sm leading-7 sm:text-base">
        {t.blog.subtitle}
      </p>
      <BlogPostsListClient blogPosts={blogPosts} />
    </Section>
  );
}
