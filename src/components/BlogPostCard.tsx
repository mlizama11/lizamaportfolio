'use client';

import Image from 'next/image';

import { useLanguage } from '@/i18n/LanguageContext';
import { formatDate } from '@/lib/dateFormat';
import { BlogPost, SimpleImage } from '@/types';

import { Card, CardContent, CardHeader } from './Card';
import { NextLink } from './NextLink';

export function BlogPostCard({
  singlePost,
  image,
  topics = [],
  readingTime
}: {
  singlePost: BlogPost;
  image?: SimpleImage;
  topics?: string[];
  readingTime?: number;
}) {
  const { id, title, description, date, slug } = singlePost;
  const { t, locale } = useLanguage();
  const formattedDate = formatDate(date, locale);
  const translated = t.blog.articles.find((article) => article.slug === slug);
  const displayTitle = translated?.title || title;
  const displayDescription = translated?.description || description;

  return (
    <Card className="h-full min-w-0" key={id}>
      <CardHeader className="relative">
        {image ? (
          <Image
            alt={image.alt || title}
            src={image.src}
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out hover:scale-[1.035]"
            width={image.width}
            height={image.height}
            loading="lazy"
          />
        ) : (
          <div className="bg-muted flex h-full items-end p-6">
            <span className="text-primary font-mono text-xs tracking-[0.2em]">
              FIELD NOTES / ML
            </span>
          </div>
        )}
        {readingTime !== undefined && (
          <span className="border-border bg-background/90 text-foreground absolute top-4 right-4 rounded-full border px-2.5 py-1 font-mono text-[10px] backdrop-blur">
            {readingTime} {t.blog.minRead}
          </span>
        )}
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4">
          {topics.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {topics.map((topic) => (
                <span
                  key={topic}
                  className="border-border bg-secondary text-secondary-foreground rounded-md border px-2 py-1 font-mono text-[9px]"
                >
                  {topic}
                </span>
              ))}
            </div>
          )}
          <div className="flex flex-col gap-3">
            <h3 className="font-montserrat text-card-foreground text-xl leading-snug font-semibold tracking-tight">
              {displayTitle}
            </h3>
            <span className="text-muted-foreground font-mono text-[10px]">
              {formattedDate}
            </span>
            <p className="text-muted-foreground text-sm leading-7">
              {displayDescription}
            </p>
          </div>
        </div>
        <div className="border-border flex justify-end border-t pt-4">
          <NextLink
            href={`/blog/${slug}`}
            variant="secondary"
            aria-label={`${t.blog.readArticle} ${displayTitle}`}
          >
            {t.blog.readArticle}
          </NextLink>
        </div>
      </CardContent>
    </Card>
  );
}
