import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Expand } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem } from '../data/gymData';
import { SafeImage } from './SafeImage';

gsap.registerPlugin(ScrollTrigger);

interface GallerySectionProps {
  onOpenLightbox: (index: number) => void;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ onOpenLightbox }) => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.gallery-reveal', {
        y: 36,
        opacity: 0,
        duration: 0.78,
        stagger: 0.08,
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
      id="gallery"
      ref={sectionRef}
      className="relative bg-[#080808] py-24 sm:py-32 border-t border-white/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="gallery-reveal text-xs font-medium uppercase tracking-[0.22em] text-[#C6FF00] mb-4">
              05. Architectural Spaces
            </p>
            <h2 className="gallery-reveal font-display font-bold uppercase text-[clamp(2.5rem,5.2vw,4.75rem)] leading-[0.95] tracking-[-0.01em] text-white">
              INSIDE THE SANCTUARY.
            </h2>
          </div>

          <p className="gallery-reveal text-sm sm:text-base text-[#A0A0A0] max-w-md leading-relaxed">
            Explore our custom-forged iron, conditioning turf lanes, and basalt recovery
            spaces. Select any frame for full-screen architectural detail.
          </p>
        </div>

        {/* Asymmetrical Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 auto-rows-[260px] sm:auto-rows-[290px] lg:auto-rows-[310px] gap-5">
          {GALLERY_ITEMS.map((item: GalleryItem, index: number) => (
            <button
              key={item.id}
              type="button"
              data-cursor="view"
              onClick={() => onOpenLightbox(index)}
              aria-label={`Open ${item.title} (${item.category}) in full screen`}
              className={`gallery-reveal group relative overflow-hidden bg-[#111111] border border-white/10 hover:border-[#C6FF00]/60 transition-colors duration-300 text-left focus-visible:ring-2 focus-visible:ring-[#C6FF00] ${item.spanClass}`}
            >
              <SafeImage
                src={item.image}
                alt={`${item.title} — ${item.category}`}
                className={`w-full h-full object-cover ${item.objectPosition || 'object-center'} transition-transform duration-700 ease-out group-hover:scale-107 brightness-[0.82] group-hover:brightness-[0.95]`}
              />

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-[#080808]/25 to-transparent opacity-85 group-hover:opacity-95 transition-opacity duration-300"
              />

              <div className="absolute top-4 right-4 w-9 h-9 border border-white/20 bg-[#080808]/60 backdrop-blur-sm flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:border-[#C6FF00] group-hover:text-[#C6FF00]">
                <Expand className="w-4 h-4" />
              </div>

              <div className="absolute bottom-5 left-6 right-6">
                <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#C6FF00] mb-1">
                  {item.category}
                </p>
                <h3 className="font-display text-2xl uppercase tracking-[0.03em] text-white leading-tight">
                  {item.title}
                </h3>
                <p className="text-xs text-[#CCCCCC] mt-1.5 line-clamp-1 opacity-85">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
