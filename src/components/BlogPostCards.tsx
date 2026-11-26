'use client';

import { LayoutGroup, motion, useReducedMotion } from 'motion/react';
import { useMemo, useState } from 'react';

import type { BlogPost } from '@/contentful/blogPosts';
import { useLanguage } from '@/i18n/LanguageContext';
import type { BlogTopic } from '@/i18n/types';
import { getBlogMetadata } from '@/lib/blogMetadata';

import { BlogPostCard } from './BlogPostCard';
import { ToggleGroup, ToggleGroupItem } from './ui/toggle-group';

function isAvailableTopic(
  topic: string,
  availableTopics: BlogTopic[]
): topic is BlogTopic {
  return availableTopics.some((availableTopic) => availableTopic === topic);
}

export function BlogPostCards({ blogPosts }: { blogPosts: BlogPost[] }) {
  const { t } = useLanguage();
  const [activeTopic, setActiveTopic] = useState<'all' | BlogTopic>('all');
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
    activeTopic === 'all'
      ? postsWithMetadata
      : postsWithMetadata.filter(({ metadata }) =>
          metadata.topics.includes(activeTopic)
        );
  const topicOptions: ('all' | BlogTopic)[] = ['all', ...topics];

  return (
    <div className="flex flex-col gap-6">
      <LayoutGroup id="blog-topic-filters">
        <ToggleGroup
          type="single"
          value={activeTopic}
          aria-label={t.blog.allTopics}
          onValueChange={(topic) => {
            if (topic === 'all') {
              setActiveTopic(topic);
            } else if (isAvailableTopic(topic, topics)) {
              setActiveTopic(topic);
            }
          }}
        >
          {topicOptions.map((topic) => {
            const isActive = activeTopic === topic;
            const topicLabel =
              topic === 'all' ? t.blog.allTopics : t.blog.topics[topic];
            return (
              <ToggleGroupItem
                key={topic}
                value={topic}
                className="relative px-3.5 py-2 text-[11px]"
              >
                {isActive && (
                  <motion.span
                    layoutId="active-blog-topic"
                    className="bg-primary absolute inset-0 z-0 rounded-full"
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 400, damping: 32 }
                    }
                  />
                )}
                <span className="relative z-10">{topicLabel}</span>
              </ToggleGroupItem>
            );
          })}
        </ToggleGroup>
      </LayoutGroup>

      <p
        className="text-muted-foreground font-mono text-[11px]"
        aria-live="polite"
      >
        {String(visiblePosts.length).padStart(2, '0')} {t.blog.articlesCount}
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
              topics={metadata.topics.map((topic) => t.blog.topics[topic])}
              readingTime={metadata.readingTime}
            />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
