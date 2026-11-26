'use client';

import { PiCopyLight } from 'react-icons/pi';
import { toast } from 'sonner';

import { useLanguage } from '@/i18n/LanguageContext';

import { Button } from './ui/button';

const email = 'mlizamaoliger@gmail.com';

export function CopyEmailButton() {
  const { t } = useLanguage();

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      toast.success(t.contact.emailCopied);
    } catch {
      toast.error(t.contact.emailCopyError);
    }
  };

  return (
    <div className="flex items-center gap-1">
      <a
        href={`mailto:${email}`}
        className="text-muted-foreground hover:text-primary font-mono text-xs transition"
      >
        {t.contact.emailLabel}
      </a>
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        aria-label={t.contact.copyEmail}
        title={t.contact.copyEmail}
        onClick={copyEmail}
        className="text-muted-foreground hover:bg-muted hover:text-primary"
      >
        <PiCopyLight className="size-4" />
      </Button>
    </div>
  );
}
