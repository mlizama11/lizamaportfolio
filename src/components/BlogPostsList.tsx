import { fetchBlogPosts } from '@/contentful/blogPosts';

import { BlogPostsListClient } from './BlogPostsListClient';

export async function BlogPostsList() {
  const blogPosts = await fetchBlogPosts();

  return <BlogPostsListClient blogPosts={blogPosts} />;
}
