'use client';

import { useLanguage } from '@/i18n/LanguageContext';

import { CopyEmailButton } from './CopyEmailButton';

const professionalLinks = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mauriciolizama/' },
  { label: 'XING', href: 'https://www.xing.com/profile/Mauricio_Lizama' },
  { label: 'GitHub', href: 'https://github.com/mlizama11' }
];

export default function Contact() {
  const { t } = useLanguage();

  return (
    <div className="border-border bg-card grid min-w-[320px] gap-x-8 gap-y-4 rounded-2xl border p-6 shadow-sm sm:items-center sm:p-9 md:grid-cols-[1fr_auto]">
      <div>
        <p className="text-primary font-mono text-[10px] tracking-[0.2em]">
          {t.contact.openForConversation}
        </p>
        <a
          href="mailto:mlizamaoliger@gmail.com"
          className="font-montserrat text-foreground hover:text-primary mt-3 inline-block text-xl font-medium transition sm:text-2xl"
        >
          mlizamaoliger@gmail.com
        </a>
        <p className="text-muted-foreground mt-2 text-sm">
          {t.contact.subtitle}
        </p>
      </div>
      <div className="flex flex-col items-start gap-4 sm:items-end">
        <div className="flex items-center gap-2 max-[380px]:flex-wrap">
          <CopyEmailButton />
          <span className="bg-border h-4 w-px max-[380px]:hidden" />
          <div className="flex items-center gap-3">
            {professionalLinks.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="text-muted-foreground hover:text-primary font-mono text-xs text-nowrap transition"
              >
                {label} ↗
              </a>
            ))}
          </div>
        </div>
        <a
          href="https://linko.page/mlizama"
          target="_blank"
          rel="noreferrer"
          className="text-muted-foreground hover:text-primary font-mono text-[10px] transition"
        >
          {t.contact.allLinks}
        </a>
      </div>
    </div>
  );
}
