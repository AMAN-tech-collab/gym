import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Mail } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const DEVELOPER_EMAIL = 'amankumarroy548@gmail.com';
const MAILTO_HREF = `mailto:${DEVELOPER_EMAIL}?subject=${encodeURIComponent(
  'Premium Website Inquiry — Inspired by AVERO'
)}`;

export const DeveloperCredit: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.dev-credit-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.72,
        stagger: 0.09,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 88%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Developer Contact and Project Handover"
      className="relative bg-[#0B0B0B] border-t border-white/12 py-16 sm:py-20"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="bg-[#111111] border border-white/12 p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-10">
          {/* Left Copy & Developer Identity */}
          <div className="max-w-2xl">
            <p className="dev-credit-reveal font-mono text-xs uppercase tracking-[0.22em] text-[#C6FF00] mb-4">
              Design &amp; Development Credit
            </p>

            <h2 className="dev-credit-reveal font-display font-bold uppercase text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[0.96] tracking-[-0.01em] text-white mb-4">
              LOVE THIS WEBSITE DESIGN?
            </h2>

            <p className="dev-credit-reveal text-base sm:text-lg text-[#E2E2E2] leading-relaxed mb-2">
              Want a similar premium website for your brand or business?
            </p>

            <p className="dev-credit-reveal text-sm sm:text-base text-[#A0A0A0] leading-relaxed mb-7">
              Let&apos;s build something extraordinary together.
            </p>

            <div className="dev-credit-reveal flex flex-wrap items-center gap-x-5 gap-y-2 text-sm pt-5 border-t border-white/10">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A0A0A0]">
                  Developer
                </span>
                <span aria-hidden="true" className="text-white/25">
                  ·
                </span>
                <span className="font-medium text-white">Aman Kumar</span>
              </div>

              <span aria-hidden="true" className="hidden sm:inline text-white/20">
                /
              </span>

              <a
                href={`mailto:${DEVELOPER_EMAIL}`}
                className="inline-flex items-center gap-2 text-[#C6FF00] hover:text-[#d6ff47] transition-colors font-mono text-xs sm:text-sm underline decoration-[#C6FF00]/40 underline-offset-4 hover:decoration-[#C6FF00]"
              >
                <Mail className="w-3.5 h-3.5 shrink-0" />
                <span>{DEVELOPER_EMAIL}</span>
              </a>
            </div>
          </div>

          {/* Right Prominent Mailto CTA */}
          <div className="dev-credit-reveal flex flex-col sm:items-start lg:items-end gap-3 shrink-0">
            <a
              href={MAILTO_HREF}
              className="inline-flex items-center justify-center gap-3 px-9 py-4 bg-[#C6FF00] text-[#080808] hover:bg-[#d6ff47] active:scale-[0.98] text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] whitespace-nowrap shrink-0 transition-[transform,background-color] duration-200"
            >
              <Mail className="w-4 h-4" strokeWidth={2.25} />
              <span>CONTACT DEVELOPER</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={2.25} />
            </a>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A0A0A0]">
              Direct Email · Fast Response
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
