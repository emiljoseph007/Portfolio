import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Code2, Maximize2, X } from 'lucide-react';
import type { Project } from '../data/portfolio';
import { DataArtCanvas } from './DataArtCanvas';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
}) => {
  const [lightboxProjectId, setLightboxProjectId] = useState<string | null>(null);
  const lightboxOpen = project !== null && lightboxProjectId === project.id;

  const closeAll = () => {
    setLightboxProjectId(null);
    onClose();
  };

  // Body scroll lock & Escape handler
  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxProjectId === project.id) {
          setLightboxProjectId(null);
        } else {
          onClose();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, lightboxProjectId, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={closeAll}
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#1C261B]/[0.75] backdrop-blur-sm p-3 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="relative my-auto w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[#1C261B]/20 bg-[#FAF8F4] text-[#1C261B] shadow-2xl"
          >
            {/* Visual Header with Click-to-Zoom Lightbox Trigger */}
            <div className="relative h-52 sm:h-64 w-full bg-[#1C261B] border-b border-[#1C261B]/[0.14]">
              <DataArtCanvas
                variant={project.artVariant}
                theme="dark"
                imageUrl={project.imageUrl}
                title={`${project.title} architecture visual`}
                className="h-full w-full"
              />

              <button
                type="button"
                onClick={closeAll}
                aria-label="Close case study modal"
                className="absolute top-3.5 right-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FAF8F4]/95 text-[#1C261B] shadow-md transition-colors hover:bg-[#3B4F33] hover:text-[#FAF8F4]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => setLightboxProjectId(project.id)}
                className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full border border-[#C8D6AE]/35 bg-[#1C261B]/90 px-3 py-1.5 font-mono text-xs font-medium text-[#C8D6AE] transition-colors hover:bg-[#3B4F33] hover:text-[#FAF8F4]"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Expand visual</span>
              </button>

              <div className="absolute bottom-3.5 left-4 flex items-center gap-2">
                <span className="rounded-full bg-[#3B4F33] px-3 py-1 font-mono text-[11px] font-medium text-[#FAF8F4]">
                  {project.category} • {project.year}
                </span>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 sm:p-8">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-xs uppercase tracking-widest text-[#4F5D4A]">
                  PROJECT {project.index}
                </span>
                <h2
                  id="project-modal-title"
                  className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#1C261B]"
                >
                  {project.title}
                </h2>
                <p className="text-sm sm:text-base text-[#4F5D4A]">{project.tagline}</p>
              </div>

              {/* 3 Impact Metric Cards */}
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {project.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-[#1C261B]/[0.14] bg-[#F2EFE9] p-4"
                  >
                    <div className="font-mono text-[10px] font-medium uppercase tracking-widest text-[#4F5D4A]">
                      {metric.label}
                    </div>
                    <div className="mt-1 font-mono text-xl font-bold text-[#3B4F33]">
                      {metric.value}
                    </div>
                    <div className="mt-1 text-xs text-[#4F5D4A] leading-snug">
                      {metric.context}
                    </div>
                  </div>
                ))}
              </div>

              {/* Problem Statement */}
              <div className="mt-7">
                <h3 className="font-mono text-xs font-medium uppercase tracking-widest text-[#3B4F33]">
                  Problem Statement
                </h3>
                <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[#1C261B]/90">
                  {project.problemStatement}
                </p>
              </div>

              {/* Methodology & Architecture */}
              <div className="mt-6">
                <h3 className="font-mono text-xs font-medium uppercase tracking-widest text-[#3B4F33]">
                  Methodology &amp; Architecture
                </h3>
                <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[#1C261B]/90">
                  {project.methodology}
                </p>
                <ul className="mt-3 space-y-2">
                  {project.architectureHighlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 text-sm text-[#4F5D4A]"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 rounded-full bg-[#3B4F33] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div className="mt-6">
                <h3 className="font-mono text-xs font-medium uppercase tracking-widest text-[#3B4F33]">
                  Tech Stack
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[#1C261B]/[0.14] bg-[#E6E1D6]/70 px-2.5 py-1 font-mono text-xs font-medium text-[#1C261B]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 pt-6 border-t border-[#1C261B]/[0.14] flex flex-wrap items-center gap-3">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#3B4F33] px-5 py-2.5 text-sm font-medium text-[#FAF8F4] transition-colors hover:bg-[#2C3C26]"
                >
                  <Code2 className="h-4 w-4" aria-hidden="true" />
                  <span>View Code</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#1C261B]/25 bg-transparent px-5 py-2.5 text-sm font-medium text-[#1C261B] transition-colors hover:bg-[#E6E1D6]"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Full-screen Visual Lightbox */}
          <AnimatePresence>
            {lightboxOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxProjectId(null);
                }}
                className="fixed inset-0 z-[60] flex items-center justify-center bg-[#1C261B]/95 p-4 sm:p-10"
              >
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-5xl rounded-2xl border border-[#C8D6AE]/25 bg-[#1C261B] p-3 sm:p-5 shadow-2xl"
                >
                  <div className="mb-3 flex items-center justify-between px-1">
                    <span className="font-mono text-xs text-[#C8D6AE]">
                      {project.title} — {project.keyMetric}
                    </span>
                    <button
                      type="button"
                      onClick={() => setLightboxProjectId(null)}
                      aria-label="Close expanded visual"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#273525] text-[#F2EFE9] hover:bg-[#3B4F33]"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                  <div className="aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#F2EFE9]/[0.14]">
                    <DataArtCanvas
                      variant={project.artVariant}
                      theme="dark"
                      imageUrl={project.imageUrl}
                      title={`${project.title} expanded data visual`}
                      className="h-full w-full"
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
