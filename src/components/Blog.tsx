import { fetchBlogPosts } from '@/contentful/blogPosts';

import { BlogSectionClient } from './BlogSectionClient';

export default async function Blog() {
  const blogPosts = await fetchBlogPosts();

  return <BlogSectionClient blogPosts={blogPosts} />;
}
