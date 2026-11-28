import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, ArrowUpRight, Pause, Play } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/gymData';
import { MagneticButton } from './MagneticButton';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onExploreAvero: () => void;
  onDiscoverPrograms: () => void;
}

const HEADLINE_LINES = ['YOUR BODY.', 'YOUR LIMITS.', 'YOUR LEGACY.'];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreAvero,
  onDiscoverPrograms,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Autoplay restricted by browser policy; high-res Ken Burns layer remains active
      });
    }
  }, []);

  const handleToggleMotion = () => {
    const next = !isPlaying;
    setIsPlaying(next);
    const video = videoRef.current;
    if (video && videoReady) {
      if (next) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!sectionRef.current || !glowRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    glowRef.current.style.transform = `translate3d(${x - 240}px, ${y - 240}px, 0)`;
    glowRef.current.style.opacity = '1';
  };

  const handleMouseLeave = () => {
    if (glowRef.current) {
      glowRef.current.style.opacity = '0';
    }
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden bg-[#080808]"
    >
      {/* Background Media Stack: Bespoke High-Res Photography + Autoplay Muted Looping Video */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <SafeImage
          src={MEDIA_ASSETS.heroImage}
          alt="Athlete preparing for a heavy barbell deadlift inside AVERO luxury fitness club"
          loading="eager"
          className={`w-full h-full object-cover object-center brightness-[0.68] contrast-[1.08] animate-ken-burns ${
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
          poster={MEDIA_ASSETS.heroImage}
          onCanPlay={() => setVideoReady(true)}
          aria-hidden="true"
          className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ${
            videoReady ? 'opacity-75' : 'opacity-0'
          }`}
        >
          {MEDIA_ASSETS.heroVideoSources.map((src) => (
            <source key={src} src={src} type="video/mp4" />
          ))}
        </video>

        {/* Measured multi-stop scrim for crisp WCAG AA contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/55 to-[#080808]/50"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#080808]/88 via-[#080808]/45 to-transparent"
        />
      </div>

      {/* Desktop Mouse-Following Ambient Lime Glow */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="hidden lg:block pointer-events-none absolute top-0 left-0 z-[1] w-[480px] h-[480px] rounded-full opacity-0 transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(circle, rgba(198, 255, 0, 0.14) 0%, rgba(198, 255, 0, 0.04) 38%, rgba(8, 8, 8, 0) 70%)',
          willChange: 'transform',
        }}
      />

      {/* Floating Editorial Side Coordinate Accent (Desktop) */}
      <div
        aria-hidden="true"
        className="hidden xl:flex fixed-none absolute right-10 top-1/2 -translate-y-1/2 z-10 flex-col items-center gap-6 pointer-events-none select-none"
      >
        <span className="w-px h-16 bg-white/20" />
        <span
          className="font-mono text-[11px] tracking-[0.26em] uppercase text-white/55"
          style={{ writingMode: 'vertical-rl' }}
        >
          BUILT DIFFERENT · TRAIN DIFFERENT
        </span>
        <span className="w-px h-16 bg-[#C6FF00]/60" />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 pt-32 sm:pt-36 lg:pt-40 pb-14 flex-1 flex flex-col justify-center">
        <div className="max-w-4xl">
          {/* Unboxed Editorial Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-medium tracking-[0.22em] uppercase text-[#C6FF00] mb-6"
          >
            <span>AVERO FITNESS CLUB</span>
            <span aria-hidden="true" className="text-white/30">
              /
            </span>
            <span className="text-white/75">BUILT DIFFERENT. TRAIN DIFFERENT.</span>
          </motion.div>

          {/* Monumental Display Headline */}
          <h1 className="font-display font-bold uppercase tracking-[-0.015em] leading-[0.94] text-[clamp(3.25rem,8.4vw,7.25rem)] text-white mb-7">
            {HEADLINE_LINES.map((line, index) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.78,
                    delay: 0.14 + index * 0.11,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`block ${index === 2 ? 'text-[#C6FF00]' : 'text-white'}`}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="text-base sm:text-lg lg:text-xl text-[#D4D4D4] leading-relaxed max-w-xl mb-10 font-normal"
          >
            Push beyond ordinary. Build strength, discipline, and a stronger version of
            yourself.
          </motion.p>

          {/* Action Row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.56, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              variant="primary"
              size="lg"
              onClick={onExploreAvero}
            >
              <span>EXPLORE AVERO</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={2.25} />
            </MagneticButton>

            <MagneticButton
              variant="secondary"
              size="lg"
              onClick={onDiscoverPrograms}
            >
              <span>DISCOVER OUR PROGRAMS</span>
            </MagneticButton>
          </motion.div>
        </div>
      </div>

      {/* Bottom Hero Bar: Animated Scroll Indicator + Kinetic Motion Control */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 pb-8 flex items-end justify-between gap-6 border-t border-white/10 pt-5">
        <button
          type="button"
          onClick={onExploreAvero}
          className="group inline-flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-[#A0A0A0] hover:text-white transition-colors"
        >
          <span className="relative w-8 h-8 border border-white/20 group-hover:border-[#C6FF00] flex items-center justify-center transition-colors">
            <motion.span
              animate={{ y: [0, 3, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowDown className="w-3.5 h-3.5 text-[#C6FF00]" />
            </motion.span>
          </span>
          <span>Scroll to Explore</span>
        </button>

        <div className="hidden md:flex items-center gap-6 text-xs text-[#A0A0A0] tracking-[0.14em] uppercase">
          <span>Strength Architecture</span>
          <span aria-hidden="true" className="text-white/25">
            ·
          </span>
          <span>Private Coaching</span>
          <span aria-hidden="true" className="text-white/25">
            ·
          </span>
          <span>Recovery Sanctuary</span>
        </div>

        <button
          type="button"
          onClick={handleToggleMotion}
          aria-label={isPlaying ? 'Pause background reel' : 'Play background reel'}
          className="inline-flex items-center gap-2 px-3.5 py-2 text-[11px] font-mono uppercase tracking-[0.16em] text-white/80 hover:text-[#C6FF00] border border-white/15 hover:border-[#C6FF00]/60 bg-[#080808]/60 backdrop-blur-sm transition-colors whitespace-nowrap shrink-0"
        >
          {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          <span>{isPlaying ? 'Pause Reel' : 'Play Reel'}</span>
        </button>
      </div>
    </section>
  );
};
