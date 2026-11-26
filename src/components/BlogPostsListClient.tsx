'use client';

import Image from 'next/image';

import type { BlogPost } from '@/contentful/blogPosts';
import { useLanguage } from '@/i18n/LanguageContext';
import { getBlogMetadata } from '@/lib/blogMetadata';
import { formatDate } from '@/lib/dateFormat';

import { NextLink } from './NextLink';

export function BlogPostsListClient({ blogPosts }: { blogPosts: BlogPost[] }) {
  const { t, locale } = useLanguage();

  return (
    <div className="mt-2 grid gap-4 md:grid-cols-2">
      {[...blogPosts]
        .sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        )
        .slice(0, 4)
        .map((post) => {
          const formattedDate = formatDate(post.date, locale);
          const formattedUpdatedAt = formatDate(post.updatedAt, locale);
          const { topics, readingTime } = getBlogMetadata(post);
          const translated = t.blog.articles.find(
            (article) => article.slug === post.slug
          );
          const displayTitle = translated?.title || post.title;
          const displayDescription =
            translated?.description || post.description;
          return (
            <article
              key={post.id}
              className="border-border bg-card hover:border-primary/40 flex h-full flex-col gap-4 rounded-xl border p-5 transition-colors sm:flex-row"
            >
              {post.image && (
                <Image
                  src={post.image.src}
                  alt={post.image.alt}
                  width={160}
                  height={130}
                  className="aspect-4/3 w-full shrink-0 rounded-lg object-cover sm:w-32"
                  loading="lazy"
                />
              )}
              <div className="flex flex-col gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {topics.map((topic) => (
                    <span
                      key={topic}
                      className="text-primary font-mono text-[9px]"
                    >
                      {t.blog.topics[topic]}
                    </span>
                  ))}
                </div>
                <h3 className="font-montserrat text-card-foreground text-base font-semibold">
                  {displayTitle}
                </h3>
                <div className="text-muted-foreground flex flex-wrap gap-x-2 gap-y-1 font-mono text-[9px]">
                  <span>{formattedDate}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {t.blog.updated} {formattedUpdatedAt}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {readingTime} {t.blog.minRead}
                  </span>
                </div>
                <p className="text-muted-foreground line-clamp-2 text-xs leading-6">
                  {displayDescription}
                </p>
                <div className="flex w-full items-center justify-end pt-1">
                  <NextLink
                    className="text-primary font-mono text-[10px] hover:underline"
                    href={`/blog/${post.slug}`}
                  >
                    {t.blog.readArticle}
                  </NextLink>
                </div>
              </div>
            </article>
          );
        })}
    </div>
  );
}
