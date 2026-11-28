import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/gymData';
import { MagneticButton } from './MagneticButton';
import { SafeImage } from './SafeImage';

gsap.registerPlugin(ScrollTrigger);

interface FinalCtaSectionProps {
  onExploreExperience: () => void;
}

export const FinalCtaSection: React.FC<FinalCtaSectionProps> = ({
  onExploreExperience,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      if (bgRef.current) {
        gsap.fromTo(
          bgRef.current,
          { scale: 1.14, yPercent: -8 },
          {
            scale: 1.04,
            yPercent: 8,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.75,
            },
          }
        );
      }

      gsap.from('.cta-reveal', {
        y: 42,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 74%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Join AVERO Movement"
      className="relative min-h-[84vh] w-full flex items-center justify-center overflow-hidden bg-[#080808] border-t border-white/10"
    >
      {/* Dramatic Cinematic Backdrop */}
      <div ref={bgRef} className="absolute inset-0 z-0 will-change-transform">
        <SafeImage
          src={MEDIA_ASSETS.ctaImage}
          alt="Lone athlete standing illuminated in the center of AVERO's architectural obsidian gym hall"
          className="w-full h-full object-cover object-center brightness-[0.65]"
        />
      </div>

      {/* Measured Scrim + Subtle Architectural Spotlight Vignette */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-gradient-to-t from-[#080808] via-[#080808]/55 to-[#080808]/75"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(198, 255, 0, 0.1) 0%, rgba(8, 8, 8, 0) 58%)',
        }}
      />

      {/* Centered Monumental CTA Content */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-28 text-center flex flex-col items-center">
        <p className="cta-reveal text-xs font-mono uppercase tracking-[0.26em] text-[#C6FF00] mb-6">
          BUILT DIFFERENT. TRAIN DIFFERENT.
        </p>

        <h2 className="cta-reveal font-display font-bold uppercase text-[clamp(2.85rem,7.8vw,6.75rem)] leading-[0.94] tracking-[-0.015em] text-white max-w-5xl mb-7">
          YOUR STRONGEST SELF
          <br />
          <span className="text-[#C6FF00]">STARTS HERE.</span>
        </h2>

        <p className="cta-reveal text-lg sm:text-xl text-[#D8D8D8] max-w-xl leading-relaxed mb-11">
          Stop waiting for the perfect moment. Make today count.
        </p>

        <div className="cta-reveal">
          <MagneticButton variant="primary" size="lg" onClick={onExploreExperience}>
            <span>EXPLORE THE EXPERIENCE</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={2.25} />
          </MagneticButton>
        </div>
      </div>
    </section>
  );
};
