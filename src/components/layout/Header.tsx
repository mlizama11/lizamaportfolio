'use client';

import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring
} from 'motion/react';
import Link from 'next/link';
import { useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';

import { LanguageToggle } from '@/components/theme/LanguageToggle';
import { ModeToggle } from '@/components/theme/ModeToggle';
import { useLanguage } from '@/i18n/LanguageContext';

export default function Header() {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('/#home');
  const { scrollYProgress } = useScroll();
  const scrollProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });
  const shouldReduceMotion = useReducedMotion();

  const navLinks = [
    { href: '/#home', label: t.nav.home },
    { href: '/#about', label: t.nav.about },
    { href: '/#works', label: t.nav.works },
    { href: '/#experience', label: t.nav.experience },
    { href: '/#education', label: t.nav.education },
    { href: '/#stack', label: t.nav.stack },
    { href: '/#blog', label: t.nav.blog },
    { href: '/#contact', label: t.nav.contact }
  ];

  return (
    <header className="h-20 w-full">
      <motion.nav
        aria-label="Main navigation"
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 140, damping: 22 }}
        className="border-border bg-background/90 fixed inset-x-0 top-0 z-50 border-b shadow-[0_8px_40px_rgba(10,10,12,0.08)] backdrop-blur-2xl transition-colors"
      >
        <motion.div
          aria-hidden="true"
          className="from-primary via-accent to-secondary absolute inset-x-0 bottom-0 h-px origin-left bg-linear-to-r"
          style={{
            scaleX: shouldReduceMotion ? scrollYProgress : scrollProgress
          }}
        />
        <div className="mx-auto flex h-20 w-full max-w-300 items-center justify-between px-6 max-[340px]:px-4">
          <Link
            href="/#home"
            aria-label="Mauricio Lizama home"
            onClick={() => setIsOpen(false)}
            className="group text-foreground focus-visible:ring-ring flex size-11 shrink-0 items-center justify-center rounded-lg focus-visible:ring-2 focus-visible:outline-none"
          >
            <motion.svg
              viewBox="0 0 44 44"
              aria-hidden="true"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 350, damping: 20 }}
              className="text-foreground size-11 shrink-0 overflow-visible"
              fill="none"
            >
              <motion.path
                d="M6 34V10l10 12 10-12v24"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
              />
              <motion.path
                d="M28 10v24h10"
                stroke="var(--primary)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.45, delay: 0.35, ease: 'easeOut' }}
              />
            </motion.svg>
          </Link>

          <div className="hidden items-center gap-1 min-[900px]:flex">
            {navLinks.map(({ href, label }) => (
              <div key={href} className="relative">
                <Link
                  href={href}
                  onClick={() => setActiveHref(href)}
                  className="text-muted-foreground hover:text-primary focus-visible:ring-ring relative block rounded-lg px-3 py-2 font-mono text-xs transition-colors focus-visible:ring-2 focus-visible:outline-none"
                >
                  {label}
                  {activeHref === href && (
                    <motion.span
                      layoutId="active-navigation-indicator"
                      className="bg-primary absolute inset-x-3 -bottom-1 h-px"
                      transition={{
                        type: 'spring',
                        stiffness: 400,
                        damping: 32
                      }}
                    />
                  )}
                </Link>
              </div>
            ))}
          </div>

          <div className="border-border flex shrink-0 items-center gap-2 max-[900px]:mr-2 max-[900px]:ml-auto min-[900px]:border-l min-[900px]:pl-3">
            <LanguageToggle />
            <div className="border-border border-l pl-2">
              <ModeToggle />
            </div>
          </div>

          <button
            type="button"
            aria-label={isOpen ? t.nav.menuClose : t.nav.menuOpen}
            aria-expanded={isOpen}
            className="border-border text-foreground hover:bg-muted focus-visible:ring-ring flex size-10 shrink-0 items-center justify-center rounded-lg border transition-colors focus-visible:ring-2 focus-visible:outline-none min-[900px]:hidden"
            onClick={() => setIsOpen((open) => !open)}
          >
            <motion.span
              animate={{ rotate: isOpen ? 90 : 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 22 }}
              className="flex"
            >
              {isOpen ? <FiX size={20} /> : <FiMenu size={20} />}
            </motion.span>
          </button>
        </div>

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              id="mobile-navigation"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: 'easeInOut' }}
              className="border-border bg-background/95 overflow-hidden border-t min-[900px]:hidden"
            >
              <div className="mx-auto flex w-full max-w-300 flex-col gap-1 px-6 py-3">
                {navLinks.map(({ href, label }, index) => (
                  <motion.div
                    key={href}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.025, duration: 0.18 }}
                  >
                    <Link
                      href={href}
                      className="text-muted-foreground hover:bg-muted hover:text-primary focus-visible:ring-ring block rounded-lg px-4 py-3 font-mono text-xs transition-colors focus-visible:ring-2 focus-visible:outline-none"
                      onClick={() => {
                        setIsOpen(false);
                        setActiveHref(href);
                      }}
                    >
                      {label}
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </header>
  );
}
