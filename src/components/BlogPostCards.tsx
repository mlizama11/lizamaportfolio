'use client';

import {
  LayoutGroup,
  motion,
  useReducedMotion
} from 'motion/react';
import { useMemo, useState } from 'react';

import type { BlogPost } from '@/contentful/blogPosts';
import { getBlogMetadata } from '@/lib/blogMetadata';

import { BlogPostCard } from './BlogPostCard';
import { ToggleGroup, ToggleGroupItem } from './ui/toggle-group';

export function BlogPostCards({ blogPosts }: { blogPosts: BlogPost[] }) {
  const [activeTopic, setActiveTopic] = useState('All topics');
  const shouldReduceMotion = useReducedMotion();
  const postsWithMetadata = useMemo(
    () =>
      [...blogPosts]
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .map((post) => ({ post, metadata: getBlogMetadata(post) })),
    [blogPosts]
  );
  const topics = Array.from(
    new Set(postsWithMetadata.flatMap(({ metadata }) => metadata.topics))
  ).sort((a, b) => a.localeCompare(b));
  const visiblePosts =
    activeTopic === 'All topics'
      ? postsWithMetadata
      : postsWithMetadata.filter(({ metadata }) =>
          metadata.topics.includes(activeTopic)
        );

  return (
    <div className="flex flex-col gap-6">
      <LayoutGroup id="blog-topic-filters">
        <ToggleGroup
          type="single"
          value={activeTopic}
          aria-label="Filter articles by topic"
          onValueChange={(topic) => {
            if (topic === 'All topics' || topics.includes(topic)) {
              setActiveTopic(topic);
            }
          }}
        >
          {['All topics', ...topics].map((topic) => {
            const isActive = activeTopic === topic;
            return (
              <ToggleGroupItem
                key={topic}
                value={topic}
                className="relative px-3.5 py-2 text-[11px]"
              >
                {isActive && (
                  <motion.span
                    layoutId="active-blog-topic"
                    className="absolute inset-0 z-0 rounded-full bg-primary"
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 400, damping: 32 }
                    }
                  />
                )}
                <span className="relative z-10">{topic}</span>
              </ToggleGroupItem>
            );
          })}
        </ToggleGroup>
      </LayoutGroup>

      <p className="font-mono text-[11px] text-muted-foreground" aria-live="polite">
        {String(visiblePosts.length).padStart(2, '0')} ARTICLES
      </p>

      <motion.div
        layout
        className="grid items-stretch gap-5 md:grid-cols-2"
        transition={
          shouldReduceMotion
            ? { layout: { duration: 0 } }
            : { layout: { type: 'spring', stiffness: 260, damping: 28 } }
        }
      >
        {visiblePosts.map(({ post, metadata }) => (
          <motion.div
            key={post.id}
            layout
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              opacity: { duration: shouldReduceMotion ? 0 : 0.24 },
              layout: shouldReduceMotion
                ? { duration: 0 }
                : { type: 'spring', stiffness: 260, damping: 28 }
            }}
          >
            <BlogPostCard
              singlePost={post}
              image={post.image ?? undefined}
              topics={metadata.topics}
              readingTime={metadata.readingTime}
            />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
