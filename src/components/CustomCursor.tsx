import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export const CustomCursor: React.FC = () => {
  const outerRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [cursorState, setCursorState] = useState<'default' | 'pointer' | 'view'>('default');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReducedMotion) return;

    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled || !outerRef.current || !dotRef.current) return;

    const outer = outerRef.current;
    const dot = dotRef.current;

    const xOuter = gsap.quickTo(outer, 'x', { duration: 0.28, ease: 'power3.out' });
    const yOuter = gsap.quickTo(outer, 'y', { duration: 0.28, ease: 'power3.out' });
    const xDot = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power2.out' });
    const yDot = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power2.out' });

    let isVisible = false;

    const handleMove = (e: MouseEvent) => {
      if (!isVisible) {
        isVisible = true;
        gsap.to([outer, dot], { opacity: 1, duration: 0.2 });
      }
      xOuter(e.clientX);
      yOuter(e.clientY);
      xDot(e.clientX);
      yDot(e.clientY);

      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest('[data-cursor="view"]')) {
        setCursorState('view');
      } else if (target.closest('a, button, input, select, textarea, [role="button"]')) {
        setCursorState('pointer');
      } else {
        setCursorState('default');
      }
    };

    const handleLeave = () => {
      isVisible = false;
      gsap.to([outer, dot], { opacity: 0, duration: 0.2 });
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={outerRef}
        aria-hidden="true"
        className={`fixed top-0 left-0 z-[90] pointer-events-none -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 transition-[width,height,border-color,background-color] duration-200 ease-out flex items-center justify-center ${
          cursorState === 'view'
            ? 'w-16 h-16 border border-[#C6FF00] bg-[#C6FF00]/12 backdrop-blur-[2px]'
            : cursorState === 'pointer'
              ? 'w-10 h-10 border border-[#C6FF00]/80 bg-[#C6FF00]/8'
              : 'w-8 h-8 border border-white/35 bg-transparent'
        }`}
      >
        {cursorState === 'view' && (
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C6FF00]">
            View
          </span>
        )}
      </div>
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`fixed top-0 left-0 z-[91] pointer-events-none -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 transition-transform duration-150 ${
          cursorState === 'view'
            ? 'w-1.5 h-1.5 bg-[#C6FF00] scale-0'
            : cursorState === 'pointer'
              ? 'w-1.5 h-1.5 bg-[#C6FF00] scale-125'
              : 'w-1.5 h-1.5 bg-white scale-100'
        }`}
      />
    </>
  );
};
