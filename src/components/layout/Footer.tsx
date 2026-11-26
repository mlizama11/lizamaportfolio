'use client';

import { PiCopyright } from 'react-icons/pi';

import { useLanguage } from '@/i18n/LanguageContext';

import Contact from '../Contact';
import { Separator } from '../ui/separator';

function Footer() {
  const { t } = useLanguage();

  return (
    <footer
      id="contact"
      className="border-border scroll-mt-24 border-t px-6 py-12 sm:py-16"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-7">
        <div className="flex items-end justify-between gap-6 max-sm:flex-col max-sm:items-start">
          <div>
            <p className="text-primary mb-2 font-mono text-[10px] tracking-[0.2em]">
              {t.footer.nextTransmission}
            </p>
            <h2 className="font-montserrat text-foreground text-3xl font-semibold tracking-tight sm:text-4xl">
              {t.footer.letsTalk}
            </h2>
          </div>
          <p className="text-muted-foreground max-w-sm text-sm leading-6">
            {t.footer.subtitle}
          </p>
        </div>
        <Contact />
        <Separator className="bg-border" />
        <div className="text-muted-foreground flex w-full justify-between gap-4 font-mono text-[10px] max-[700px]:flex-col max-[700px]:items-center">
          <p>
            {t.footer.designedBy}{' '}
            <a
              href="https://www.linkedin.com/in/mauriciolizama/"
              target="_blank"
              rel="noreferrer"
              className="text-foreground hover:text-primary transition"
            >
              Mauricio Lizama
            </a>
          </p>
          <div className="flex items-center justify-center gap-2">
            <PiCopyright className="size-3 shrink-0" />
            <p>
              {new Date().getFullYear()} · {t.footer.builtWithNext}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
