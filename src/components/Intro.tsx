'use client';

import Image from 'next/image';
import { PiArrowDownRight, PiDownload, PiMapPin } from 'react-icons/pi';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { useLanguage } from '@/i18n/LanguageContext';

import { CopyEmailButton } from './CopyEmailButton';
import { Section } from './layout/Section';

const socialLinks = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mauriciolizama/' },
  { label: 'XING', href: 'https://www.xing.com/profile/Mauricio_Lizama' },
  { label: 'GitHub', href: 'https://github.com/mlizama11' }
];

export default function Intro() {
  const { t } = useLanguage();

  return (
    <Section id="home" className="relative">
      <div className="bg-accent/10 pointer-events-none absolute -top-10 -right-20 -z-10 size-72 rounded-full blur-[110px]" />
      <div className="grid grid-flow-row-dense items-center gap-10 min-[900px]:grid-cols-[1fr_auto] md:gap-12">
        <div className="order-2 flex flex-col items-start gap-8 min-[900px]:order-1">
          <div className="border-primary/20 bg-primary/5 text-primary flex items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-xs tracking-wide whitespace-nowrap">
            <span className="bg-primary size-1.5 animate-pulse rounded-full" />
            {t.intro.badge} <span className="text-muted-foreground">/</span>{' '}
            {t.intro.union}
          </div>
          <div>
            <p className="text-muted-foreground mb-2 font-mono text-sm">
              {t.intro.hello}
            </p>
            <h1 className="font-montserrat text-foreground text-5xl leading-[1.05] font-semibold tracking-[-0.06em] sm:text-7xl">
              {t.intro.name}
              <br />
              <span className="text-primary">Lizama.</span>
            </h1>
          </div>
          <div className="max-w-2xl space-y-3">
            <p className="font-montserrat text-foreground text-xl font-medium sm:text-2xl">
              {t.intro.roleTitle}
            </p>
            <p className="text-muted-foreground max-w-xl text-sm leading-7 sm:text-base">
              {t.intro.bio}
            </p>
            <p className="text-muted-foreground flex items-center gap-2 pt-1 text-xs">
              <PiMapPin className="text-primary size-4" />
              {t.intro.location}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#works"
              className="group bg-primary text-primary-foreground hover:bg-accent hover:text-accent-foreground inline-flex items-center gap-2 rounded-full px-5 py-3 font-mono text-sm font-medium transition"
            >
              {t.intro.exploreProjects}
              <PiArrowDownRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <DropdownMenu>
              <DropdownMenuTrigger className="border-border text-foreground hover:border-primary hover:text-primary inline-flex items-center gap-2 rounded-full border px-5 py-3 font-mono text-sm transition">
                <PiDownload className="size-4" />
                {t.intro.downloadCv}
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuItem asChild>
                  <a
                    href="/assets/mlizama-resume-functional.pdf"
                    target="_blank"
                    rel="noreferrer"
                    download
                  >
                    {t.intro.functionalCv}
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a
                    href="/assets/mlizama-resume-creative.pdf"
                    target="_blank"
                    rel="noreferrer"
                    download
                  >
                    {t.intro.creativeCv}
                  </a>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          <div className="border-border flex flex-wrap items-center gap-x-5 gap-y-2 border-t pt-5">
            {socialLinks.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="text-muted-foreground hover:text-primary font-mono text-xs transition"
              >
                {label} ↗
              </a>
            ))}
            <CopyEmailButton />
          </div>
        </div>

        <div className="group outline-muted-foreground/20 relative order-1 h-50 w-75 cursor-pointer overflow-hidden rounded-lg outline outline-offset-4 outline-dashed md:order-1 md:h-75 md:w-100 lg:h-93.75 lg:w-125">
          <Image
            className="absolute inset-0 h-full w-full object-cover opacity-100 transition-all duration-500 ease-out motion-safe:group-hover:scale-105 motion-safe:group-hover:opacity-0"
            src="/assets/mlizama768x512.jpg"
            alt="Portrait of Mauricio Lizama"
            width={768}
            height={512}
            priority
          />
          <Image
            className="absolute inset-0 h-full w-full object-cover opacity-0 transition-all duration-500 ease-out motion-safe:group-hover:scale-105 motion-safe:group-hover:opacity-100"
            src="/assets/mlizama768x512hover.png"
            alt=""
            aria-hidden="true"
            width={1537}
            height={1023}
          />
        </div>
      </div>
    </Section>
  );
}
