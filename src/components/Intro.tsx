import Image from 'next/image';
import { PiArrowDownRight, PiDownload, PiMapPin } from 'react-icons/pi';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';

import { CopyEmailButton } from './CopyEmailButton';
import { Section } from './layout/Section';

const socialLinks = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mauriciolizama/' },
  { label: 'XING', href: 'https://www.xing.com/profile/Mauricio_Lizama' },
  { label: 'GitHub', href: 'https://github.com/mlizama11' }
];

export default function Intro() {
  return (
    <Section id="home" className="relative">
      <div className="bg-accent/10 pointer-events-none absolute -top-10 -right-20 -z-10 size-72 rounded-full blur-[110px]" />
      <div className="grid items-center gap-10 md:grid-cols-[1fr_auto] md:gap-16">
        <div className="flex flex-col items-start gap-8">
          <div className="border-primary/20 bg-primary/5 text-primary flex items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-xs tracking-wide">
            <span className="bg-primary size-1.5 animate-pulse rounded-full" />
            FULL STACK DEVELOPER{' '}
            <span className="text-muted-foreground">/</span> EUROPEAN UNION
          </div>
          <div>
            <p className="text-muted-foreground mb-2 font-mono text-sm">
              HELLO, I&apos;M
            </p>
            <h1 className="font-montserrat text-foreground text-5xl leading-[1.05] font-semibold tracking-[-0.06em] sm:text-7xl">
              Mauricio
              <br />
              <span className="text-primary">Lizama.</span>
            </h1>
          </div>
          <div className="max-w-2xl space-y-3">
            <p className="font-montserrat text-foreground text-xl font-medium sm:text-2xl">
              Full Stack Developer &amp; Communications Specialist
            </p>
            <p className="text-muted-foreground max-w-xl text-sm leading-7 sm:text-base">
              I build thoughtful digital products with TypeScript, React, and
              Node.js—bringing a communicator&apos;s perspective to every
              interface and interaction.
            </p>
            <p className="text-muted-foreground flex items-center gap-2 pt-1 text-xs">
              <PiMapPin className="text-primary size-4" />
              European Union
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#works"
              className="group bg-primary text-primary-foreground hover:bg-accent hover:text-accent-foreground inline-flex items-center gap-2 rounded-full px-5 py-3 font-mono text-sm font-medium transition"
            >
              Explore projects
              <PiArrowDownRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <DropdownMenu>
              <DropdownMenuTrigger className="border-border text-foreground hover:border-primary hover:text-primary inline-flex items-center gap-2 rounded-full border px-5 py-3 font-mono text-sm transition">
                <PiDownload className="size-4" />
                Download CV
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuItem asChild>
                  <a
                    href="/assets/mlizama-resume-functional.pdf"
                    target="_blank"
                    rel="noreferrer"
                    download
                  >
                    Functional
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a
                    href="/assets/mlizama-resume-creative.pdf"
                    target="_blank"
                    rel="noreferrer"
                    download
                  >
                    Creative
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

        <div className="mx-auto w-full max-w-76 md:mr-8">
          <Image
            className="aspect-4/5 w-full rounded-2xl object-cover object-[50%_35%]"
            src="/assets/mlizama768x512.jpg"
            alt="Portrait of Mauricio Lizama"
            width={768}
            height={512}
            priority
          />
        </div>
      </div>
    </Section>
  );
}
