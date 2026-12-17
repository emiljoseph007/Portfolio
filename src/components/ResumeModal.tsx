import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Printer, X } from 'lucide-react';
import {
  CORE_STACK,
  PROFILE,
  RESUME_DATA,
  SOCIAL_LINKS,
} from '../data/portfolio';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="print-resume-backdrop fixed inset-0 z-50 flex items-center justify-center bg-[#1C261B]/[0.75] backdrop-blur-sm p-3 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="print-resume-sheet relative my-auto w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[#1C261B]/20 bg-[#FAF8F4] text-[#1C261B] shadow-2xl"
          >
            {/* Modal Toolbar (Hidden when printing) */}
            <div className="no-print sticky top-0 z-10 flex items-center justify-between border-b border-[#1C261B]/[0.14] bg-[#FAF8F4]/95 backdrop-blur-sm px-6 py-4">
              <span className="font-mono text-xs font-medium uppercase tracking-widest text-[#3B4F33]">
                CURRICULUM VITAE
              </span>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-2 rounded-full bg-[#3B4F33] px-4 py-2 text-xs sm:text-sm font-medium text-[#FAF8F4] transition-colors hover:bg-[#2C3C26]"
                >
                  <Printer className="h-4 w-4" aria-hidden="true" />
                  <span>Print / Save PDF</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume modal"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#1C261B]/20 bg-[#F2EFE9] text-[#1C261B] transition-colors hover:bg-[#E6E1D6]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Single-Page Editorial Resume Sheet */}
            <div className="p-6 sm:p-10 space-y-6">
              {/* CV Header */}
              <header className="border-b-2 border-[#1C261B] pb-5">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
                  <div>
                    <h2
                      id="resume-modal-title"
                      className="font-display text-3xl font-bold tracking-[-0.03em] text-[#1C261B]"
                    >
                      {PROFILE.name}
                    </h2>
                    <p className="mt-1 font-mono text-xs font-medium uppercase tracking-wider text-[#3B4F33]">
                      {RESUME_DATA.headline}
                    </p>
                  </div>
                  <div className="font-mono text-xs text-[#4F5D4A] sm:text-right space-y-0.5">
                    <div>{PROFILE.email}</div>
                    <div>
                      {SOCIAL_LINKS.slice(0, 3)
                        .map((s) => `${s.name}: ${s.handle}`)
                        .join(' • ')}
                    </div>
                  </div>
                </div>
              </header>

              {/* Summary */}
              <section>
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#3B4F33]">
                  Profile Summary
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#1C261B]/90">
                  {RESUME_DATA.summary}
                </p>
              </section>

              {/* Core Technical Competencies */}
              <section>
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#3B4F33]">
                  Core Technical Competencies
                </h3>
                <div className="mt-2.5 space-y-2">
                  {RESUME_DATA.competencies.map((comp) => (
                    <div key={comp.group} className="text-sm leading-relaxed">
                      <span className="font-semibold text-[#1C261B]">
                        {comp.group}:{' '}
                      </span>
                      <span className="text-[#4F5D4A]">{comp.items}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Featured Applied Projects */}
              <section>
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#3B4F33]">
                  Featured Data Science Systems
                </h3>
                <div className="mt-3 space-y-4">
                  {RESUME_DATA.highlights.map((item) => (
                    <div
                      key={item.title}
                      className="border-l-2 border-[#3B4F33]/40 pl-4"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="font-display text-base font-bold text-[#1C261B]">
                          {item.title}
                        </h4>
                        <span className="font-mono text-xs text-[#4F5D4A]">
                          {item.context} • {item.period}
                        </span>
                      </div>
                      <ul className="mt-1.5 space-y-1">
                        {item.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="text-sm leading-relaxed text-[#4F5D4A]"
                          >
                            • {bullet}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              {/* Education */}
              <section>
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#3B4F33]">
                  Education
                </h3>
                <div className="mt-2.5 space-y-2">
                  {RESUME_DATA.education.map((edu) => (
                    <div
                      key={edu.degree}
                      className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1"
                    >
                      <div>
                        <div className="font-display text-sm font-bold text-[#1C261B]">
                          {edu.degree}
                        </div>
                        <div className="text-sm text-[#4F5D4A]">
                          {edu.institution} — {edu.focus}
                        </div>
                      </div>
                      <span className="font-mono text-xs text-[#4F5D4A] shrink-0">
                        {edu.period}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Tools Strip */}
              <section className="pt-4 border-t border-[#1C261B]/[0.14]">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#4F5D4A] mr-1">
                    TOOLS:
                  </span>
                  {CORE_STACK.map((tool) => (
                    <span
                      key={tool}
                      className="rounded border border-[#1C261B]/[0.14] bg-[#F2EFE9] px-2 py-0.5 font-mono text-[11px] text-[#1C261B]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </section>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
