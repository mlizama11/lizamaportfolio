import type { BlogPost } from '@/contentful/blogPosts';
import type { BlogTopic } from '@/i18n/types';

const topicMatchers: {
  topic: Exclude<BlogTopic, 'notes'>;
  pattern: RegExp;
}[] = [
  {
    topic: 'software',
    pattern:
      /\b(software|code|coding|programming|developer|development|technology|web development|javascript|typescript|react|next\.?js|python|api|frontend|backend)\b/i
  },
  {
    topic: 'sustainability',
    pattern:
      /\b(sustainab\w*|climate|carbon|emission|conservation|renewable|ecosystem)\b/i
  },
  {
    topic: 'cultureAndSociety',
    pattern:
      /\b(cultur\w*|artist|artistic|artwork|theatre|theater|journalis\w*|photograph\w*|film|media|music|histor\w*|politic\w*|social|society|human rights|palestine|chile|gaza|conflict)\b/i
  },
  {
    topic: 'careerAndLearning',
    pattern:
      /\b(career|learn\w*|course|education|student|professional|job search|resume)\b/i
  }
];

function extractText(value: unknown): string {
  if (typeof value === 'string') return value;
  if (Array.isArray(value)) return value.map(extractText).join(' ');
  if (typeof value !== 'object' || value === null) return '';

  const node = value as Record<string, unknown>;
  return [
    typeof node.value === 'string' ? node.value : '',
    extractText(node.content)
  ].join(' ');
}

export function getBlogMetadata(
  post: Pick<BlogPost, 'title' | 'description' | 'body'>
) {
  const searchableText = `${post.title} ${post.description}`;
  const topics: BlogTopic[] = topicMatchers
    .filter(({ pattern }) => pattern.test(searchableText))
    .map(({ topic }) => topic);
  const resolvedTopics: BlogTopic[] = topics.length > 0 ? topics : ['notes'];
  const wordCount = `${searchableText} ${extractText(post.body)}`
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  return {
    topics: resolvedTopics,
    readingTime: Math.max(1, Math.ceil(wordCount / 200))
  };
}
