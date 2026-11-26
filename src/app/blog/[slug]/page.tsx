import { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';

import { NextLink } from '@/components/NextLink';
import { SocialMediaShareBlog } from '@/components/SocialMediaShareBlog';
import { siteUrl } from '@/constants/site';
import RichText from '@/contentful/RichText';
import { RichTextCarousel } from '@/contentful/RichTextCarousel';
import { fetchBlogPost, fetchBlogPosts } from '@/contentful/blogPosts';
import { getBlogMetadata } from '@/lib/blogMetadata';
import { formatDate } from '@/lib/dateFormat';

type Params = Promise<{ slug: string }>;

type BlogPostPageProps = {
  params: Params;
};

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  const blogPosts = await fetchBlogPosts();

  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params
}: {
  params: Params;
}): Promise<Metadata> {
  try {
    const blogPost = await fetchBlogPost({
      slug: (await params).slug
    });

    if (!blogPost) {
      return {
        title: 'Blog Post Not Found',
        description: 'The requested blog post could not be found.'
      };
    }

    return {
      title: blogPost.title,
      description: blogPost.description,
      openGraph: {
        title: blogPost.title,
        description: blogPost.description,
        images: blogPost.image
          ? {
              url: blogPost.image.src,
              width: blogPost.image.width,
              height: blogPost.image.height,
              alt: blogPost.image.alt
            }
          : undefined
      },
      twitter: {
        card: 'summary_large_image',
        title: blogPost.title,
        description: blogPost.description,
        images: blogPost.image?.src
      }
    };
  } catch {
    return {
      title: 'Blog Post Not Found',
      description: 'The requested blog post could not be found.'
    };
  }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const blogPost = await fetchBlogPost({
    slug: slug
  });

  if (!blogPost) {
    return notFound();
  }
  const blogPostDate = formatDate(blogPost.date);
  const { readingTime, topics } = getBlogMetadata(blogPost);

  return (
    <main className="mx-auto flex w-full max-w-4xl grow flex-col gap-7">
      <NextLink variant="primary" href="/blog" className="font-mono text-xs">
        ← All articles
      </NextLink>
      <article className="flex flex-col">
        {blogPost.image && (
          <>
            <div className="border-border h-64 w-full overflow-hidden rounded-xl border sm:h-104">
              <Image
                src={blogPost.image.src}
                width={blogPost.image.width}
                height={blogPost.image.height}
                className="h-full w-full object-cover object-[80%_40%]"
                alt={blogPost.image.alt}
                priority
              />
            </div>
            <div className="text-muted-foreground mt-2 text-xs leading-5">
              {blogPost.image.alt}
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
                {topic}
              </span>
            ))}
          </div>
          <h1 className="font-montserrat text-foreground text-3xl leading-tight font-semibold tracking-tight sm:text-5xl">
            {blogPost.title}
          </h1>
          <p className="text-muted-foreground text-base leading-7">
            {blogPost.description}
          </p>
          <div className="text-muted-foreground flex items-center gap-2 font-mono text-[11px]">
            <span>{blogPostDate}</span>
            <span aria-hidden="true">·</span>
            <span>{readingTime} min read</span>
          </div>
        </header>
        <div className="mx-auto w-full max-w-3xl">
          <RichText document={blogPost.body} />
        </div>
        {blogPost.images && (
          <div className="mx-auto mt-8 flex w-full max-w-3xl flex-col items-center justify-center">
            <RichTextCarousel document={blogPost.images} />
          </div>
        )}
        <div className="border-border mx-auto my-8 flex w-full max-w-3xl flex-col gap-4 border-t pt-5">
          <p className="text-foreground font-mono text-xs">
            SHARE THIS ARTICLE
          </p>
          <SocialMediaShareBlog
            url={`${siteUrl}/blog/${blogPost.slug}`}
            sharingDefaultTitle={blogPost.title}
            siteDescription={blogPost.description}
          />
        </div>
      </article>
    </main>
  );
}
