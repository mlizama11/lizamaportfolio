'use client';

import { useTheme } from 'next-themes';
import * as React from 'react';
import { PiMoon, PiSun } from 'react-icons/pi';

import { Switch } from '@/components/ui/switch';

export function ModeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState<boolean>(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  const isDarkMode = theme === 'dark';

  const toggleDarkMode = (checked: boolean) => {
    setTheme(checked ? 'dark' : 'light');
  };

  return (
    <div className="flex items-center gap-1.5">
      <PiSun
        aria-hidden="true"
        className="size-4 text-primary"
      />
      <Switch
        id="dark-mode-switch"
        checked={isDarkMode}
        onCheckedChange={toggleDarkMode}
        aria-label="Toggle dark mode"
      />
      <PiMoon
        aria-hidden="true"
        className="size-4 text-muted-foreground"
      />
    </div>
  );
}
