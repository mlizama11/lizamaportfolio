'use client';

import Image from 'next/image';

import RichText from '@/contentful/RichText';
import { RichTextCarousel } from '@/contentful/RichTextCarousel';
import type { BlogPost } from '@/contentful/blogPosts';
import { useLanguage } from '@/i18n/LanguageContext';
import { getBlogMetadata } from '@/lib/blogMetadata';
import { formatDate } from '@/lib/dateFormat';

import {
  ArticleLanguageNotice,
  BlogBackLink,
  BlogReadingTime,
  BlogShareSection
} from './BlogPostArticleClient';

type BlogPostReaderProps = {
  post: BlogPost;
  siteUrl: string;
};

export function BlogPostReader({ post, siteUrl }: BlogPostReaderProps) {
  const { locale, t } = useLanguage();
  const localizedPreview = t.blog.articles.find(
    (article) => article.slug === post.slug
  );

  const blogPostDate = formatDate(post.date, locale);
  const { readingTime, topics } = getBlogMetadata(post);

  return (
    <main className="mx-auto flex w-full max-w-4xl grow flex-col gap-7">
      <BlogBackLink />
      <article className="flex flex-col">
        {post.image && (
          <>
            <div className="border-border h-64 w-full overflow-hidden rounded-xl border sm:h-104">
              <Image
                src={post.image.src}
                width={post.image.width}
                height={post.image.height}
                className="h-full w-full object-cover object-[80%_40%]"
                alt={post.image.alt}
                priority
              />
            </div>
            <div className="text-muted-foreground mt-2 text-xs leading-5">
              {post.image.alt}
            </div>
          </>
        )}

        <header className="mx-auto my-8 flex w-full max-w-3xl flex-col gap-5">
          <div className="flex flex-wrap gap-2">
            {topics.map((topic) => (
              <span
                key={topic}
                className="border-border bg-secondary text-secondary-foreground rounded-full border px-3 py-1 font-mono text-[10px]"
              >
                {t.blog.topics[topic]}
              </span>
            ))}
          </div>

          <h1 className="font-montserrat text-foreground text-3xl leading-tight font-semibold tracking-tight sm:text-5xl">
            {post.title}
          </h1>

          <p className="text-muted-foreground text-base leading-7">
            {post.description}
          </p>

          <BlogReadingTime minutes={readingTime} date={blogPostDate} />
        </header>

        <ArticleLanguageNotice />

        <div className="mx-auto w-full max-w-3xl">
          <RichText document={post.body} />
        </div>

        {post.images && (
          <div className="mx-auto mt-8 flex w-full max-w-3xl flex-col items-center justify-center">
            <RichTextCarousel document={post.images} />
          </div>
        )}

        <BlogShareSection
          url={`${siteUrl}/blog/${post.slug}`}
          title={localizedPreview?.title ?? post.title}
          description={localizedPreview?.description ?? post.description}
        />
      </article>
    </main>
  );
}
