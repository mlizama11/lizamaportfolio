'use client';

import { motion, useReducedMotion } from 'motion/react';
import React from 'react';

import { cn } from '@/lib/utils';

function Section({
  children,
  id,
  className
}: {
  children: React.ReactNode;
  id?: string;
  className?: string;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.section
      initial={shouldReduceMotion ? false : 'hidden'}
      whileInView={shouldReduceMotion ? undefined : 'visible'}
      variants={{
        hidden: { opacity: 0, y: 18 },
        visible: { opacity: 1, y: 0 }
      }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      id={id}
      className={cn('scroll-mt-24', className)}
    >
      <div className="flex flex-col gap-7">{children}</div>
    </motion.section>
  );
}

function SectionTitle({
  children,
  subtitle,
  className,
  icon
}: {
  children: React.ReactNode;
  subtitle?: string;
  icon?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <h2 className="font-montserrat text-foreground text-3xl font-semibold tracking-tight sm:text-4xl">
        {children}
      </h2>
      <span className="from-primary to-accent h-px w-14 bg-linear-to-r" />
      {subtitle && <h4 className="text-2xl font-medium">{subtitle}</h4>}
      {icon && <div>{icon}</div>}
    </div>
  );
}

export { Section, SectionTitle };
