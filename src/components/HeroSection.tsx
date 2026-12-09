import React from 'react';
import { ArrowDown, ArrowUpRight, MapPin, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { getWhatsAppUrl, STUDIO_CONFIG } from '../config/studioConfig';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onExploreWork: () => void;
  onBookConsultation: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreWork,
  onBookConsultation,
}) => {
  return (
    <section
      id="home"
      className="relative min-h-[92vh] lg:min-h-screen w-full overflow-hidden bg-[#252525] text-white flex items-end"
    >
      {/* Background photograph with subtle reveal */}
      <motion.div
        initial={{ scale: 1.05, opacity: 0.85 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0"
      >
        <ResilientImage
          src={STUDIO_CONFIG.hero.image}
          alt="Luxury modern living room designed by Atelier Interiors"
          fallbackVariant="living-arch"
          priority
          className="w-full h-full object-cover"
        />
        {/* Measured scrim for crisp WCAG AA contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#191816]/85 via-[#191816]/40 to-[#191816]/45"
        />
      </motion.div>

      {/* Subtle Vertical Editorial Text (Desktop) */}
      <div
        aria-hidden="true"
        className="hidden xl:flex absolute right-8 top-1/2 -translate-y-1/2 z-10 items-center gap-4 text-[11px] font-semibold tracking-[0.24em] uppercase text-white/75"
        style={{ writingMode: 'vertical-rl' }}
      >
        <span>{STUDIO_CONFIG.hero.verticalLabel}</span>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-[1440px] mx-auto w-full px-5 sm:px-8 lg:px-12 pt-32 pb-12 sm:pb-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-9 max-w-4xl"
          >
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold tracking-[0.18em] uppercase text-[#E9E2D8] mb-5">
              <span>{STUDIO_CONFIG.brand.subtitle}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                {STUDIO_CONFIG.brand.primaryLocation}
              </span>
            </div>

            <h1 className="font-serif text-[clamp(2.5rem,5.2vw,4.5rem)] leading-[1.05] tracking-[-0.015em] font-bold text-white text-balance mb-6">
              {STUDIO_CONFIG.hero.heading}
            </h1>

            <p className="text-base sm:text-lg font-medium text-[#E9E2D8]/95 max-w-xl leading-relaxed mb-9">
              {STUDIO_CONFIG.hero.supportingText}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreWork}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#F7F5F0] text-[#252525] text-xs tracking-[0.14em] uppercase font-bold hover:bg-[#E9E2D8] transition-colors cursor-pointer whitespace-nowrap shrink-0 border border-white/40"
              >
                Explore Our Work
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onBookConsultation}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/60 text-white text-xs tracking-[0.14em] uppercase font-bold hover:bg-white/15 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Book a Consultation
              </button>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-white/25 bg-black/25 backdrop-blur-sm text-xs font-bold tracking-[0.12em] uppercase text-[#E9E2D8] hover:text-white hover:border-white/50 transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                WhatsApp Studio
              </a>
            </div>
          </motion.div>

          {/* Scroll Down Cue */}
          <div className="lg:col-span-3 flex lg:justify-end">
            <button
              type="button"
              onClick={onExploreWork}
              className="group inline-flex items-center gap-3 text-xs font-semibold tracking-[0.18em] uppercase text-[#E9E2D8]/90 hover:text-white transition-colors cursor-pointer"
            >
              <span>Scroll to Explore</span>
              <span className="w-10 h-10 rounded-full border border-white/40 flex items-center justify-center group-hover:border-white transition-colors">
                <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
