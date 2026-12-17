import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react';
import { PROFILE, SOCIAL_LINKS } from '../data/portfolio';

interface ContactFooterProps {
  onOpenResume: () => void;
}

interface FormErrors {
  name?: string;
  email?: string;
  brief?: string;
}

export const ContactFooter: React.FC<ContactFooterProps> = ({ onOpenResume }) => {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [brief, setBrief] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedMailto, setSubmittedMailto] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
    } catch {
      // Fallback copy via temporary textarea
      const ta = document.createElement('textarea');
      ta.value = PROFILE.email;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
    }
    window.setTimeout(() => setCopied(false), 2400);
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = 'Please enter your name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (brief.trim().length < 10) {
      next.brief = 'Share a short note (at least 10 characters) about your project or role.';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nProject Brief:\n${brief.trim()}`
    );
    const mailtoUrl = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmittedMailto(mailtoUrl);
    window.location.href = mailtoUrl;
  };

  return (
    <footer className="no-print w-full bg-[#F2EFE9]">
      {/* 2-Column Contact Section */}
      <section
        id="contact"
        className="scroll-mt-20 mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28"
      >
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 items-start">
          {/* Left Column: Heading, Copy-Email Pill & Socials */}
          <div className="lg:col-span-5">
            <span className="font-mono text-xs font-medium uppercase tracking-widest text-[#3B4F33]">
              03 / CONTACT
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] leading-[1.08] text-[#1C261B]">
              Let&apos;s build something measurable.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4F5D4A]">
              Open to Data Science roles, ML engineering collaborations, and analytical advisory.
              Reach out directly or send a brief outline of what you are solving.
            </p>

            {/* One-Click Copy Email Pill with Animated Toast */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#1C261B] px-5 py-3 font-mono text-xs sm:text-sm font-medium text-[#F2EFE9] transition-colors hover:bg-[#3B4F33]"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-[#C8D6AE]" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4 text-[#C8D6AE]" aria-hidden="true" />
                )}
                <span>{PROFILE.email}</span>
              </button>

              <AnimatePresence>
                {copied && (
                  <motion.span
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -6 }}
                    role="status"
                    className="inline-flex items-center gap-1 rounded-full border border-[#3B4F33]/30 bg-[#FAF8F4] px-3 py-1.5 font-mono text-xs font-medium text-[#3B4F33]"
                  >
                    Copied ✓
                  </motion.span>
                )}
              </AnimatePresence>
            </div>

            {/* Social Links */}
            <div className="mt-10 pt-7 border-t border-[#1C261B]/[0.14]">
              <div className="font-mono text-[10px] uppercase tracking-widest text-[#4F5D4A]">
                PROFILES &amp; CODE
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2.5 sm:max-w-sm">
                {SOCIAL_LINKS.map((link) => (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-xl border border-[#1C261B]/[0.14] bg-[#FAF8F4] px-3.5 py-2.5 text-sm font-medium text-[#1C261B] transition-colors hover:border-[#3B4F33] hover:bg-[#E6E1D6]/60"
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-[#4F5D4A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#3B4F33]"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Validated Contact Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#1C261B]/[0.15] bg-[#FAF8F4] p-6 sm:p-8 shadow-[0_18px_40px_-20px_rgba(28,38,27,0.12)]">
              {submittedMailto ? (
                <div className="py-6 space-y-4">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#3B4F33] text-[#FAF8F4]">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#1C261B]">
                    Brief prepared for dispatch.
                  </h3>
                  <p className="text-sm leading-relaxed text-[#4F5D4A]">
                    Your email client has been prompted with your message to{' '}
                    <span className="font-mono text-[#1C261B]">{PROFILE.email}</span>. If
                    it did not open automatically, click below or copy the address directly.
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={submittedMailto}
                      className="inline-flex items-center gap-2 rounded-full bg-[#3B4F33] px-5 py-2.5 text-sm font-medium text-[#FAF8F4] transition-colors hover:bg-[#2C3C26]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Open email draft</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedMailto(null);
                        setName('');
                        setEmail('');
                        setBrief('');
                        setErrors({});
                      }}
                      className="rounded-full border border-[#1C261B]/20 px-5 py-2.5 text-sm font-medium text-[#1C261B] transition-colors hover:bg-[#E6E1D6]"
                    >
                      Send another message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-mono text-xs font-medium uppercase tracking-wider text-[#1C261B]"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                        }}
                        placeholder="Alex Rivera"
                        aria-invalid={Boolean(errors.name)}
                        className="mt-2 w-full rounded-xl border border-[#1C261B]/20 bg-[#F2EFE9]/55 px-4 py-3 text-sm text-[#1C261B] placeholder:text-[#4F5D4A]/60 transition-colors focus:border-[#3B4F33] focus:bg-[#FAF8F4] focus:outline-none"
                      />
                      {errors.name && (
                        <p className="mt-1.5 font-mono text-xs text-[#8B2E2E]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-mono text-xs font-medium uppercase tracking-wider text-[#1C261B]"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                        }}
                        placeholder="alex@company.com"
                        aria-invalid={Boolean(errors.email)}
                        className="mt-2 w-full rounded-xl border border-[#1C261B]/20 bg-[#F2EFE9]/55 px-4 py-3 text-sm text-[#1C261B] placeholder:text-[#4F5D4A]/60 transition-colors focus:border-[#3B4F33] focus:bg-[#FAF8F4] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1.5 font-mono text-xs text-[#8B2E2E]">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-brief"
                      className="block font-mono text-xs font-medium uppercase tracking-wider text-[#1C261B]"
                    >
                      Project Brief
                    </label>
                    <textarea
                      id="contact-brief"
                      name="brief"
                      rows={4}
                      value={brief}
                      onChange={(e) => {
                        setBrief(e.target.value);
                        if (errors.brief) setErrors((p) => ({ ...p, brief: undefined }));
                      }}
                      placeholder="Describe the prediction problem, dataset context, or team role..."
                      aria-invalid={Boolean(errors.brief)}
                      className="mt-2 w-full resize-y rounded-xl border border-[#1C261B]/20 bg-[#F2EFE9]/55 px-4 py-3 text-sm text-[#1C261B] placeholder:text-[#4F5D4A]/60 transition-colors focus:border-[#3B4F33] focus:bg-[#FAF8F4] focus:outline-none"
                    />
                    {errors.brief && (
                      <p className="mt-1.5 font-mono text-xs text-[#8B2E2E]">
                        {errors.brief}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-1">
                    <span className="font-mono text-[11px] text-[#4F5D4A]">
                      Direct mailto dispatch to {PROFILE.email}
                    </span>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#3B4F33] px-6 py-3 text-sm font-medium text-[#FAF8F4] transition-colors hover:bg-[#2C3C26] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B4F33] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F4]"
                    >
                      <span>Send brief</span>
                      <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Deep Forest Olive Grounded Copyright Bar */}
      <div className="w-full bg-[#1C261B] text-[#C8D6AE] border-t border-[#F2EFE9]/[0.14]">
        <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-3 px-4 py-6 sm:px-6 lg:px-8 text-xs">
          <p className="font-mono text-center sm:text-left">
            © 2026 Emil Joseph. Crafted with precision.
          </p>
          <div className="flex items-center gap-5 font-mono">
            <button
              type="button"
              onClick={onOpenResume}
              className="text-[#C8D6AE] underline decoration-[#C8D6AE]/40 underline-offset-4 transition-colors hover:text-[#F2EFE9]"
            >
              View resume
            </button>
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-[#C8D6AE]/80 transition-colors hover:text-[#F2EFE9]"
            >
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
