import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check } from 'lucide-react';
import { MEMBERSHIP_TIERS } from '../data/gymData';

gsap.registerPlugin(ScrollTrigger);

export const MembershipSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [billing, setBilling] = useState<'monthly' | 'annual'>('monthly');

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.membership-reveal', {
        y: 36,
        opacity: 0,
        duration: 0.78,
        stagger: 0.11,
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
      id="membership"
      ref={sectionRef}
      className="relative bg-[#111111] py-24 sm:py-32 border-t border-white/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header + Billing Cadence Selector */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <p className="membership-reveal text-xs font-medium uppercase tracking-[0.22em] text-[#C6FF00] mb-4">
              04. Club Membership
            </p>
            <h2 className="membership-reveal font-display font-bold uppercase text-[clamp(2.5rem,5.2vw,4.75rem)] leading-[0.95] tracking-[-0.01em] text-white mb-4">
              CHOOSE YOUR COMMITMENT.
            </h2>
            <p className="membership-reveal text-base text-[#A0A0A0] leading-relaxed max-w-xl">
              An illustrative overview of AVERO membership tiers and included privileges.
              Showcase pricing placeholders are editable for future club launches.
            </p>
          </div>

          {/* Functional Segmented Billing Control */}
          <div
            role="group"
            aria-label="Billing frequency"
            className="membership-reveal inline-flex items-center p-1.5 bg-[#080808] border border-white/10 self-start lg:self-auto"
          >
            <button
              type="button"
              onClick={() => setBilling('monthly')}
              aria-pressed={billing === 'monthly'}
              className={`px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                billing === 'monthly'
                  ? 'bg-[#C6FF00] text-[#080808] font-semibold'
                  : 'text-[#A0A0A0] hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setBilling('annual')}
              aria-pressed={billing === 'annual'}
              className={`px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                billing === 'annual'
                  ? 'bg-[#C6FF00] text-[#080808] font-semibold'
                  : 'text-[#A0A0A0] hover:text-white'
              }`}
            >
              Annual · Save 15%
            </button>
          </div>
        </div>

        {/* 3 Architectural Membership Showcase Cards (Display Only — No Purchase Buttons) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 lg:gap-8 items-stretch">
          {MEMBERSHIP_TIERS.map((tier) => {
            const isPro = Boolean(tier.featured);
            const price = billing === 'monthly' ? tier.monthlyPrice : tier.annualPrice;

            return (
              <div
                key={tier.id}
                className={`membership-reveal relative flex flex-col justify-between p-8 sm:p-10 transition-transform duration-300 hover:-translate-y-1 ${
                  isPro
                    ? 'bg-[#080808] border-2 border-[#C6FF00]'
                    : 'bg-[#0B0B0B] border border-white/12 hover:border-white/25'
                }`}
              >
                <div>
                  {/* Top Header */}
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <h3 className="font-display font-bold text-3xl sm:text-4xl uppercase tracking-[0.04em] text-white">
                      {tier.name}
                    </h3>
                    {isPro ? (
                      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C6FF00]">
                        Signature Tier
                      </span>
                    ) : (
                      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A0A0A0]">
                        {tier.id === 'basic' ? 'Tier 01' : 'Tier 03'}
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-[#A0A0A0] leading-relaxed mb-8 min-h-[42px]">
                    {tier.subtitle}
                  </p>

                  {/* Price Block */}
                  <div className="pb-8 mb-8 border-b border-white/10">
                    <div className="flex items-baseline gap-2">
                      <span className="font-display font-bold text-5xl sm:text-6xl text-white tabular-nums tracking-tight">
                        ${price}
                      </span>
                      <span className="text-xs font-mono uppercase tracking-[0.16em] text-[#A0A0A0]">
                        / month
                      </span>
                    </div>
                    <p className="text-xs text-[#A0A0A0]/80 mt-2.5">
                      {billing === 'annual'
                        ? `Annual showcase rate ($${price * 12}/yr)`
                        : tier.accessNote}
                    </p>
                  </div>

                  {/* Features List */}
                  <ul className="space-y-4 mb-8">
                    {tier.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm text-[#E2E2E2]"
                      >
                        <Check
                          className={`w-4 h-4 mt-0.5 shrink-0 ${
                            isPro ? 'text-[#C6FF00]' : 'text-white/60'
                          }`}
                          strokeWidth={2.25}
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Quiet Showcase Footer Metadata */}
                <div className="pt-5 border-t border-white/10 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.16em]">
                  <span className={isPro ? 'text-[#C6FF00]' : 'text-[#A0A0A0]'}>
                    {tier.name} Access Plan
                  </span>
                  <span className="text-white/45">Demo Overview</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
