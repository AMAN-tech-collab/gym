import React, { useRef, useState } from 'react';

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  strength?: number;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  strength = 0.24,
  variant = 'primary',
  size = 'md',
  className = '',
  onMouseMove,
  onMouseLeave,
  ...props
}) => {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      onMouseMove?.(e);
      return;
    }
    const el = buttonRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (e.clientY - (rect.top + rect.height / 2)) * strength;
    setOffset({ x, y });
    onMouseMove?.(e);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    setOffset({ x: 0, y: 0 });
    onMouseLeave?.(e);
  };

  const variantClasses: Record<NonNullable<MagneticButtonProps['variant']>, string> = {
    primary:
      'bg-[#C6FF00] text-[#080808] hover:bg-[#d6ff47] active:scale-[0.98] font-semibold',
    secondary:
      'bg-transparent text-white border border-white/25 hover:border-[#C6FF00] hover:text-[#C6FF00] active:scale-[0.98] font-medium',
    ghost:
      'bg-white/5 text-white border border-white/10 hover:bg-white/10 hover:border-white/25 active:scale-[0.98] font-medium',
  };

  const sizeClasses: Record<NonNullable<MagneticButtonProps['size']>, string> = {
    sm: 'px-5 py-2.5 text-xs tracking-[0.14em]',
    md: 'px-7 py-3.5 text-xs tracking-[0.16em]',
    lg: 'px-9 py-4 text-sm tracking-[0.16em]',
  };

  return (
    <button
      ref={buttonRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
      }}
      className={`inline-flex items-center justify-center gap-2.5 uppercase whitespace-nowrap shrink-0 transition-[transform,background-color,color,border-color] duration-200 ease-out select-none ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
