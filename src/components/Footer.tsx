import React, { useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Youtube,
} from 'lucide-react';
import { NAV_LINKS } from '../data/gymData';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [socialToast, setSocialToast] = useState<string | null>(null);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmed)) {
      setError('Enter a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
  };

  const handleSocialClick = (platform: string, handle: string) => {
    setSocialToast(`${platform} · ${handle} (Demo link)`);
    window.setTimeout(() => {
      setSocialToast((curr) => (curr?.startsWith(platform) ? null : curr));
    }, 3000);
  };

  return (
    <footer className="bg-[#080808] border-t border-white/10 pt-20 pb-12">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Top Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10 pb-16 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="font-display text-3xl font-bold tracking-[0.22em] text-white hover:text-[#C6FF00] transition-colors inline-block mb-4"
            >
              AVERO
            </a>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C6FF00] mb-4">
              BUILT DIFFERENT. TRAIN DIFFERENT.
            </p>
            <p className="text-sm text-[#A0A0A0] leading-relaxed max-w-sm mb-7">
              An international luxury fitness sanctuary dedicated to calibrated strength,
              elite coaching, and intentional athletic longevity.
            </p>

            {/* Social Media Links */}
            <div className="flex items-center gap-2.5">
              {[
                { name: 'Instagram', handle: '@averofitnessclub', icon: Instagram },
                { name: 'YouTube', handle: 'AVERO Performance', icon: Youtube },
                { name: 'LinkedIn', handle: 'AVERO Fitness Club', icon: Linkedin },
              ].map(({ name, handle, icon: Icon }) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => handleSocialClick(name, handle)}
                  aria-label={`AVERO on ${name}`}
                  className="w-10 h-10 border border-white/15 bg-[#111111] text-[#A0A0A0] hover:text-[#080808] hover:bg-[#C6FF00] hover:border-[#C6FF00] flex items-center justify-center transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </button>
              ))}
            </div>
            {socialToast && (
              <p
                role="status"
                className="mt-3 text-xs font-mono text-[#C6FF00] tracking-wide"
              >
                {socialToast}
              </p>
            )}
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-base uppercase tracking-[0.14em] text-white mb-5">
              Navigation
            </h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.id);
                    }}
                    className="text-sm text-[#A0A0A0] hover:text-[#C6FF00] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information Placeholders */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-base uppercase tracking-[0.14em] text-white mb-5">
              Flagship Club
            </h3>
            <ul className="space-y-4 text-sm text-[#A0A0A0]">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C6FF00] shrink-0 mt-0.5" />
                <span>
                  480 Obsidian Avenue, Design District
                  <br />
                  New York, NY 10013 (Demo Location)
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#C6FF00] shrink-0" />
                <span className="font-mono text-xs tracking-wider tabular-nums">
                  +1 (212) 555-0194
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#C6FF00] shrink-0" />
                <a
                  href="mailto:amankumarroy548@gmail.com"
                  className="text-[#E2E2E2] hover:text-[#C6FF00] transition-colors underline decoration-white/25 underline-offset-4 hover:decoration-[#C6FF00]"
                >
                  amankumarroy548@gmail.com
                </a>
              </li>
            </ul>
            <div className="mt-5 pt-4 border-t border-white/10 text-xs font-mono text-[#A0A0A0] space-y-1 tabular-nums">
              <p>MON – FRI · 05:00 – 23:00</p>
              <p>SAT – SUN · 06:30 – 21:00</p>
            </div>
          </div>

          {/* Newsletter Demo UI */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-base uppercase tracking-[0.14em] text-white mb-5">
              Private Dispatch
            </h3>
            <p className="text-sm text-[#A0A0A0] leading-relaxed mb-5">
              Receive seasonal training cycles, masterclass invitations, and founding
              member announcements.
            </p>

            {subscribed ? (
              <div
                role="status"
                className="p-4 bg-[#111111] border border-[#C6FF00]/50 flex items-start gap-3"
              >
                <CheckCircle2 className="w-5 h-5 text-[#C6FF00] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-white">You are on the list.</p>
                  <p className="text-xs text-[#A0A0A0] mt-1">
                    Demo newsletter confirmation recorded locally.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubscribed(false)}
                    className="mt-2.5 text-xs font-mono uppercase tracking-[0.14em] text-[#C6FF00] hover:underline"
                  >
                    Register another email
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} noValidate className="space-y-3">
                <div>
                  <label htmlFor="avero-newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="avero-newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="you@domain.com"
                    className="w-full px-4 py-3.5 bg-[#111111] border border-white/15 text-sm text-white placeholder:text-[#666666] focus:border-[#C6FF00] focus:outline-none transition-colors"
                  />
                  {error && (
                    <p role="alert" className="mt-2 text-xs text-red-400">
                      {error}
                    </p>
                  )}
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 px-5 bg-[#C6FF00] text-[#080808] hover:bg-[#d6ff47] text-xs font-semibold uppercase tracking-[0.16em] transition-colors flex items-center justify-center gap-2"
                >
                  <span>SUBSCRIBE</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Quiet Copyright & Clickable Developer Email Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A0A0A0]">
          <p className="tracking-wider uppercase">
            © 2026 AVERO FITNESS CLUB. All rights reserved.
          </p>
          <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[#A0A0A0]">
            <span>Crafted by Aman Kumar</span>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <a
              href="mailto:amankumarroy548@gmail.com"
              className="text-white hover:text-[#C6FF00] transition-colors font-mono underline decoration-white/25 underline-offset-4 hover:decoration-[#C6FF00]"
            >
              amankumarroy548@gmail.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};
