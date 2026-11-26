import { BlogPostCards } from '@/components/BlogPostCards';
import { NextLink } from '@/components/NextLink';
import { fetchBlogPosts } from '@/contentful/blogPosts';

export default async function BlogPage() {
  const blogPosts = await fetchBlogPosts();
  return (
    <main className="mx-auto flex w-full max-w-6xl grow flex-col gap-7">
      <NextLink variant="primary" href="/#blog" className="font-mono text-xs">
        ← Back to portfolio
      </NextLink>
      <div className="flex flex-col gap-3">
        <p className="font-mono text-[10px] tracking-[0.2em] text-primary">
          THE JOURNAL
        </p>
        <h1 className="font-montserrat text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          Writing &amp; notes
        </h1>
        <p className="max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
          Ideas on software, culture, and the work of bringing them together.
          Browse by topic or settle into a good read.
        </p>
      </div>
      <BlogPostCards blogPosts={blogPosts} />
    </main>
  );
}
