import { PiCopyright } from 'react-icons/pi';

import Contact from '../Contact';
import { Separator } from '../ui/separator';

function Footer() {
  return (
    <footer
      id="contact"
      className="scroll-mt-24 border-t border-border px-6 py-12 sm:py-16"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-7">
        <div className="flex items-end justify-between gap-6 max-sm:flex-col max-sm:items-start">
          <div>
            <p className="mb-2 font-mono text-[10px] tracking-[0.2em] text-primary">
              NEXT TRANSMISSION
            </p>
            <h2 className="font-montserrat text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Let&apos;s talk.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-muted-foreground">
            Software, storytelling, or something in between—my inbox is open.
          </p>
        </div>
        <Contact />
        <Separator className="bg-border" />
        <div className="flex w-full justify-between gap-4 font-mono text-[10px] text-muted-foreground max-[700px]:flex-col max-[700px]:items-center">
          <p>
            Designed &amp; built by{' '}
            <a
              href="https://www.linkedin.com/in/mauriciolizama/"
              target="_blank"
              rel="noreferrer"
              className="text-foreground transition hover:text-primary"
            >
              Mauricio Lizama
            </a>
          </p>
          <div className="flex items-center justify-center gap-2">
            <PiCopyright className="size-3 shrink-0" />
            <p>{new Date().getFullYear()} · Built with Next.js</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
