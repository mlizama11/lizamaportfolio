import { Document as RichTextDocument } from '@contentful/rich-text-types';
import { Entry } from 'contentful';

import { ContentImage, parseContentfulContentImage } from './contentImage';
import contentfulClient from './contentfulClient';
import fallbackEntries from './fallbackPosts.json';
import { TypeBlogPostSkeleton } from './types';

type BlogPostEntry = Entry<TypeBlogPostSkeleton, undefined, string>;

export type BlogPost = BlogPostMeta & {
  title: string;
  description: string;
  slug: string;
  date: string;
  body: RichTextDocument | null;
  image: ContentImage | null;
  images?: RichTextDocument;
};

export type BlogPostMeta = {
  id: string;
  createdAt: string;
  updatedAt: string;
};

export function parseContentfulBlogPost(
  blogPostEntry?: BlogPostEntry
): BlogPost | null {
  if (!blogPostEntry) {
    return null;
  }

  const fields = blogPostEntry.fields as Record<string, unknown>;

  return {
    id: blogPostEntry.sys.id,
    createdAt: blogPostEntry.sys.createdAt,
    updatedAt: blogPostEntry.sys.updatedAt,
    title: (fields.title as string) || '',
    description: (fields.description as string) || '',
    slug: (fields.slug as string) || '',
    date: (fields.date as string) || '',
    body: (fields.body as RichTextDocument) || null,
    image: parseContentfulContentImage(fields.image as never),
    images: (fields.images as RichTextDocument) || undefined
  };
}

export type FetchBlogPostsOptions = {
  locale?: string;
};

const localeMapping: Record<string, string> = {
  en: 'en-US',
  es: 'es',
  fr: 'fr',
  de: 'de'
};

export async function fetchBlogPosts(
  options?: FetchBlogPostsOptions
): Promise<BlogPost[]> {
  try {
    const spaceId = process.env.CONTENTFUL_SPACE_ID;
    const token = process.env.CONTENTFUL_ACCESS_TOKEN;

    if (!spaceId || !token) {
      return getFallbackBlogPosts();
    }

    const contentful = contentfulClient();
    const query: Record<string, unknown> = {
      content_type: 'blogPost',
      include: 2
    };

    if (options?.locale && localeMapping[options.locale]) {
      query.locale = localeMapping[options.locale];
    }

    const blogPostsResult =
      await contentful.getEntries<TypeBlogPostSkeleton>(query);

    if (!blogPostsResult?.items?.length) {
      return getFallbackBlogPosts();
    }

    return blogPostsResult.items.map(
      (blogPostEntry) => parseContentfulBlogPost(blogPostEntry) as BlogPost
    );
  } catch (error) {
    console.warn(
      'Falling back to cached blog posts due to Contentful fetch issue:',
      error
    );
    return getFallbackBlogPosts();
  }
}

export type FetchBlogPostOptions = {
  slug: string;
  locale?: string;
};

export async function fetchBlogPost({
  slug,
  locale
}: FetchBlogPostOptions): Promise<BlogPost | null> {
  try {
    const spaceId = process.env.CONTENTFUL_SPACE_ID;
    const token = process.env.CONTENTFUL_ACCESS_TOKEN;

    if (!spaceId || !token) {
      return getFallbackBlogPost(slug);
    }

    const contentful = contentfulClient();
    const query: Record<string, unknown> = {
      content_type: 'blogPost',
      'fields.slug': slug,
      include: 2
    };

    if (locale && localeMapping[locale]) {
      query.locale = localeMapping[locale];
    }

    const blogPostsResult =
      await contentful.getEntries<TypeBlogPostSkeleton>(query);

    if (!blogPostsResult?.items?.length) {
      return getFallbackBlogPost(slug);
    }

    return parseContentfulBlogPost(blogPostsResult.items[0]);
  } catch (error) {
    console.warn(`Falling back to cached blog post for ${slug}:`, error);
    return getFallbackBlogPost(slug);
  }
}

function getFallbackBlogPosts(): BlogPost[] {
  return (fallbackEntries as unknown as BlogPostEntry[])
    .map((entry) => parseContentfulBlogPost(entry))
    .filter((post): post is BlogPost => post !== null);
}

function getFallbackBlogPost(slug: string): BlogPost | null {
  const match = (fallbackEntries as unknown as BlogPostEntry[]).find(
    (entry) => {
      const f = entry.fields as Record<string, unknown>;
      return f.slug === slug;
    }
  );
  return match ? parseContentfulBlogPost(match) : null;
}
