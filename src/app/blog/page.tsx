import { BlogPageClient } from '@/components/BlogPageClient';
import { fetchBlogPosts } from '@/contentful/blogPosts';

export default async function BlogPage() {
  const blogPosts = await fetchBlogPosts();
  return <BlogPageClient blogPosts={blogPosts} />;
}
