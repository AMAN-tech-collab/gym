import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, X } from 'lucide-react';
import { ProgramItem } from '../data/gymData';
import { SafeImage } from './SafeImage';

interface ProgramModalProps {
  program: ProgramItem | null;
  onClose: () => void;
}

export const ProgramModal: React.FC<ProgramModalProps> = ({ program, onClose }) => {
  useEffect(() => {
    if (!program) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [program, onClose]);

  return (
    <AnimatePresence>
      {program && (
        <motion.div
          key="program-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] bg-[#080808]/88 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          <motion.div
            key="program-modal-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="program-modal-title"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl bg-[#111111] border border-white/15 grid grid-cols-1 lg:grid-cols-12 overflow-hidden my-auto relative"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close program details"
              className="absolute top-4 right-4 z-20 w-10 h-10 border border-white/20 bg-[#080808]/85 text-white hover:border-[#C6FF00] hover:text-[#C6FF00] flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Left Visual */}
            <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-full bg-[#080808]">
              <SafeImage
                src={program.image}
                alt={program.title}
                className="w-full h-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#111111]/40"
              />
            </div>

            {/* Right Program Specification */}
            <div className="lg:col-span-7 p-6 sm:p-9 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[#C6FF00] mb-3">
                  <span>{program.index}</span>
                  <span aria-hidden="true" className="text-white/30">
                    ·
                  </span>
                  <span>{program.disciplineLabel}</span>
                </div>

                <h3
                  id="program-modal-title"
                  className="font-display font-bold text-3xl sm:text-4xl uppercase text-white mb-2 pr-8"
                >
                  {program.title}
                </h3>
                <p className="text-sm text-[#C6FF00]/90 mb-5">{program.tagline}</p>

                {/* Metrics Strip */}
                <div className="grid grid-cols-3 gap-4 py-4 border-y border-white/10 mb-6 font-mono text-xs tabular-nums">
                  <div>
                    <p className="text-[#A0A0A0] uppercase text-[10px] tracking-[0.16em]">
                      Duration
                    </p>
                    <p className="text-white mt-1">{program.duration}</p>
                  </div>
                  <div>
                    <p className="text-[#A0A0A0] uppercase text-[10px] tracking-[0.16em]">
                      Intensity
                    </p>
                    <p className="text-white mt-1">{program.intensity}</p>
                  </div>
                  <div>
                    <p className="text-[#A0A0A0] uppercase text-[10px] tracking-[0.16em]">
                      Cadence
                    </p>
                    <p className="text-white mt-1">{program.frequency}</p>
                  </div>
                </div>

                <p className="text-sm text-[#CCCCCC] leading-relaxed mb-6">
                  {program.description}
                </p>

                <div className="mb-6">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A0A0A0] mb-3">
                    Program Structure
                  </p>
                  <ul className="space-y-2.5">
                    {program.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-white/90">
                        <Check className="w-4 h-4 text-[#C6FF00] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="text-xs text-[#A0A0A0] mb-8">
                  <span className="font-mono uppercase tracking-[0.14em] text-white/70 mr-2">
                    Equipment:
                  </span>
                  {program.equipment.join(' · ')}
                </div>
              </div>

              <div className="flex items-center justify-end pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={onClose}
                  className="py-3.5 px-7 bg-[#C6FF00] text-[#080808] hover:bg-[#d6ff47] text-xs font-semibold uppercase tracking-[0.16em] transition-colors whitespace-nowrap"
                >
                  Close Overview
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
