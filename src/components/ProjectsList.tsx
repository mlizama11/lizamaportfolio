'use client';

import { LayoutGroup, motion, useReducedMotion } from 'motion/react';
import { useMemo, useState } from 'react';

import { works } from '@/constants/works';
import { useLanguage } from '@/i18n/LanguageContext';
import { ProjectType } from '@/types';

import { ProjectsListCard } from './ProjectsListCard';
import { ToggleGroup, ToggleGroupItem } from './ui/toggle-group';

const allTypes = Object.values(ProjectType);
const isProjectCategory = (value: string): value is ProjectType | 'All' =>
  value === 'All' || allTypes.some((type) => type === value);

export function ProjectsList() {
  const { t } = useLanguage();
  const [activeType, setActiveType] = useState<ProjectType | 'All'>('All');
  const shouldReduceMotion = useReducedMotion();

  // Combine raw project data with active locale translations
  const localizedProjects = useMemo(() => {
    return works.flatMap(({ type, projects }) =>
      projects.map((project) => {
        const translated = t.works.projects.find(
          (p) => p.id === project.id && p.type === type
        );
        return {
          ...project,
          type,
          title: translated?.title || project.title,
          description: translated?.description || project.description
        };
      })
    );
  }, [t.works.projects]);

  const visibleProjects = localizedProjects.filter(
    ({ type }) => activeType === 'All' || type === activeType
  );

  return (
    <div className="flex flex-col gap-6">
      <LayoutGroup id="project-filters">
        <ToggleGroup
          type="single"
          value={activeType}
          aria-label={t.works.title}
          onValueChange={(value) => {
            if (isProjectCategory(value)) setActiveType(value);
          }}
          className="-mx-1 flex-nowrap gap-2 overflow-x-auto px-1 pb-2"
        >
          {(['All', ...allTypes] as const).map((category) => {
            const isActive = activeType === category;
            const categoryLabel =
              category === 'All'
                ? t.works.categories.All
                : t.works.categories[category];
            return (
              <ToggleGroupItem
                key={category}
                value={category}
                className="relative"
              >
                {isActive && (
                  <motion.span
                    layoutId="active-project-category"
                    className="bg-primary absolute inset-0 z-0 rounded-full"
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 400, damping: 32 }
                    }
                  />
                )}
                <span className="relative z-10">{categoryLabel}</span>
              </ToggleGroupItem>
            );
          })}
        </ToggleGroup>
      </LayoutGroup>

      <p
        className="text-muted-foreground font-mono text-[11px]"
        aria-live="polite"
      >
        {String(visibleProjects.length).padStart(2, '0')}{' '}
        {t.works.projectsCount}
      </p>

      <motion.div
        layout
        className="grid items-stretch gap-5 md:grid-cols-2"
        transition={
          shouldReduceMotion
            ? { layout: { duration: 0 } }
            : { layout: { type: 'spring', stiffness: 260, damping: 28 } }
        }
      >
        {visibleProjects.map((project) => (
          <motion.div
            key={`${project.type}-${project.id}`}
            layout
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              opacity: { duration: shouldReduceMotion ? 0 : 0.25 },
              layout: shouldReduceMotion
                ? { duration: 0 }
                : { type: 'spring', stiffness: 260, damping: 28 }
            }}
          >
            <ProjectsListCard project={project} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
