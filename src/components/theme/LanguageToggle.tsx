'use client';

import * as React from 'react';
import { PiCheck, PiGlobe } from 'react-icons/pi';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { useLanguage } from '@/i18n/LanguageContext';
import { localeList } from '@/i18n/locales';
import { Locale } from '@/i18n/types';
import { cn } from '@/lib/utils';

export function LanguageToggle({ className }: { className?: string }) {
  const { locale, setLocale, currentLocaleInfo } = useLanguage();
  const [mounted, setMounted] = React.useState<boolean>(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div
        className={cn(
          'border-border text-foreground inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border px-2.5 font-mono text-xs',
          className
        )}
      >
        <PiGlobe className="text-primary size-4 shrink-0" />
        <span>EN</span>
      </div>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={cn(
          'border-border text-foreground hover:border-primary/50 hover:bg-muted focus-visible:ring-ring inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border px-2.5 font-mono text-xs transition-colors focus-visible:ring-2 focus-visible:outline-none',
          className
        )}
        aria-label={`Change language (currently ${currentLocaleInfo.label})`}
        title={`Language: ${currentLocaleInfo.label}`}
      >
        <PiGlobe className="text-primary size-4 shrink-0" />
        <span className="font-semibold tracking-wider uppercase">
          {currentLocaleInfo.shortLabel}
        </span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" collisionPadding={8} className="w-36">
        {localeList.map((item) => {
          const isSelected = item.code === locale;
          return (
            <DropdownMenuItem
              key={item.code}
              onClick={() => setLocale(item.code as Locale)}
              className="flex cursor-pointer items-center justify-between text-xs font-medium"
            >
              <div className="flex items-center gap-2">
                <span className="text-muted-foreground w-5 font-mono uppercase">
                  {item.shortLabel}
                </span>
                <span>{item.label}</span>
              </div>
              {isSelected && (
                <PiCheck className="text-primary size-3.5 shrink-0" />
              )}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
