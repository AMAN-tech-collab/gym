import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Instagram, Linkedin, Twitter } from 'lucide-react';
import { TRAINERS, TrainerItem } from '../data/gymData';
import { SafeImage } from './SafeImage';

gsap.registerPlugin(ScrollTrigger);

interface TrainersSectionProps {
  onSelectTrainer: (trainer: TrainerItem) => void;
}

export const TrainersSection: React.FC<TrainersSectionProps> = ({ onSelectTrainer }) => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.trainer-reveal', {
        y: 36,
        opacity: 0,
        duration: 0.78,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="trainers"
      ref={sectionRef}
      className="relative bg-[#080808] py-24 sm:py-32"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="trainer-reveal text-xs font-medium uppercase tracking-[0.22em] text-[#C6FF00] mb-4">
              03. Coaching Faculty
            </p>
            <h2 className="trainer-reveal font-display font-bold uppercase text-[clamp(2.5rem,5.2vw,4.75rem)] leading-[0.95] tracking-[-0.01em] text-white">
              TRAIN WITH THE BEST.
            </h2>
          </div>

          <p className="trainer-reveal text-sm sm:text-base text-[#A0A0A0] max-w-md leading-relaxed">
            Every AVERO coach holds elite performance credentials and works closely with
            members to engineer measurable strength, speed, and longevity.
          </p>
        </div>

        {/* 3 Premium Trainer Profile Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
          {TRAINERS.map((trainer) => (
            <article
              key={trainer.id}
              className="trainer-reveal group bg-[#111111] border border-white/10 hover:border-[#C6FF00]/55 transition-colors duration-300 flex flex-col overflow-hidden"
            >
              {/* Portrait Frame */}
              <button
                type="button"
                data-cursor="view"
                onClick={() => onSelectTrainer(trainer)}
                className="relative aspect-[3/4] w-full overflow-hidden bg-[#080808] text-left focus-visible:ring-2 focus-visible:ring-[#C6FF00]"
                aria-label={`View profile for ${trainer.name}`}
              >
                <SafeImage
                  src={trainer.image}
                  alt={`${trainer.name} — ${trainer.specialization}`}
                  className="w-full h-full object-cover object-top grayscale-[28%] group-hover:grayscale-0 transition-all duration-700 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/15 to-transparent"
                />
                <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between text-xs font-mono uppercase tracking-[0.16em] text-white/85">
                  <span className="tabular-nums">{trainer.experience}</span>
                  <span className="inline-flex items-center gap-1 text-[#C6FF00] opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    <span>Dossier</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </button>

              {/* Trainer Details */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#C6FF00] mb-2">
                    {trainer.specialization}
                  </p>
                  <h3 className="font-display font-bold text-3xl uppercase tracking-[0.02em] text-white mb-1.5">
                    {trainer.name}
                  </h3>
                  <p className="text-sm text-[#A0A0A0] mb-6">{trainer.role}</p>
                </div>

                <div className="pt-5 border-t border-white/10 flex items-center justify-between gap-4">
                  {/* Social Icon Links (open coach profile modal with social handles) */}
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectTrainer(trainer)}
                      aria-label={`${trainer.name} Instagram profile`}
                      className="w-10 h-10 border border-white/15 flex items-center justify-center text-[#A0A0A0] hover:text-[#080808] hover:bg-[#C6FF00] hover:border-[#C6FF00] transition-colors duration-200"
                    >
                      <Instagram className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectTrainer(trainer)}
                      aria-label={`${trainer.name} LinkedIn profile`}
                      className="w-10 h-10 border border-white/15 flex items-center justify-center text-[#A0A0A0] hover:text-[#080808] hover:bg-[#C6FF00] hover:border-[#C6FF00] transition-colors duration-200"
                    >
                      <Linkedin className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectTrainer(trainer)}
                      aria-label={`${trainer.name} X profile`}
                      className="w-10 h-10 border border-white/15 flex items-center justify-center text-[#A0A0A0] hover:text-[#080808] hover:bg-[#C6FF00] hover:border-[#C6FF00] transition-colors duration-200"
                    >
                      <Twitter className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectTrainer(trainer)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.16em] text-white hover:text-[#C6FF00] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>View Profile</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
