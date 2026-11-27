import { MotionConfig } from 'motion/react';
import type { Metadata, Viewport } from 'next';
import { Fira_Code, Montserrat } from 'next/font/google';
import { Toaster } from 'sonner';

import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import { ThemeProvider } from '@/components/theme/ThemeProvider';
import { siteDescription, siteTitle, siteUrl } from '@/constants/site';
import { LanguageProvider } from '@/i18n/LanguageContext';
import { cn } from '@/lib/utils';

import './globals.css';

const firaCode = Fira_Code({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-fira-code'
});

const montserrat = Montserrat({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-montserrat'
});

export const metadata: Metadata = {
  title: {
    default: siteTitle,
    template: `%s | ${siteTitle}`
  },
  description: siteDescription,
  metadataBase: new URL(siteUrl),
  icons: [
    { rel: 'icon', type: 'image/x-icon', url: '/favicon/favicon.ico' },
    {
      rel: 'apple-touch-icon',
      type: 'image/png',
      url: '/favicon/apple-touch-icon.png'
    },
    {
      rel: 'icon',
      type: 'image/png',
      url: '/favicon/android-chrome-192x192.png',
      sizes: '192x192'
    },
    {
      rel: 'icon',
      type: 'image/png',
      sizes: '512x512',
      url: '/favicon/android-chrome-512x512.png'
    }
  ],
  manifest: '/favicon/manifest.json'
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#faf8f1' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0c' }
  ]
};

export default async function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          firaCode.variable,
          montserrat.variable,
          'font-fira-code flex items-center justify-center antialiased'
        )}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <LanguageProvider>
            <MotionConfig reducedMotion="user">
              <div className="flex min-h-screen w-full max-w-360 flex-col justify-between gap-16 overflow-x-clip scroll-smooth">
                <Header />
                <main className="mx-auto flex w-full max-w-6xl grow flex-col gap-24 px-6 pt-8 pb-24 max-sm:gap-16 max-sm:px-5">
                  {children}
                </main>
                <Footer />
                <Toaster richColors position="bottom-right" />
              </div>
            </MotionConfig>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
