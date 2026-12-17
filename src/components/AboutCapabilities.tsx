import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { CAPABILITIES, CORE_STACK, PROFILE } from '../data/portfolio';

export const AboutCapabilities: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<string>('01');

  const toggleItem = (index: string) => {
    setOpenIndex((prev) => (prev === index ? '' : index));
  };

  return (
    <section
      id="capabilities"
      className="scroll-mt-20 w-full bg-[#1C261B] text-[#F2EFE9] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Editorial Bio & Methodology */}
          <div id="about" className="scroll-mt-24 lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="font-mono text-xs font-medium uppercase tracking-widest text-[#C8D6AE]">
                02 / CAPABILITIES
              </span>

              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] leading-[1.08] text-[#F2EFE9]">
                Models that generalize. Insights that move needles.
              </h2>

              <p className="mt-5 text-base leading-relaxed text-[#F2EFE9]/80">
                {PROFILE.bio}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-[#C8D6AE]/85">
                Every workflow starts with leakage-free validation, well-calibrated uncertainty
                estimates, and transparent interpretability—so models survive production shifts and
                stakeholders trust the decision surface.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 pt-6 border-t border-[#F2EFE9]/[0.14]">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-[#C8D6AE]/75">
                  DISCIPLINE
                </div>
                <div className="mt-1 font-display text-base font-bold text-[#F2EFE9]">
                  Applied ML &amp; OR
                </div>
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-[#C8D6AE]/75">
                  VALIDATION
                </div>
                <div className="mt-1 font-display text-base font-bold text-[#F2EFE9]">
                  Time-Aware &amp; Calibrated
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Expandable Capabilities Accordion */}
          <div className="lg:col-span-7 border-t border-[#F2EFE9]/[0.14]">
            {CAPABILITIES.map((cap) => {
              const isOpen = openIndex === cap.index;
              return (
                <div
                  key={cap.index}
                  className="border-b border-[#F2EFE9]/[0.14] transition-colors hover:bg-[#273525]"
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(cap.index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-start justify-between gap-4 px-4 py-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C8D6AE]"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span className="font-mono text-xs font-medium text-[#C8D6AE] shrink-0">
                        {cap.index}
                      </span>
                      <div>
                        <h3 className="font-display text-lg sm:text-xl font-bold tracking-[-0.02em] text-[#F2EFE9]">
                          {cap.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#F2EFE9]/75">
                          {cap.summary}
                        </p>
                      </div>
                    </div>

                    <ChevronDown
                      className={`mt-1 h-5 w-5 shrink-0 text-[#C8D6AE] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <ul className="space-y-2 px-4 pb-6 pl-12 sm:pl-16">
                          {cap.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm text-[#C8D6AE]"
                            >
                              <span
                                className="mt-2 h-1.5 w-1.5 rounded-full bg-[#C8D6AE] shrink-0"
                                aria-hidden="true"
                              />
                              <span className="text-[#F2EFE9]/90">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Core Stack Strip */}
        <div className="mt-14 pt-8 border-t border-[#F2EFE9]/[0.14] flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-mono text-xs uppercase tracking-widest text-[#C8D6AE]">
            PRODUCTION TOOLKIT
          </span>
          <div className="flex flex-wrap gap-2">
            {CORE_STACK.map((tool) => (
              <span
                key={tool}
                className="rounded-md bg-[#273525] border border-[#C8D6AE]/20 px-3 py-1.5 font-mono text-xs font-medium text-[#F2EFE9]"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
