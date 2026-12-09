import React, { useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { STUDIO_CONFIG } from '../config/studioConfig';
import { ResilientImage } from './ResilientImage';

interface AboutSectionProps {
  onBookConsultation: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onBookConsultation }) => {
  const [storyOpen, setStoryOpen] = useState(false);

  return (
    <section id="about" className="py-20 sm:py-28 lg:py-32 bg-[#F7F5F0] text-[#252525]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="mb-12 lg:mb-16 max-w-3xl">
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#A99B8A] mb-3">
            {STUDIO_CONFIG.about.eyebrow}
          </p>
          <h2 className="font-serif text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.1] font-bold text-balance">
            {STUDIO_CONFIG.about.sectionHeading}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          {/* Left: Large architectural photograph with rounded border */}
          <div className="lg:col-span-6 relative min-h-[420px] lg:min-h-[620px] overflow-hidden rounded-3xl border border-[#252525]/15 bg-[#E9E2D8]">
            <ResilientImage
              src={STUDIO_CONFIG.about.image}
              alt="Double-height sculptural plaster staircase by Atelier Interiors"
              fallbackVariant="foyer-stair"
              className="w-full h-full lg:h-full object-cover"
            />
          </div>

          {/* Right: Editorial narrative & pillars */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <h3 className="font-serif text-3xl sm:text-4xl leading-[1.15] font-bold mb-6 text-balance">
                {STUDIO_CONFIG.about.mainHeading}
              </h3>
              <p className="text-base text-[#252525]/80 leading-relaxed mb-10 max-w-xl">
                {STUDIO_CONFIG.about.paragraph}
              </p>

              <div className="divide-y divide-[#252525]/12 border border-[#252525]/12 rounded-2xl bg-[#FFFFFF]/70 px-6 sm:px-8">
                {STUDIO_CONFIG.about.pillars.map((pillar, index) => (
                  <div key={pillar.title} className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6">
                    <div className="sm:col-span-5 flex items-baseline gap-3">
                      <span className="font-mono text-xs font-semibold text-[#A99B8A] tabular-nums">
                        0{index + 1}
                      </span>
                      <h4 className="font-bold text-sm tracking-wide uppercase text-[#252525]">
                        {pillar.title}
                      </h4>
                    </div>
                    <p className="sm:col-span-7 text-sm text-[#252525]/75 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-10 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => setStoryOpen(true)}
                className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-[#252525] text-[#F7F5F0] text-xs tracking-[0.14em] uppercase font-bold hover:bg-[#3a3835] transition-colors cursor-pointer"
              >
                Discover Our Story
                <ArrowRight className="w-4 h-4" />
              </button>
              <span className="text-xs font-semibold text-[#A99B8A] tracking-wide">
                {STUDIO_CONFIG.brand.established} · {STUDIO_CONFIG.brand.locations.join(' / ')}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Studio Story Monograph Modal */}
      <AnimatePresence>
        {storyOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#191816]/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            onClick={() => setStoryOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="story-modal-title"
              className="bg-[#F7F5F0] text-[#252525] max-w-2xl w-full max-h-[90vh] overflow-y-auto p-7 sm:p-10 rounded-3xl border border-[#252525]/15"
            >
              <div className="flex items-start justify-between gap-4 mb-6 pb-5 border-b border-[#252525]/12">
                <div>
                  <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#A99B8A] mb-2">
                    Studio Monograph
                  </p>
                  <h3 id="story-modal-title" className="font-serif text-3xl sm:text-4xl font-bold">
                    {STUDIO_CONFIG.brand.shortName}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setStoryOpen(false)}
                  aria-label="Close studio story modal"
                  className="w-10 h-10 rounded-full flex items-center justify-center border border-[#252525]/20 hover:bg-[#252525] hover:text-[#F7F5F0] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-6 text-sm sm:text-base text-[#252525]/80 leading-relaxed">
                <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#A99B8A]">
                  Founded {STUDIO_CONFIG.about.storyModal.founded}
                </p>
                <blockquote className="font-serif italic font-semibold text-2xl sm:text-3xl text-[#252525] leading-snug py-5 px-6 rounded-2xl bg-[#E9E2D8]/55 border border-[#252525]/10">
                  “{STUDIO_CONFIG.about.storyModal.founderQuote}”
                </blockquote>
                <p className="text-xs font-semibold tracking-wide uppercase text-[#252525]/65">
                  — {STUDIO_CONFIG.about.storyModal.founderName}
                </p>
                <p>{STUDIO_CONFIG.about.storyModal.narrative}</p>
              </div>

              <div className="mt-8 pt-6 border-t border-[#252525]/12 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setStoryOpen(false);
                    onBookConsultation();
                  }}
                  className="px-6 py-3 rounded-full bg-[#252525] text-[#F7F5F0] text-xs tracking-[0.14em] uppercase font-bold hover:bg-[#3a3835] transition-colors cursor-pointer"
                >
                  Schedule a Studio Meeting
                </button>
                <button
                  type="button"
                  onClick={() => setStoryOpen(false)}
                  className="px-5 py-2.5 rounded-full border border-[#252525]/20 text-xs font-bold tracking-[0.14em] uppercase text-[#252525]/75 hover:text-[#252525] cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
