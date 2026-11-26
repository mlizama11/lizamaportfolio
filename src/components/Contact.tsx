import { CopyEmailButton } from './CopyEmailButton';

const professionalLinks = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mauriciolizama/' },
  { label: 'XING', href: 'https://www.xing.com/profile/Mauricio_Lizama' },
  { label: 'GitHub', href: 'https://github.com/mlizama11' }
];

export default function Contact() {
  return (
    <div className="grid gap-8 rounded-2xl border border-border bg-card p-6 shadow-sm sm:grid-cols-[1fr_auto] sm:items-center sm:p-9">
      <div>
        <p className="font-mono text-[10px] tracking-[0.2em] text-primary">
          OPEN FOR A CONVERSATION
        </p>
        <a
          href="mailto:mlizamaoliger@gmail.com"
          className="font-montserrat mt-3 inline-block text-xl font-medium text-foreground transition hover:text-primary sm:text-2xl"
        >
          mlizamaoliger@gmail.com
        </a>
        <p className="mt-2 text-sm text-muted-foreground">
          Have a project or an interesting idea? Get in touch directly.
        </p>
      </div>
      <div className="flex flex-col items-start gap-4 sm:items-end">
        <div className="flex items-center gap-3">
          <CopyEmailButton />
          <span className="h-4 w-px bg-border" />
          {professionalLinks.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-xs text-muted-foreground transition hover:text-primary"
            >
              {label} ↗
            </a>
          ))}
        </div>
        <a
          href="https://linko.page/mlizama"
          target="_blank"
          rel="noreferrer"
          className="font-mono text-[10px] text-muted-foreground transition hover:text-primary"
        >
          All professional links ↗
        </a>
      </div>
    </div>
  );
}
