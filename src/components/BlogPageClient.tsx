'use client';

import { BlogPostCards } from '@/components/BlogPostCards';
import { NextLink } from '@/components/NextLink';
import type { BlogPost } from '@/contentful/blogPosts';
import { useLanguage } from '@/i18n/LanguageContext';

export function BlogPageClient({ blogPosts }: { blogPosts: BlogPost[] }) {
  const { t } = useLanguage();

  return (
    <main className="mx-auto flex w-full max-w-6xl grow flex-col gap-7">
      <NextLink variant="primary" href="/#blog" className="font-mono text-xs">
        {t.blog.backToPortfolio}
      </NextLink>
      <div className="flex flex-col gap-3">
        <p className="text-primary font-mono text-[10px] tracking-[0.2em]">
          {t.blog.journalBadge}
        </p>
        <h1 className="font-montserrat text-foreground text-4xl font-semibold tracking-tight sm:text-5xl">
          {t.blog.journalTitle}
        </h1>
        <p className="text-muted-foreground max-w-2xl text-sm leading-7 sm:text-base">
          {t.blog.journalSubtitle}
        </p>
      </div>
      <BlogPostCards blogPosts={blogPosts} />
    </main>
  );
}
