'use client';

import { usePathname } from 'next/navigation';

import { NextLink } from '@/components/NextLink';
import { useLanguage } from '@/i18n/LanguageContext';

export default function NotFound() {
  const pathname = usePathname();
  const { t } = useLanguage();

  return (
    <main className="mt-10 flex min-h-[40vh] grow flex-col items-center justify-center text-center">
      <div className="flex flex-col items-center justify-center gap-4 p-6">
        <h1>{t.notFound.title}</h1>
        <div>
          <p>
            {t.notFound.message} ({pathname})
          </p>
        </div>
        <NextLink href="/" variant={'secondary'}>
          {t.notFound.backHome}
        </NextLink>
      </div>
    </main>
  );
}
