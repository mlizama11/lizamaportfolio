import { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { BlogPostReader } from '@/components/BlogPostReader';
import { siteUrl } from '@/constants/site';
import { fetchBlogPost, fetchBlogPosts } from '@/contentful/blogPosts';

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

  return <BlogPostReader post={blogPost} siteUrl={siteUrl} />;
}
