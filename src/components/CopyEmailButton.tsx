'use client';

import { PiCopyLight } from 'react-icons/pi';
import { toast } from 'sonner';

import { Button } from './ui/button';

const email = 'mlizamaoliger@gmail.com';

export function CopyEmailButton() {
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      toast.success('Email address copied');
    } catch {
      toast.error(
        'Could not copy the address. Use the email link to contact me.'
      );
    }
  };

  return (
    <div className="flex items-center gap-1">
      <a
        href={`mailto:${email}`}
        className="font-mono text-xs text-muted-foreground transition hover:text-primary"
      >
        Email
      </a>
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        aria-label="Copy email address"
        title="Copy email address"
        onClick={copyEmail}
        className="text-muted-foreground hover:bg-muted hover:text-primary"
      >
        <PiCopyLight className="size-4" />
      </Button>
    </div>
  );
}
