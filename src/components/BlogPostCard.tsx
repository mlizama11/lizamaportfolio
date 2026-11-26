import Image from 'next/image';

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
  const formattedDate = formatDate(date);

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
          <div className="flex h-full items-end bg-muted p-6">
            <span className="font-mono text-xs tracking-[0.2em] text-primary">
              FIELD NOTES / ML
            </span>
          </div>
        )}
        {readingTime !== undefined && (
          <span className="absolute top-4 right-4 rounded-full border border-border bg-background/90 px-2.5 py-1 font-mono text-[10px] text-foreground backdrop-blur">
            {readingTime} min read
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
                  className="rounded-md border border-border bg-secondary px-2 py-1 font-mono text-[9px] text-secondary-foreground"
                >
                  {topic}
                </span>
              ))}
            </div>
          )}
          <div className="flex flex-col gap-3">
            <h3 className="font-montserrat text-xl leading-snug font-semibold tracking-tight text-card-foreground">
              {title}
            </h3>
            <span className="font-mono text-[10px] text-muted-foreground">
              {formattedDate}
            </span>
            <p className="text-sm leading-7 text-muted-foreground">{description}</p>
          </div>
        </div>
        <div className="flex justify-end border-t border-border pt-4">
          <NextLink
            href={`/blog/${slug}`}
            variant="secondary"
            aria-label={`Read ${title}`}
          >
            Read article ↗
          </NextLink>
        </div>
      </CardContent>
    </Card>
  );
}
