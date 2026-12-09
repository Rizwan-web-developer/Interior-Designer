import React, { useEffect, useState } from 'react';
import {
  ArrowUp,
  Check,
  Facebook,
  Instagram,
  Linkedin,
  MessageCircle,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { getWhatsAppUrl, STUDIO_CONFIG } from '../config/studioConfig';

interface FooterAndOverlaysProps {
  onNavigateSection: (sectionId: string) => void;
  onTrigger404: () => void;
}

export const FooterAndOverlays: React.FC<FooterAndOverlaysProps> = ({
  onNavigateSection,
  onTrigger404,
}) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<
    'idle' | 'success' | 'error'
  >('idle');
  const [newsletterMsg, setNewsletterMsg] = useState('');

  const [legalDoc, setLegalDoc] = useState<'privacy' | 'terms' | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [showCookieBanner, setShowCookieBanner] = useState(false);

  useEffect(() => {
    try {
      const consent = localStorage.getItem('atelier_cookie_consent');
      if (!consent) {
        const timer = window.setTimeout(() => setShowCookieBanner(true), 1200);
        return () => window.clearTimeout(timer);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 700);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleCookieChoice = (choice: 'accepted' | 'essential') => {
    try {
      localStorage.setItem('atelier_cookie_consent', choice);
    } catch {
      // Ignore storage errors
    }
    setShowCookieBanner(false);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = newsletterEmail.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleaned)) {
      setNewsletterStatus('error');
      setNewsletterMsg('Please enter a valid email address.');
      return;
    }

    try {
      const existing = JSON.parse(
        localStorage.getItem('atelier_newsletter_list') || '[]'
      ) as string[];
      if (!existing.includes(cleaned)) {
        localStorage.setItem(
          'atelier_newsletter_list',
          JSON.stringify([cleaned, ...existing].slice(0, 20))
        );
      }
    } catch {
      // Ignore storage errors
    }

    setNewsletterStatus('success');
    setNewsletterMsg('Subscribed to the Atelier Interiors seasonal monograph.');
    setNewsletterEmail('');
  };

  return (
    <>
      {/* 18. Footer */}
      <footer className="bg-[#252525] text-[#F7F5F0] pt-16 sm:pt-20 pb-10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-white/12">
            {/* Brand & Tagline */}
            <div className="lg:col-span-4 space-y-5">
              <div>
                <p className="font-serif text-2xl tracking-[0.16em] uppercase font-bold">
                  {STUDIO_CONFIG.brand.name}
                </p>
                <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#A99B8A] mt-1">
                  {STUDIO_CONFIG.brand.subtitle}
                </p>
              </div>
              <p className="text-sm text-[#E9E2D8]/80 leading-relaxed max-w-xs">
                {STUDIO_CONFIG.brand.tagline}
              </p>
              <div className="flex items-center gap-3 pt-1">
                {[
                  { label: 'Instagram', href: STUDIO_CONFIG.social.instagram, Icon: Instagram },
                  { label: 'Facebook', href: STUDIO_CONFIG.social.facebook, Icon: Facebook },
                  { label: 'LinkedIn', href: STUDIO_CONFIG.social.linkedin, Icon: Linkedin },
                ].map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-9 h-9 rounded-full border border-white/25 flex items-center justify-center hover:bg-[#F7F5F0] hover:text-[#252525] transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
                <a
                  href={STUDIO_CONFIG.social.pinterest}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 h-9 rounded-full border border-white/25 inline-flex items-center text-[11px] font-bold tracking-[0.12em] uppercase hover:bg-[#F7F5F0] hover:text-[#252525] transition-colors"
                >
                  Pinterest
                </a>
              </div>
            </div>

            {/* Footer Navigation */}
            <div className="lg:col-span-2 space-y-4">
              <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#A99B8A]">
                Studio
              </p>
              <ul className="space-y-2.5 text-sm text-[#E9E2D8]/85">
                {[
                  { label: 'Home', id: 'home' },
                  { label: 'About Us', id: 'about' },
                  { label: 'Services', id: 'services' },
                  { label: 'Portfolio', id: 'portfolio' },
                  { label: 'Before & After', id: 'transformations' },
                  { label: 'Contact', id: 'contact' },
                ].map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigateSection(link.id);
                      }}
                      className="hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services Links */}
            <div className="lg:col-span-3 space-y-4">
              <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#A99B8A]">
                Disciplines
              </p>
              <ul className="space-y-2.5 text-sm text-[#E9E2D8]/85">
                {STUDIO_CONFIG.services.slice(0, 6).map((srv) => (
                  <li key={srv.id}>
                    <a
                      href="#services"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigateSection('services');
                      }}
                      className="hover:text-white transition-colors"
                    >
                      {srv.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter & Contact */}
            <div className="lg:col-span-3 space-y-5">
              <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#A99B8A]">
                Studio Journal
              </p>
              <p className="text-sm text-[#E9E2D8]/80 leading-relaxed">
                Receive seasonal monographs, newly unveiled residences, and architectural material notes.
              </p>

              <form onSubmit={handleNewsletterSubmit} noValidate className="space-y-2.5">
                <div className="flex gap-2">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address for newsletter
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    placeholder="Your email address"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="flex-1 min-w-0 rounded-full bg-white/10 border border-white/25 px-4 py-2.5 text-sm text-white placeholder:text-white/45 focus:outline-none focus:border-white"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-full bg-[#F7F5F0] text-[#252525] text-xs tracking-[0.12em] uppercase font-bold hover:bg-[#E9E2D8] transition-colors shrink-0 cursor-pointer"
                  >
                    Join
                  </button>
                </div>
                {newsletterStatus === 'success' && (
                  <p className="text-xs text-[#E9E2D8] flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-[#25D366]" />
                    {newsletterMsg}
                  </p>
                )}
                {newsletterStatus === 'error' && (
                  <p className="text-xs text-[#E9E2D8]/90">{newsletterMsg}</p>
                )}
              </form>

              <div className="pt-2 text-xs text-[#E9E2D8]/70 space-y-1">
                <p>{STUDIO_CONFIG.contact.phone}</p>
                <p>{STUDIO_CONFIG.contact.email}</p>
              </div>
            </div>
          </div>

          {/* Bottom Legal Bar */}
          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#A99B8A]">
            <p>{STUDIO_CONFIG.brand.copyright}</p>
            <div className="flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => setLegalDoc('privacy')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setLegalDoc('terms')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Terms &amp; Conditions
              </button>
              <button
                type="button"
                onClick={onTrigger404}
                className="hover:text-white transition-colors cursor-pointer"
              >
                404 Page View
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* 15. Floating WhatsApp Button */}
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Atelier Interiors on WhatsApp"
        className="fixed bottom-5 right-5 z-40 group flex items-center justify-center w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-[#25D366] text-white shadow-lg hover:scale-105 transition-transform"
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-25 pointer-events-none"
        />
        <MessageCircle className="w-6 h-6 relative z-10" />
      </a>

      {/* Back to Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2 }}
            type="button"
            aria-label="Back to top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-20 right-5 z-30 w-10 h-10 rounded-full bg-[#F7F5F0] text-[#252525] border border-[#252525]/20 shadow-sm flex items-center justify-center hover:bg-[#252525] hover:text-[#F7F5F0] transition-colors cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Compact Cookie Consent Banner */}
      <AnimatePresence>
        {showCookieBanner && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.25 }}
            role="region"
            aria-label="Cookie preferences"
            className="fixed bottom-4 left-4 right-20 sm:right-auto sm:max-w-sm z-40 bg-[#F7F5F0] text-[#252525] rounded-2xl border border-[#252525]/20 p-4 shadow-md"
          >
            <p className="text-xs text-[#252525]/80 leading-relaxed mb-3">
              We use essential cookies to preserve your consultation preferences and ensure a refined browsing experience.
            </p>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => handleCookieChoice('accepted')}
                className="px-4 py-1.5 rounded-full bg-[#252525] text-[#F7F5F0] text-[11px] font-bold tracking-[0.12em] uppercase cursor-pointer"
              >
                Accept
              </button>
              <button
                type="button"
                onClick={() => handleCookieChoice('essential')}
                className="px-4 py-1.5 rounded-full border border-[#252525]/25 text-[11px] font-bold tracking-[0.12em] uppercase cursor-pointer"
              >
                Essential Only
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Legal Document Modal */}
      <AnimatePresence>
        {legalDoc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#191816]/75 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setLegalDoc(null)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              className="bg-[#F7F5F0] text-[#252525] max-w-xl w-full p-7 sm:p-9 rounded-3xl border border-[#252525]/15"
            >
              <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-[#252525]/12">
                <h3 className="font-serif text-3xl font-bold">
                  {legalDoc === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
                </h3>
                <button
                  type="button"
                  onClick={() => setLegalDoc(null)}
                  aria-label="Close legal notice"
                  className="w-9 h-9 rounded-full border border-[#252525]/20 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="text-sm text-[#252525]/80 leading-relaxed space-y-4">
                {legalDoc === 'privacy' ? (
                  <>
                    <p>
                      {STUDIO_CONFIG.brand.shortName} collects contact and project inquiry details solely to respond to your architectural consultation requests and deliver requested studio communications.
                    </p>
                    <p>
                      We never sell or distribute client data to third-party brokers. You may request deletion of your inquiry details at any time by writing to {STUDIO_CONFIG.contact.email}.
                    </p>
                  </>
                ) : (
                  <>
                    <p>
                      All architectural imagery, floorplan concepts, material specifications, and editorial content displayed on this website remain the intellectual property of {STUDIO_CONFIG.brand.shortName}.
                    </p>
                    <p>
                      Project timelines, budget ranges, and sample metrics presented online serve as illustrative studio guidance; formal scopes are governed by a written architectural services agreement.
                    </p>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
