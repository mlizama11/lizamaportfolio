'use client';

import { NextLink } from '@/components/NextLink';
import { SocialMediaShareBlog } from '@/components/SocialMediaShareBlog';
import { useLanguage } from '@/i18n/LanguageContext';

export function BlogBackLink() {
  const { t } = useLanguage();
  return (
    <NextLink variant="primary" href="/blog" className="font-mono text-xs">
      {t.blog.backToAllArticles}
    </NextLink>
  );
}

export function BlogReadingTime({
  minutes,
  date
}: {
  minutes: number;
  date: string;
}) {
  const { t } = useLanguage();
  return (
    <div className="text-muted-foreground flex items-center gap-2 font-mono text-[11px]">
      <span>{date}</span>
      <span aria-hidden="true">·</span>
      <span>
        {minutes} {t.blog.minRead}
      </span>
    </div>
  );
}

export function BlogShareSection({
  url,
  title,
  description
}: {
  url: string;
  title: string;
  description: string;
}) {
  const { t } = useLanguage();
  return (
    <div className="border-border mx-auto my-8 flex w-full max-w-3xl flex-col gap-4 border-t pt-5">
      <p className="text-foreground font-mono text-xs tracking-wide uppercase">
        {t.blog.shareArticle}
      </p>
      <SocialMediaShareBlog
        url={url}
        sharingDefaultTitle={title}
        siteDescription={description}
      />
    </div>
  );
}

export function ArticleLanguageNotice() {
  const { t } = useLanguage();
  return (
    <div className="border-border bg-muted/60 text-muted-foreground my-6 rounded-lg border px-4 py-3 font-mono text-xs">
      {t.blog.articleOriginalNotice}
    </div>
  );
}
