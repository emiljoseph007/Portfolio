import React, { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface NavbarProps {
  onOpenResume: () => void;
}

type NavSection = 'work' | 'capabilities' | 'about' | 'contact';

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<NavSection>('work');

  useEffect(() => {
    const sections: NavSection[] = ['work', 'capabilities', 'about', 'contact'];

    const handleScroll = () => {
      const scrollY = window.scrollY + 140;
      let current: NavSection = 'work';

      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          if (scrollY >= top) {
            current = id;
          }
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const navItems: { label: string; id: NavSection }[] = [
    { label: 'Work', id: 'work' },
    { label: 'Capabilities', id: 'capabilities' },
    { label: 'About', id: 'about' },
  ];

  return (
    <header className="no-print sticky top-0 z-50 w-full bg-[#F2EFE9]/90 backdrop-blur-md border-b border-[#1C261B]/[0.12]">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Left: Wordmark + Solid Olive Dot */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            setMobileOpen(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex items-center gap-1.5 font-display text-lg font-bold tracking-[-0.03em] text-[#1C261B] transition-opacity hover:opacity-85"
        >
          <span>{PROFILE.wordmark}</span>
          <span
            className="inline-block h-2 w-2 rounded-full bg-[#3B4F33] translate-y-[1px]"
            aria-hidden="true"
          />
        </a>

        {/* Center (Desktop): Clean unboxed inline links with sharp #3B4F33 active underline */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.id);
                }}
                className={`relative py-1 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[#1C261B]'
                    : 'text-[#4F5D4A] hover:text-[#1C261B]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-[2px] h-[2px] bg-[#3B4F33] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
          <button
            type="button"
            onClick={onOpenResume}
            className="relative py-1 text-sm font-medium text-[#4F5D4A] transition-colors hover:text-[#1C261B]"
          >
            Resume
          </button>
        </nav>

        {/* Right: Solid Deep Olive CTA */}
        <div className="hidden md:flex items-center">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('contact');
            }}
            className="inline-flex items-center gap-2 rounded-full bg-[#1C261B] px-4 py-2 text-sm font-medium text-[#F2EFE9] transition-colors hover:bg-[#3B4F33]"
          >
            <span>Get in touch</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex md:hidden items-center justify-center rounded-lg border border-[#1C261B]/20 bg-[#FAF8F4] p-2 text-[#1C261B] transition-colors hover:bg-[#E6E1D6]"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden border-t border-[#1C261B]/[0.14] bg-[#FAF8F4] px-4 py-4 shadow-lg"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.id);
                }}
                className="flex items-center justify-between rounded-lg px-3 py-2.5 text-base font-medium text-[#1C261B] transition-colors hover:bg-[#E6E1D6]"
              >
                <span>{item.label}</span>
                {activeSection === item.id && (
                  <span className="h-1.5 w-1.5 rounded-full bg-[#3B4F33]" />
                )}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenResume();
              }}
              className="flex items-center justify-between rounded-lg px-3 py-2.5 text-left text-base font-medium text-[#1C261B] transition-colors hover:bg-[#E6E1D6]"
            >
              <span>View resume</span>
            </button>
            <div className="pt-2 mt-2 border-t border-[#1C261B]/[0.12]">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('contact');
                }}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#1C261B] px-4 py-2.5 text-sm font-medium text-[#F2EFE9] transition-colors hover:bg-[#3B4F33]"
              >
                <span>Get in touch</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
