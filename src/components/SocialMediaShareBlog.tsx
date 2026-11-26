'use client';

import {
  BlueskyIcon,
  BlueskyShareButton,
  EmailIcon,
  EmailShareButton,
  FacebookIcon,
  FacebookShareButton,
  LinkedinIcon,
  LinkedinShareButton,
  TelegramIcon,
  TelegramShareButton,
  WhatsappIcon,
  WhatsappShareButton
} from 'react-share';

import { useLanguage } from '@/i18n/LanguageContext';
import { SocialMediaShareProps } from '@/types';

export function SocialMediaShareBlog({
  url,
  siteDescription,
  sharingDefaultTitle
}: SocialMediaShareProps) {
  const { t } = useLanguage();
  const shareLabel = (platform: string) =>
    t.blog.shareVia.replace('{platform}', platform);

  return (
    <div className="flex flex-wrap gap-8">
      <EmailShareButton
        url={url}
        subject={sharingDefaultTitle}
        separator=" |"
        body={siteDescription}
        aria-label={shareLabel('Email')}
      >
        <EmailIcon size={32} round />
      </EmailShareButton>
      <FacebookShareButton url={url} aria-label={shareLabel('Facebook')}>
        <FacebookIcon size={32} round />
      </FacebookShareButton>
      <WhatsappShareButton
        url={url}
        title={sharingDefaultTitle}
        aria-label={shareLabel('WhatsApp')}
      >
        <WhatsappIcon size={32} round />
      </WhatsappShareButton>
      <LinkedinShareButton url={url} aria-label={shareLabel('LinkedIn')}>
        <LinkedinIcon size={32} round />
      </LinkedinShareButton>
      <BlueskyShareButton url={url} aria-label={shareLabel('Bluesky')}>
        <BlueskyIcon size={32} round />
      </BlueskyShareButton>
      <TelegramShareButton
        url={url}
        title={sharingDefaultTitle}
        aria-label={shareLabel('Telegram')}
      >
        <TelegramIcon size={32} round />
      </TelegramShareButton>
    </div>
  );
}
