import React from 'react';
import { ArrowDown, FileText } from 'lucide-react';
import { PROFILE, PROJECTS, type Project } from '../data/portfolio';
import { OrbitalPortfolioRing } from './OrbitalPortfolioRing';

interface HeroSectionProps {
  onSelectProject: (project: Project) => void;
  onOpenResume: () => void;
  isAnyModalOpen: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onSelectProject,
  onOpenResume,
  isAnyModalOpen,
}) => {
  const scrollToWork = () => {
    const el = document.getElementById('work');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="top"
      className="relative w-full overflow-x-hidden bg-[#F2EFE9] pt-8 sm:pt-12"
    >
      {/* Top Typography Block (Centered, Clutter-Free) */}
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#1C261B]/[0.18] bg-[#FAF8F4]/80 px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-wider text-[#1C261B]">
          <span
            className="h-2 w-2 rounded-full bg-[#3B4F33] animate-pulse"
            aria-hidden="true"
          />
          <span>{PROFILE.eyebrow}</span>
        </div>

        <h1 className="mt-5 font-display text-[clamp(2.9rem,6vw,5rem)] font-bold tracking-[-0.035em] leading-[1.02] text-[#1C261B]">
          <span className="block">{PROFILE.heroHeadlineLine1}</span>
          <span className="block">
            {PROFILE.heroHeadlineLine2Prefix}
            <span className="text-[#3B4F33]">{PROFILE.heroHeadlineLine2Accent}</span>
          </span>
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-base sm:text-[17px] leading-relaxed text-[#4F5D4A]">
          {PROFILE.heroSubheadline}
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={scrollToWork}
            className="inline-flex items-center gap-2 rounded-full bg-[#3B4F33] px-6 py-3 text-sm font-medium text-[#FAF8F4] transition-colors hover:bg-[#2C3C26] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B4F33] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F2EFE9]"
          >
            <span>Explore projects</span>
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-2 rounded-full border border-[#1C261B]/25 bg-transparent px-6 py-3 text-sm font-medium text-[#1C261B] transition-colors hover:bg-[#E6E1D6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1C261B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F2EFE9]"
          >
            <FileText className="h-4 w-4 text-[#3B4F33]" aria-hidden="true" />
            <span>View resume</span>
          </button>
        </div>
      </div>

      {/* Hero Centerpiece: Sculptural Hand + Tilted 3D Orbital Project Selector */}
      <div className="mx-auto mt-4 sm:mt-6 max-w-6xl px-4 sm:px-6 lg:px-8">
        <OrbitalPortfolioRing
          projects={PROJECTS}
          onSelectProject={onSelectProject}
          isModalOpen={isAnyModalOpen}
        />
      </div>

      {/* Bottom Architectural Metadata Strip */}
      <div className="w-full border-y border-[#1C261B]/[0.14] bg-[#E6E1D6]/[0.45]">
        <div className="mx-auto grid max-w-6xl grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[#1C261B]/[0.14]">
          {PROFILE.heroMetadata.map((item, idx) => (
            <div
              key={item.label}
              className={`px-4 py-4 sm:px-6 ${
                idx % 2 === 1 ? 'border-l border-[#1C261B]/[0.14] md:border-l-0' : ''
              }`}
            >
              <div className="font-mono text-[10px] font-medium uppercase tracking-widest text-[#4F5D4A]">
                {item.label}
              </div>
              <div className="mt-1 font-sans text-xs sm:text-sm font-medium text-[#1C261B]">
                {item.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
