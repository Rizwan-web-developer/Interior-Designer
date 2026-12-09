import React, { useEffect, useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { getWhatsAppUrl, STUDIO_CONFIG } from '../config/studioConfig';

interface NavbarProps {
  onNavigateSection: (sectionId: string) => void;
}

const NAV_LINKS = [
  { label: 'About', target: 'about' },
  { label: 'Services', target: 'services' },
  { label: 'Portfolio', target: 'portfolio' },
  { label: 'Before & After', target: 'transformations' },
  { label: 'Process', target: 'process' },
  { label: 'Contact', target: 'contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onNavigateSection }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (target: string) => {
    setMobileOpen(false);
    onNavigateSection(target);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
          scrolled
            ? 'bg-[#F7F5F0]/95 backdrop-blur-md border-b border-[#252525]/12 text-[#252525]'
            : 'bg-transparent text-white'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-16 md:h-20 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Bold Brand Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
            className="font-serif text-lg sm:text-xl tracking-[0.16em] uppercase font-bold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A99B8A]"
          >
            {STUDIO_CONFIG.brand.name}
          </a>

          {/* Zone 2: Clean single-line text nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 xl:gap-8 text-[13px] font-semibold tracking-[0.04em]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.target}
                href={`#${link.target}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.target);
                }}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-opacity hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A99B8A] ${
                  scrolled ? 'text-[#252525]' : 'text-white/95'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleLinkClick('consultation')}
              className={`hidden md:inline-flex items-center justify-center px-5 py-2.5 rounded-full text-[11px] tracking-[0.12em] uppercase font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A99B8A] ${
                scrolled
                  ? 'bg-[#252525] text-[#F7F5F0] border-[#252525] hover:bg-[#3a3835]'
                  : 'bg-[#F7F5F0] text-[#252525] border-white/40 hover:bg-[#E9E2D8]'
              }`}
            >
              Book Consultation
            </button>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Message studio on WhatsApp"
              className={`lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full transition-colors ${
                scrolled ? 'text-[#252525]' : 'text-white'
              }`}
            >
              <MessageCircle className="w-5 h-5" />
            </a>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className={`lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full transition-colors cursor-pointer ${
                scrolled ? 'text-[#252525]' : 'text-white'
              }`}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-30 bg-[#F7F5F0] text-[#252525] pt-24 pb-10 px-6 flex flex-col justify-between lg:hidden overflow-y-auto"
          >
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#A99B8A] mb-6">
                {STUDIO_CONFIG.brand.subtitle}
              </p>
              <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#252525]/10">
                {[
                  { label: 'Home', target: 'home' },
                  ...NAV_LINKS,
                  { label: 'Testimonials', target: 'testimonials' },
                  { label: 'FAQ', target: 'faq' },
                ].map((item) => (
                  <button
                    key={item.target}
                    type="button"
                    onClick={() => handleLinkClick(item.target)}
                    className="py-4 text-left font-serif font-bold text-2xl tracking-wide hover:text-[#A99B8A] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
              </nav>
            </div>

            <div className="pt-8 space-y-3 border-t border-[#252525]/10">
              <button
                type="button"
                onClick={() => handleLinkClick('consultation')}
                className="w-full py-3.5 px-5 rounded-full bg-[#252525] text-[#F7F5F0] text-xs tracking-[0.14em] uppercase font-bold cursor-pointer"
              >
                Book a Free Consultation
              </button>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-5 rounded-full border border-[#252525]/25 text-[#252525] text-xs tracking-[0.14em] uppercase font-bold flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                WhatsApp Studio
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
