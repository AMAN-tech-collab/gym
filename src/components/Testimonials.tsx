import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/gymData';
import { SafeImage } from './SafeImage';

export const TestimonialsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);

  const current = TESTIMONIALS[activeIndex];

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleSelect = (idx: number) => {
    setDirection(idx > activeIndex ? 1 : -1);
    setActiveIndex(idx);
  };

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const interval = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6500);
    return () => window.clearInterval(interval);
  }, [paused]);

  return (
    <section
      aria-label="Member Testimonials"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative bg-[#111111] py-24 sm:py-32 border-t border-white/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#C6FF00] mb-4">
              06. Member Voices
            </p>
            <h2 className="font-display font-bold uppercase text-[clamp(2.5rem,5.2vw,4.75rem)] leading-[0.95] tracking-[-0.01em] text-white">
              REAL PEOPLE. REAL PROGRESS.
            </h2>
          </div>

          {/* Carousel Controls */}
          <div className="flex items-center gap-3 self-start md:self-auto">
            <span className="font-mono text-xs tracking-[0.2em] text-[#A0A0A0] mr-2 tabular-nums">
              0{activeIndex + 1} / 0{TESTIMONIALS.length}
            </span>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous member story"
              className="w-12 h-12 border border-white/15 bg-[#080808] text-white hover:border-[#C6FF00] hover:text-[#C6FF00] flex items-center justify-center transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next member story"
              className="w-12 h-12 border border-white/15 bg-[#080808] text-white hover:border-[#C6FF00] hover:text-[#C6FF00] flex items-center justify-center transition-colors"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Carousel Stage */}
        <div className="relative bg-[#080808] border border-white/10 p-7 sm:p-10 lg:p-14 overflow-hidden">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: direction * 36 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -36 }}
              transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
            >
              {/* Left: Member Portrait & Attribution */}
              <div className="lg:col-span-4 flex flex-row lg:flex-col items-center lg:items-start gap-6">
                <div className="w-24 h-24 sm:w-32 sm:h-32 lg:w-56 lg:h-56 shrink-0 overflow-hidden bg-[#111111] border border-white/15">
                  <SafeImage
                    src={current.image}
                    alt={`${current.name}, ${current.membership}`}
                    className={`w-full h-full object-cover ${current.imagePosition || 'object-center'}`}
                  />
                </div>
                <div>
                  <h3 className="font-display font-bold text-2xl sm:text-3xl uppercase tracking-[0.03em] text-white">
                    {current.name}
                  </h3>
                  <p className="text-sm text-[#A0A0A0] mt-1">{current.role}</p>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-[#C6FF00] mt-3 tabular-nums">
                    <span>{current.membership}</span>
                    <span aria-hidden="true" className="text-white/30">
                      ·
                    </span>
                    <span className="text-white/70">{current.tenure}</span>
                  </div>
                </div>
              </div>

              {/* Right: Verified Rating, Outcome & Quote */}
              <div className="lg:col-span-8 flex flex-col justify-between">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                  <div
                    className="flex items-center gap-1"
                    aria-label={`Rated ${current.rating} out of 5 stars`}
                  >
                    {Array.from({ length: current.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-4 h-4 fill-[#C6FF00] text-[#C6FF00]"
                      />
                    ))}
                    <span className="ml-2 font-mono text-xs text-white/75 tabular-nums">
                      5.0
                    </span>
                  </div>

                  <Quote className="w-8 h-8 text-white/15" strokeWidth={1.5} />
                </div>

                <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.14em] text-[#C6FF00] mb-5">
                  Result — {current.outcome}
                </p>

                <blockquote className="text-xl sm:text-2xl lg:text-[26px] text-white leading-relaxed font-normal mb-8">
                  “{current.quote}”
                </blockquote>

                <p className="text-xs text-[#A0A0A0]/70 tracking-wide">
                  Illustrative demo member story · AVERO Fitness Club
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Direct Member Selector Tabs */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {TESTIMONIALS.map((item, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(idx)}
                className={`p-4 text-left border transition-colors duration-200 ${
                  isSelected
                    ? 'bg-[#080808] border-[#C6FF00] text-white'
                    : 'bg-[#0C0C0C] border-white/10 text-[#A0A0A0] hover:border-white/25 hover:text-white'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-display text-lg uppercase tracking-[0.04em]">
                    {item.name}
                  </span>
                  <span className="font-mono text-[11px] tabular-nums text-[#C6FF00]">
                    0{idx + 1}
                  </span>
                </div>
                <p className="text-xs text-[#A0A0A0] truncate">{item.outcome}</p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
