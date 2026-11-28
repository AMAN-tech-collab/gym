import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/gymData';
import { SafeImage } from './SafeImage';

interface LightboxModalProps {
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  activeIndex,
  onClose,
  onChangeIndex,
}) => {
  const isOpen = activeIndex !== null;
  const item = isOpen ? GALLERY_ITEMS[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % GALLERY_ITEMS.length);
      }
      if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, activeIndex, onClose, onChangeIndex]);

  return (
    <AnimatePresence>
      {isOpen && item && activeIndex !== null && (
        <motion.div
          key="gallery-lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          className="fixed inset-0 z-[85] bg-[#080808]/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8"
        >
          {/* Top Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-6xl w-full mx-auto flex items-center justify-between gap-4"
          >
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#C6FF00] tabular-nums">
              0{activeIndex + 1} / 0{GALLERY_ITEMS.length} · {item.category}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close gallery lightbox"
              className="w-11 h-11 border border-white/20 bg-[#111111] text-white hover:border-[#C6FF00] hover:text-[#C6FF00] flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Main Image Stage */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl w-full mx-auto my-6 flex-1 flex items-center justify-center min-h-0"
          >
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-h-[70vh] overflow-hidden border border-white/15 bg-[#111111]"
            >
              <SafeImage
                src={item.image}
                alt={item.title}
                className="w-full max-h-[70vh] object-contain bg-[#080808]"
              />
            </motion.div>
          </div>

          {/* Caption + Prev/Next Controls */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-6xl w-full mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-white/10 pt-5"
          >
            <div>
              <h3 className="font-display text-2xl sm:text-3xl uppercase text-white">
                {item.title}
              </h3>
              <p className="text-sm text-[#A0A0A0] mt-1">{item.caption}</p>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() =>
                  onChangeIndex(
                    (activeIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
                  )
                }
                aria-label="Previous gallery image"
                className="w-12 h-12 border border-white/20 bg-[#111111] text-white hover:border-[#C6FF00] hover:text-[#C6FF00] flex items-center justify-center transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  onChangeIndex((activeIndex + 1) % GALLERY_ITEMS.length)
                }
                aria-label="Next gallery image"
                className="w-12 h-12 border border-white/20 bg-[#111111] text-white hover:border-[#C6FF00] hover:text-[#C6FF00] flex items-center justify-center transition-colors"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
