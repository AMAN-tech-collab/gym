import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/gymData';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
          scrolled
            ? 'bg-[#080808]/92 backdrop-blur-md border-b border-white/10'
            : 'bg-gradient-to-b from-[#080808]/80 to-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-16 md:h-20 flex items-center justify-between gap-8">
          {/* Left: Single-element Brand Wordmark */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, 'home')}
            className="font-display text-2xl sm:text-[26px] font-bold tracking-[0.22em] text-white hover:text-[#C6FF00] transition-colors whitespace-nowrap shrink-0"
            aria-label="AVERO Home"
          >
            AVERO
          </a>

          {/* Center/Right: Clean Single-Line Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 xl:gap-9"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => handleLinkClick(e, link.id)}
                  className={`relative py-2 text-xs font-medium uppercase tracking-[0.16em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isActive ? 'text-white' : 'text-[#A0A0A0] hover:text-white'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="avero-nav-indicator"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#C6FF00]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Mobile Menu Trigger */}
          <div className="flex items-center lg:hidden shrink-0">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex items-center justify-center w-11 h-11 text-white border border-white/15 bg-[#111111]/80 hover:border-[#C6FF00] transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-nav"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-[#080808] pt-24 pb-10 px-6 flex flex-col justify-between lg:hidden overflow-y-auto"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-white/10">
              {NAV_LINKS.map((link, idx) => {
                const isActive = activeSection === link.id;
                return (
                  <motion.a
                    key={link.id}
                    href={`#${link.id}`}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.045, duration: 0.28 }}
                    onClick={(e) => handleLinkClick(e, link.id)}
                    className={`py-4 flex items-center justify-between font-display text-3xl tracking-[0.06em] uppercase transition-colors ${
                      isActive ? 'text-[#C6FF00]' : 'text-white hover:text-[#C6FF00]'
                    }`}
                  >
                    <span>{link.label}</span>
                    <span className="font-mono text-xs text-[#A0A0A0] tabular-nums">
                      0{idx + 1}
                    </span>
                  </motion.a>
                );
              })}
            </nav>

            <div className="pt-8 border-t border-white/10">
              <p className="text-xs tracking-[0.18em] uppercase text-[#A0A0A0]">
                Built Different. Train Different.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
