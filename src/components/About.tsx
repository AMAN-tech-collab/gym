import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { ABOUT_STATS, MEDIA_ASSETS } from '../data/gymData';
import { MagneticButton } from './MagneticButton';
import { SafeImage } from './SafeImage';

gsap.registerPlugin(ScrollTrigger);

interface AboutSectionProps {
  onExplorePrograms: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onExplorePrograms }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const statsContainerRef = useRef<HTMLDivElement>(null);
  const [counts, setCounts] = useState<Record<string, number>>(() =>
    ABOUT_STATS.reduce<Record<string, number>>((acc, s) => {
      acc[s.id] = 0;
      return acc;
    }, {})
  );

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setCounts(
        ABOUT_STATS.reduce<Record<string, number>>((acc, s) => {
          acc[s.id] = s.value;
          return acc;
        }, {})
      );
      return;
    }

    const ctx = gsap.context(() => {
      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { yPercent: -6, scale: 1.08 },
          {
            yPercent: 6,
            scale: 1.08,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          }
        );
      }

      gsap.from('.about-reveal', {
        y: 36,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });

      if (statsContainerRef.current) {
        ScrollTrigger.create({
          trigger: statsContainerRef.current,
          start: 'top 84%',
          once: true,
          onEnter: () => {
            ABOUT_STATS.forEach((stat) => {
              const obj = { val: 0 };
              gsap.to(obj, {
                val: stat.value,
                duration: 1.65,
                ease: 'power2.out',
                onUpdate: () => {
                  setCounts((prev) => ({
                    ...prev,
                    [stat.id]: Math.round(obj.val),
                  }));
                },
              });
            });
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-[#080808] py-24 sm:py-32 border-t border-white/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Split-Screen Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left: Large Cinematic Gym Architecture Image */}
          <div className="lg:col-span-6 relative overflow-hidden bg-[#111111] border border-white/10 min-h-[380px] sm:min-h-[480px] lg:min-h-[580px]">
            <div ref={imageRef} className="w-full h-full will-change-transform">
              <SafeImage
                src={MEDIA_ASSETS.aboutImage}
                alt="AVERO private luxury gym floor with monolithic basalt columns and custom black strength racks"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#080808]/75 via-transparent to-transparent pointer-events-none"
            />
            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-xs uppercase tracking-[0.18em] text-white/80">
              <span>Flagship Performance Floor</span>
              <span className="font-mono text-[#C6FF00] tabular-nums">28,000 SQ FT</span>
            </div>
          </div>

          {/* Right: Brand Manifesto & Pillars */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="about-reveal text-xs font-medium uppercase tracking-[0.22em] text-[#C6FF00] mb-5">
                01. About AVERO
              </p>

              <h2 className="about-reveal font-display font-bold uppercase text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.98] tracking-[-0.01em] text-white mb-7">
                MORE THAN A GYM.
                <br />
                <span className="text-white/90">A MOVEMENT.</span>
              </h2>

              <p className="about-reveal text-lg sm:text-xl text-[#D4D4D4] leading-relaxed max-w-xl mb-6">
                AVERO is where discipline meets determination. Every rep, every drop of
                sweat, every challenge takes you closer to your strongest self.
              </p>

              <p className="about-reveal text-sm sm:text-base text-[#A0A0A0] leading-relaxed max-w-xl mb-10">
                Engineered for athletes, founders, and relentless minds, our sanctuary
                eliminates noise and replaces it with calibrated competition iron,
                architectural calm, and coaching grounded in human performance science.
              </p>

              {/* Editorial Principles */}
              <div className="about-reveal grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8 border-t border-white/10 mb-10">
                <div>
                  <h3 className="font-display text-lg uppercase tracking-[0.06em] text-white mb-2">
                    Architectural Precision
                  </h3>
                  <p className="text-sm text-[#A0A0A0] leading-relaxed">
                    Acoustic dampening, calibrated matte steel, and glare-free spotlighting
                    tuned for uninterrupted focus.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-lg uppercase tracking-[0.06em] text-white mb-2">
                    Measured Progression
                  </h3>
                  <p className="text-sm text-[#A0A0A0] leading-relaxed">
                    Structured strength blocks, mobility baselines, and recovery protocols
                    built around tangible outcomes.
                  </p>
                </div>
              </div>
            </div>

            <div className="about-reveal flex flex-wrap items-center gap-6">
              <MagneticButton variant="primary" size="md" onClick={onExplorePrograms}>
                <span>EXPLORE PROGRAMS</span>
                <ArrowUpRight className="w-4 h-4" />
              </MagneticButton>
              <span className="text-xs uppercase tracking-[0.18em] text-[#A0A0A0]">
                Open Daily · 05:00 – 23:00
              </span>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Count-Up Statistics Strip */}
        <div
          ref={statsContainerRef}
          className="mt-16 lg:mt-20 pt-12 border-t border-white/10"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {ABOUT_STATS.map((stat) => (
              <div
                key={stat.id}
                className="flex flex-col justify-between p-6 bg-[#111111] border border-white/10"
              >
                <div className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white tabular-nums mb-3">
                  <span className="text-[#C6FF00]">{counts[stat.id]}</span>
                  <span>{stat.suffix}</span>
                </div>
                <div>
                  <p className="font-display text-lg uppercase tracking-[0.06em] text-white">
                    {stat.label}
                  </p>
                  <p className="text-xs text-[#A0A0A0] mt-1">{stat.sublabel}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-[#A0A0A0]/70 tracking-wide">
            Illustrative AVERO Fitness Club demonstration benchmarks.
          </p>
        </div>
      </div>
    </section>
  );
};
