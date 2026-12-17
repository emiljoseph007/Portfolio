import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type Project,
  type ProjectCategory,
} from '../data/portfolio';
import { DataArtCanvas } from './DataArtCanvas';

interface SelectedWorkGridProps {
  onSelectProject: (project: Project) => void;
}

export const SelectedWorkGrid: React.FC<SelectedWorkGridProps> = ({
  onSelectProject,
}) => {
  const [activeCategory, setActiveCategory] = useState<'All' | ProjectCategory>('All');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="work"
      className="scroll-mt-20 w-full bg-[#F2EFE9] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header & Category Filter Strip */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between border-b border-[#1C261B]/[0.14] pb-8">
          <div>
            <span className="font-mono text-xs font-medium uppercase tracking-widest text-[#3B4F33]">
              01 / SELECTED WORK
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#1C261B]">
              Applied ML &amp; Data Systems
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-3.5 py-1.5 font-mono text-xs font-medium transition-colors ${
                    isActive
                      ? 'bg-[#1C261B] text-[#F2EFE9]'
                      : 'bg-[#E6E1D6] text-[#1C261B] hover:bg-[#3B4F33]/[0.15]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Responsive 2/3-Column Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.24, delay: idx * 0.03 }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#1C261B]/[0.14] bg-[#FAF8F4] transition-all duration-200 hover:-translate-y-1 hover:border-[#1C261B]/40 hover:shadow-[0_20px_44px_-16px_rgba(28,38,27,0.16)]"
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="flex h-full flex-col text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#3B4F33]"
                >
                  {/* Dark Olive Preview Header */}
                  <div className="relative h-44 w-full overflow-hidden bg-[#1C261B] border-b border-[#1C261B]/[0.14]">
                    <DataArtCanvas
                      variant={project.artVariant}
                      theme="dark"
                      imageUrl={project.imageUrl}
                      title={`${project.title} visualization`}
                      className="h-full w-full transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className="rounded-md bg-[#1C261B]/90 border border-[#C8D6AE]/25 px-2 py-0.5 font-mono text-[10px] font-medium text-[#C8D6AE]">
                        {project.index} / {project.year}
                      </span>
                    </div>
                    <div className="absolute top-3 right-3">
                      <span className="rounded-md bg-[#3B4F33] px-2.5 py-1 font-mono text-[11px] font-medium text-[#FAF8F4] shadow-sm">
                        {project.keyMetric}
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#3B4F33]">
                          {project.category}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[#4F5D4A] transition-colors group-hover:text-[#1C261B]">
                          <span>Case study</span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      </div>

                      <h3 className="mt-2 font-display text-xl font-bold tracking-[-0.025em] text-[#1C261B]">
                        {project.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#4F5D4A]">
                        {project.tagline}
                      </p>
                    </div>

                    {/* Stack Tags */}
                    <div className="mt-5 flex flex-wrap gap-1.5 pt-4 border-t border-[#1C261B]/[0.10]">
                      {project.stack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-[#E6E1D6]/75 px-2 py-0.5 font-mono text-[11px] text-[#1C261B]"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.stack.length > 4 && (
                        <span className="rounded-md px-1.5 py-0.5 font-mono text-[11px] text-[#4F5D4A]">
                          +{project.stack.length - 4}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
