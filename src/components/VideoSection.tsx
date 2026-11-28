import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Pause, Play } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/gymData';
import { MagneticButton } from './MagneticButton';
import { SafeImage } from './SafeImage';

gsap.registerPlugin(ScrollTrigger);

interface CinematicSectionProps {
  onExploreGallery: () => void;
}

export const CinematicSection: React.FC<CinematicSectionProps> = ({
  onExploreGallery,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.play().catch(() => {});
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      if (bgRef.current) {
        gsap.fromTo(
          bgRef.current,
          { yPercent: -10, scale: 1.12 },
          {
            yPercent: 10,
            scale: 1.12,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          }
        );
      }

      gsap.from('.cinematic-type', {
        y: 50,
        opacity: 0,
        duration: 0.9,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 72%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const togglePlayback = () => {
    const next = !isPlaying;
    setIsPlaying(next);
    if (videoRef.current && videoReady) {
      if (next) {
        videoRef.current.play().catch(() => {});
      } else {
        videoRef.current.pause();
      }
    }
  };

  return (
    <section
      ref={sectionRef}
      aria-label="AVERO Training Ethos"
      className="relative w-full min-h-[76vh] sm:min-h-[82vh] flex items-center justify-center overflow-hidden bg-[#080808] border-y border-white/10"
    >
      {/* Parallax Looping Video + Bespoke Photography Layer */}
      <div
        ref={bgRef}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <SafeImage
          src={MEDIA_ASSETS.cinematicImage}
          alt="Chalked athletic hands gripping a matte black Olympic barbell under dramatic spotlight"
          className={`w-full h-full object-cover object-center brightness-[0.6] animate-ken-burns ${
            isPlaying ? '' : 'animate-ken-burns-paused'
          }`}
        />

        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={MEDIA_ASSETS.cinematicImage}
          onCanPlay={() => setVideoReady(true)}
          aria-hidden="true"
          className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ${
            videoReady ? 'opacity-70' : 'opacity-0'
          }`}
        >
          {MEDIA_ASSETS.cinematicVideoSources.map((src) => (
            <source key={src} src={src} type="video/mp4" />
          ))}
        </video>
      </div>

      {/* Measured High-Contrast Scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-gradient-to-b from-[#080808]/80 via-[#080808]/45 to-[#080808]/88"
      />

      {/* Center Dramatic Content */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-24 text-center flex flex-col items-center">
        <p className="cinematic-type text-xs font-mono uppercase tracking-[0.26em] text-[#C6FF00] mb-6">
          THE AVERO STANDARD
        </p>

        <h2 className="cinematic-type font-display font-bold uppercase text-[clamp(3rem,8.5vw,7.5rem)] leading-[0.92] tracking-[-0.015em] text-white max-w-5xl mb-7">
          NO EXCUSES.
          <br />
          <span className="text-[#C6FF00]">JUST RESULTS.</span>
        </h2>

        <p className="cinematic-type text-base sm:text-lg text-[#D8D8D8] max-w-2xl leading-relaxed mb-10">
          Greatness is forged in the hours nobody sees. Step onto the floor with total
          conviction, calibrated steel, and zero compromise.
        </p>

        <div className="cinematic-type flex flex-wrap items-center justify-center gap-4">
          <MagneticButton variant="primary" size="lg" onClick={onExploreGallery}>
            <span>EXPLORE THE SANCTUARY</span>
            <ArrowUpRight className="w-4 h-4" />
          </MagneticButton>

          <button
            type="button"
            onClick={togglePlayback}
            className="inline-flex items-center gap-2.5 px-6 py-4 border border-white/25 bg-[#080808]/60 backdrop-blur-sm text-xs font-medium uppercase tracking-[0.16em] text-white hover:border-[#C6FF00] hover:text-[#C6FF00] transition-colors whitespace-nowrap shrink-0"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span>{isPlaying ? 'Pause Film' : 'Resume Film'}</span>
          </button>
        </div>
      </div>

      {/* Subtle Kinetic Strip at Bottom Edge */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 z-10 border-t border-white/10 bg-[#080808]/75 backdrop-blur-sm py-3 overflow-hidden"
      >
        <div className="flex w-max animate-marquee gap-12 text-xs font-mono uppercase tracking-[0.24em] text-white/60">
          {Array.from({ length: 8 }).map((_, idx) => (
            <span key={idx} className="flex items-center gap-12 whitespace-nowrap">
              <span>BUILT DIFFERENT</span>
              <span className="text-[#C6FF00]">/</span>
              <span>TRAIN DIFFERENT</span>
              <span className="text-[#C6FF00]">/</span>
              <span>AVERO FITNESS CLUB</span>
              <span className="text-[#C6FF00]">/</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
