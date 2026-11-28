import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { PROGRAMS, ProgramItem } from '../data/gymData';
import { SafeImage } from './SafeImage';

gsap.registerPlugin(ScrollTrigger);

interface ProgramsSectionProps {
  onSelectProgram: (program: ProgramItem) => void;
}

type CategoryFilter =
  | 'All Programs'
  | 'Strength & Hypertrophy'
  | 'Conditioning'
  | 'Coaching & Recovery';

const CATEGORIES: CategoryFilter[] = [
  'All Programs',
  'Strength & Hypertrophy',
  'Conditioning',
  'Coaching & Recovery',
];

export const ProgramsSection: React.FC<ProgramsSectionProps> = ({ onSelectProgram }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All Programs');

  const visiblePrograms =
    activeCategory === 'All Programs'
      ? PROGRAMS
      : PROGRAMS.filter((p) => p.category === activeCategory);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.programs-header-reveal', {
        y: 32,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="programs"
      ref={sectionRef}
      className="relative bg-[#111111] py-24 sm:py-32 border-t border-white/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header + Interactive Category Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div className="max-w-2xl">
            <p className="programs-header-reveal text-xs font-medium uppercase tracking-[0.22em] text-[#C6FF00] mb-4">
              02. Training Disciplines
            </p>
            <h2 className="programs-header-reveal font-display font-bold uppercase text-[clamp(2.5rem,5.2vw,4.75rem)] leading-[0.95] tracking-[-0.01em] text-white mb-5">
              FIND YOUR STRENGTH.
            </h2>
            <p className="programs-header-reveal text-base text-[#A0A0A0] leading-relaxed max-w-xl">
              Six signature training disciplines crafted to build raw strength, athletic
              engine, and restorative longevity. Select any discipline to explore its
              architecture and equipment profile.
            </p>
          </div>

          {/* Functional Segmented Category Filter */}
          <div
            role="tablist"
            aria-label="Filter training programs"
            className="programs-header-reveal flex flex-wrap items-center gap-1.5 p-1.5 bg-[#080808] border border-white/10 self-start lg:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 text-xs font-medium tracking-[0.1em] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isSelected
                      ? 'bg-[#C6FF00] text-[#080808] font-semibold'
                      : 'text-[#A0A0A0] hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Programs Image Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {visiblePrograms.map((program, idx) => (
            <motion.button
              key={program.id}
              layout
              type="button"
              data-cursor="view"
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              onClick={() => onSelectProgram(program)}
              className="group relative text-left overflow-hidden bg-[#080808] border border-white/10 hover:border-[#C6FF00]/60 transition-colors duration-300 aspect-[4/5] sm:aspect-[4/4.4] flex flex-col justify-between p-6 sm:p-7 focus-visible:ring-2 focus-visible:ring-[#C6FF00]"
            >
              {/* Background Workout Photography with Hover Zoom */}
              <div className="absolute inset-0 z-0 overflow-hidden">
                <SafeImage
                  src={program.image}
                  alt={`${program.title} training at AVERO`}
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-108 brightness-[0.78] group-hover:brightness-[0.88]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/45 to-[#080808]/30 transition-opacity duration-300"
                />
              </div>

              {/* Top Row: Clean Unboxed Category Metadata + Animated Arrow */}
              <div className="relative z-10 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.16em] text-white/85 group-hover:text-[#C6FF00] transition-colors duration-200">
                  <span className="tabular-nums">{program.index}</span>
                  <span aria-hidden="true" className="text-white/35">
                    ·
                  </span>
                  <span>{program.disciplineLabel}</span>
                </div>

                <span className="w-10 h-10 border border-white/20 bg-[#080808]/55 backdrop-blur-sm flex items-center justify-center text-white group-hover:bg-[#C6FF00] group-hover:border-[#C6FF00] group-hover:text-[#080808] transition-all duration-300">
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={2}
                  />
                </span>
              </div>

              {/* Bottom Content */}
              <div className="relative z-10 pt-10">
                <div className="flex items-center gap-2 text-xs text-white/70 mb-2.5 font-mono tabular-nums">
                  <span>{program.duration}</span>
                  <span aria-hidden="true" className="text-white/35">
                    /
                  </span>
                  <span>{program.intensity}</span>
                </div>

                <h3 className="font-display font-bold text-3xl sm:text-[32px] uppercase tracking-[0.02em] text-white group-hover:text-[#C6FF00] transition-colors duration-200 leading-none mb-2.5">
                  {program.title}
                </h3>

                <p className="text-sm text-[#D0D0D0] leading-relaxed">
                  {program.tagline}
                </p>

                <div className="mt-5 pt-4 border-t border-white/15 flex items-center justify-between text-xs uppercase tracking-[0.18em] text-white/80 group-hover:text-white transition-colors">
                  <span>Explore Discipline</span>
                  <span className="text-[#C6FF00] font-mono text-[11px] opacity-80 group-hover:opacity-100">
                    {program.frequency}
                  </span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
};
