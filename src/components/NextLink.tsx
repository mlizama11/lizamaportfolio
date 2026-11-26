import { type VariantProps, cva } from 'class-variance-authority';
import Link from 'next/link';

import { cn } from '@/lib/utils';
import { NextLinkProps } from '@/types';

const nextLinkVariants = cva(
  'z-30 rounded-md text-foreground outline-none transition-colors hover:text-primary focus-visible:ring-ring',
  {
    variants: {
      variant: {
        default:
          'outline-none focus-visible:ring-2 focus-visible:ring-ring',
        primary:
          'cursor-pointer text-sm font-medium text-muted-foreground hover:text-primary',
        secondary:
          'flex items-center rounded-full border border-border bg-background px-4 py-2 font-mono text-xs font-medium text-foreground transition-colors hover:border-primary hover:bg-muted hover:text-primary aria-disabled:pointer-events-none aria-disabled:opacity-50',
        blue: 'flex items-center rounded-full border border-primary/40 bg-primary/10 px-4 py-2 font-mono text-xs font-medium text-primary transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground aria-disabled:pointer-events-none aria-disabled:opacity-50'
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
