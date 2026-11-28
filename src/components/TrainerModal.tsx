import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Instagram, Linkedin, Twitter, X } from 'lucide-react';
import { TrainerItem } from '../data/gymData';
import { SafeImage } from './SafeImage';

interface TrainerModalProps {
  trainer: TrainerItem | null;
  onClose: () => void;
}

export const TrainerModal: React.FC<TrainerModalProps> = ({ trainer, onClose }) => {
  const [copiedHandle, setCopiedHandle] = useState<string | null>(null);

  useEffect(() => {
    if (!trainer) return;
    setCopiedHandle(null);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [trainer, onClose]);

  const handleCopy = (label: string, handle: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(handle).catch(() => {});
    }
    setCopiedHandle(`${label}: ${handle}`);
    window.setTimeout(() => setCopiedHandle(null), 2400);
  };

  return (
    <AnimatePresence>
      {trainer && (
        <motion.div
          key="trainer-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] bg-[#080808]/88 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          <motion.div
            key="trainer-modal-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="trainer-modal-title"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl bg-[#111111] border border-white/15 grid grid-cols-1 md:grid-cols-12 overflow-hidden my-auto relative"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close coach profile"
              className="absolute top-4 right-4 z-20 w-10 h-10 border border-white/20 bg-[#080808]/85 text-white hover:border-[#C6FF00] hover:text-[#C6FF00] flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="md:col-span-5 relative min-h-[280px] md:min-h-full bg-[#080808]">
              <SafeImage
                src={trainer.image}
                alt={trainer.name}
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#C6FF00] mb-2">
                  {trainer.specialization} · {trainer.experience}
                </p>
                <h3
                  id="trainer-modal-title"
                  className="font-display font-bold text-3xl sm:text-4xl uppercase text-white mb-1 pr-8"
                >
                  {trainer.name}
                </h3>
                <p className="text-sm text-[#A0A0A0] mb-6">{trainer.role}</p>

                <p className="text-sm text-[#D4D4D4] leading-relaxed mb-6">
                  {trainer.bio}
                </p>

                <div className="mb-6">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A0A0A0] mb-3">
                    Credentials
                  </p>
                  <ul className="space-y-2">
                    {trainer.credentials.map((cred) => (
                      <li key={cred} className="flex items-center gap-2.5 text-sm text-white/90">
                        <Check className="w-4 h-4 text-[#C6FF00] shrink-0" />
                        <span>{cred}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Social Handles */}
                <div className="mb-7 pt-5 border-t border-white/10">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A0A0A0] mb-3">
                    Coach Channels (Click to copy handle)
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopy('Instagram', trainer.socials.instagram)}
                      className="inline-flex items-center gap-2 px-3 py-2 border border-white/15 bg-[#080808] text-xs text-white/85 hover:border-[#C6FF00] hover:text-[#C6FF00] transition-colors"
                    >
                      <Instagram className="w-3.5 h-3.5" />
                      <span>{trainer.socials.instagram}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCopy('LinkedIn', trainer.socials.linkedin)}
                      className="inline-flex items-center gap-2 px-3 py-2 border border-white/15 bg-[#080808] text-xs text-white/85 hover:border-[#C6FF00] hover:text-[#C6FF00] transition-colors"
                    >
                      <Linkedin className="w-3.5 h-3.5" />
                      <span>{trainer.socials.linkedin}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCopy('X', trainer.socials.x)}
                      className="inline-flex items-center gap-2 px-3 py-2 border border-white/15 bg-[#080808] text-xs text-white/85 hover:border-[#C6FF00] hover:text-[#C6FF00] transition-colors"
                    >
                      <Twitter className="w-3.5 h-3.5" />
                      <span>{trainer.socials.x}</span>
                    </button>
                  </div>
                  {copiedHandle && (
                    <p role="status" className="mt-2 text-xs font-mono text-[#C6FF00]">
                      Copied {copiedHandle}
                    </p>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="w-full py-3.5 px-6 bg-[#C6FF00] text-[#080808] hover:bg-[#d6ff47] text-xs font-semibold uppercase tracking-[0.16em] transition-colors flex items-center justify-center"
              >
                <span>CLOSE PROFILE</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
