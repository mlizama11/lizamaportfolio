import { type VariantProps, cva } from 'class-variance-authority';
import Link from 'next/link';

import { cn } from '@/lib/utils';
import { NextLinkProps } from '@/types';

const nextLinkVariants = cva(
  'text-foreground hover:text-primary focus-visible:ring-ring z-30 rounded-md transition-colors outline-none',
  {
    variants: {
      variant: {
        default: 'focus-visible:ring-ring outline-none focus-visible:ring-2',
        primary:
          'text-muted-foreground hover:text-primary cursor-pointer text-sm font-medium',
        secondary:
          'border-border bg-background text-foreground hover:border-primary hover:bg-muted hover:text-primary flex items-center rounded-full border px-4 py-2 font-mono text-xs font-medium transition-colors aria-disabled:pointer-events-none aria-disabled:opacity-50',
        blue: 'border-primary/40 bg-primary/10 text-primary hover:border-primary hover:bg-primary hover:text-primary-foreground flex items-center rounded-full border px-4 py-2 font-mono text-xs font-medium transition-colors aria-disabled:pointer-events-none aria-disabled:opacity-50'
      }
    },
    defaultVariants: {
      variant: 'default'
    }
  }
);

export function NextLink({
  href,
  children,
  target = '_parent',
  className,
  variant,
  ...props
}: NextLinkProps & VariantProps<typeof nextLinkVariants>) {
  return (
    <Link
      href={href}
      target={target}
      className={cn(nextLinkVariants({ variant, className }))}
      {...props}
    >
      {children}
    </Link>
  );
}
