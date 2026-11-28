import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { MagneticButton } from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

export const Contact: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Private Club Tour');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.contact-reveal', {
        y: 34,
        opacity: 0,
        duration: 0.78,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 8) {
      nextErrors.message = 'Please share a brief note (at least 8 characters).';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative bg-[#111111] py-24 sm:py-32 border-t border-white/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Club Concierge Details */}
          <div className="lg:col-span-5">
            <p className="contact-reveal text-xs font-medium uppercase tracking-[0.22em] text-[#C6FF00] mb-4">
              07. Club Concierge
            </p>
            <h2 className="contact-reveal font-display font-bold uppercase text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95] tracking-[-0.01em] text-white mb-6">
              VISIT THE SANCTUARY.
            </h2>
            <p className="contact-reveal text-base text-[#A0A0A0] leading-relaxed mb-10 max-w-md">
              Questions regarding memberships, private coaching assessments, or corporate
              wellness partnerships? Connect directly with our flagship desk.
            </p>

            <div className="contact-reveal space-y-6 pt-8 border-t border-white/10">
              <div className="flex items-start gap-4">
                <span className="w-10 h-10 border border-white/15 bg-[#080808] flex items-center justify-center text-[#C6FF00] shrink-0">
                  <MapPin className="w-4 h-4" />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A0A0A0] mb-1">
                    Flagship Address
                  </p>
                  <p className="text-sm text-white">
                    480 Obsidian Avenue, Design District
                    <br />
                    New York, NY 10013 (Demo Location)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="w-10 h-10 border border-white/15 bg-[#080808] flex items-center justify-center text-[#C6FF00] shrink-0">
                  <Clock className="w-4 h-4" />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A0A0A0] mb-1">
                    Club Hours
                  </p>
                  <p className="text-sm text-white font-mono tabular-nums">
                    Mon – Fri · 05:00 – 23:00
                    <br />
                    Sat – Sun · 06:30 – 21:00
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="w-10 h-10 border border-white/15 bg-[#080808] flex items-center justify-center text-[#C6FF00] shrink-0">
                  <Phone className="w-4 h-4" />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A0A0A0] mb-1">
                    Direct Concierge
                  </p>
                  <p className="text-sm text-white font-mono tabular-nums">
                    +1 (212) 555-0194
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="w-10 h-10 border border-white/15 bg-[#080808] flex items-center justify-center text-[#C6FF00] shrink-0">
                  <Mail className="w-4 h-4" />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A0A0A0] mb-1">
                    Electronic Mail
                  </p>
                  <a
                    href="mailto:amankumarroy548@gmail.com"
                    className="text-sm text-white hover:text-[#C6FF00] transition-colors underline decoration-white/25 underline-offset-4 hover:decoration-[#C6FF00]"
                  >
                    amankumarroy548@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Concierge Form (Frontend Demo) */}
          <div className="lg:col-span-7 contact-reveal bg-[#080808] border border-white/12 p-7 sm:p-10">
            {submitted ? (
              <div role="status" className="py-10 text-center flex flex-col items-center">
                <div className="w-14 h-14 border border-[#C6FF00] bg-[#C6FF00]/10 flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-7 h-7 text-[#C6FF00]" />
                </div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C6FF00] mb-3">
                  Message Recorded · Frontend Demo
                </p>
                <h3 className="font-display font-bold text-3xl uppercase text-white mb-3">
                  THANK YOU, {name.split(' ')[0].toUpperCase()}.
                </h3>
                <p className="text-sm text-[#A0A0A0] max-w-md leading-relaxed mb-8">
                  Your inquiry regarding <span className="text-white">{topic}</span> has
                  been confirmed in this demonstration interface. No backend data was
                  stored.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setMessage('');
                  }}
                  className="px-7 py-3.5 border border-white/20 text-xs font-mono uppercase tracking-[0.16em] text-white hover:border-[#C6FF00] hover:text-[#C6FF00] transition-colors"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="pb-4 border-b border-white/10">
                  <h3 className="font-display text-2xl uppercase tracking-[0.04em] text-white">
                    Direct Inquiry
                  </h3>
                  <p className="text-xs text-[#A0A0A0] mt-1">
                    Fill out the form below for a private walkthrough or tailored program
                    recommendation.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs uppercase tracking-[0.14em] text-[#A0A0A0] mb-2"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                      }}
                      placeholder="Alex Mercer"
                      className="w-full px-4 py-3.5 bg-[#111111] border border-white/15 text-sm text-white placeholder:text-[#555555] focus:border-[#C6FF00] focus:outline-none transition-colors"
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1.5 text-xs text-red-400">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs uppercase tracking-[0.14em] text-[#A0A0A0] mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                      }}
                      placeholder="alex@domain.com"
                      className="w-full px-4 py-3.5 bg-[#111111] border border-white/15 text-sm text-white placeholder:text-[#555555] focus:border-[#C6FF00] focus:outline-none transition-colors"
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1.5 text-xs text-red-400">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block text-xs uppercase tracking-[0.14em] text-[#A0A0A0] mb-2"
                  >
                    Inquiry Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-4 py-3.5 bg-[#111111] border border-white/15 text-sm text-white focus:border-[#C6FF00] focus:outline-none transition-colors"
                  >
                    <option value="Private Club Tour">Private Club Tour</option>
                    <option value="PRO / ELITE Membership">PRO / ELITE Membership</option>
                    <option value="Personal Training Assessment">
                      Personal Training Assessment
                    </option>
                    <option value="Corporate & Partner Access">
                      Corporate &amp; Partner Access
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs uppercase tracking-[0.14em] text-[#A0A0A0] mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((prev) => ({ ...prev, message: '' }));
                    }}
                    placeholder="Tell us about your training goals or preferred tour window..."
                    className="w-full px-4 py-3.5 bg-[#111111] border border-white/15 text-sm text-white placeholder:text-[#555555] focus:border-[#C6FF00] focus:outline-none transition-colors resize-none"
                  />
                  {errors.message && (
                    <p role="alert" className="mt-1.5 text-xs text-red-400">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <MagneticButton type="submit" variant="primary" size="lg">
                    <span>SEND INQUIRY</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </MagneticButton>

                  <p className="text-xs text-[#777777]">
                    Frontend demo — instant validation &amp; confirmation.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
