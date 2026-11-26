'use client';

import { LayoutGroup, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';

import { works } from '@/constants/works';
import { ProjectType } from '@/types';

import { ProjectsListCard } from './ProjectsListCard';
import { ToggleGroup, ToggleGroupItem } from './ui/toggle-group';

const allTypes = Object.values(ProjectType);
const isProjectCategory = (value: string): value is ProjectType | 'All' =>
  value === 'All' || allTypes.some((type) => type === value);
const allProjects = works.flatMap(({ type, projects }) =>
  projects.map((project) => ({ ...project, type }))
);

export function ProjectsList() {
  const [activeType, setActiveType] = useState<ProjectType | 'All'>('All');
  const shouldReduceMotion = useReducedMotion();
  const visibleProjects = allProjects.filter(
    ({ type }) => activeType === 'All' || type === activeType
  );

  return (
    <div className="flex flex-col gap-6">
      <LayoutGroup id="project-filters">
        <ToggleGroup
          type="single"
          value={activeType}
          aria-label="Project categories"
          onValueChange={(value) => {
            if (isProjectCategory(value)) setActiveType(value);
          }}
          className="-mx-1 flex-nowrap gap-2 overflow-x-auto px-1 pb-2"
        >
          {(['All', ...allTypes] as const).map((category) => {
            const isActive = activeType === category;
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
                <span className="relative z-10">
                  {category === 'All' ? 'All work' : category}
                </span>
              </ToggleGroupItem>
            );
          })}
        </ToggleGroup>
      </LayoutGroup>

      <p
        className="text-muted-foreground font-mono text-[11px]"
        aria-live="polite"
      >
        {String(visibleProjects.length).padStart(2, '0')} PROJECTS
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
