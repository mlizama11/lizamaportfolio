import React from 'react';

import { cn } from '@/lib/utils';

function Card({
  children,
  className
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      data-slot="card"
      className={cn(
        'flex flex-1 flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-colors hover:border-primary/40',
        className
      )}
    >
      {children}
    </div>
  );
}

function CardHeader({
  children,
  className
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      data-slot="card-header"
      className={cn('h-64 w-full overflow-hidden sm:h-72', className)}
    >
      {children}
    </div>
  );
}

function CardContent({
  children,
  className
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      data-slot="card-content"
      className={cn(
        'flex grow flex-col justify-between gap-7 p-5 sm:p-6',
        className
      )}
    >
      {children}
    </div>
  );
}

export { Card, CardContent, CardHeader };
