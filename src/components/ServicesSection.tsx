import React, { useState } from 'react';
import { ArrowUpRight, Check, Clock, MessageCircle, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  getWhatsAppUrl,
  STUDIO_CONFIG,
  type StudioService,
} from '../config/studioConfig';
import { ResilientImage } from './ResilientImage';

interface ServicesSectionProps {
  onSelectServiceForConsultation: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectServiceForConsultation,
}) => {
  const [activeService, setActiveService] = useState<StudioService | null>(null);

  return (
    <section id="services" className="py-20 sm:py-28 lg:py-32 bg-[#E9E2D8]/55 text-[#252525]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 lg:mb-16">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#A99B8A] mb-3">
              Capabilities & Disciplines
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.1] font-bold text-balance">
              Tailored Interior Architecture & Turnkey Execution.
            </h2>
          </div>
          <p className="text-sm text-[#252525]/75 max-w-md leading-relaxed">
            Twelve specialized interior architecture disciplines—from early spatial planning and 3D visualization to bespoke turnkey delivery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {STUDIO_CONFIG.services.map((service) => (
            <article
              key={service.id}
              onClick={() => setActiveService(service)}
              className="group cursor-pointer flex flex-col bg-[#F7F5F0] rounded-2xl border border-[#252525]/12 p-4 sm:p-5 hover:border-[#252525]/35 transition-colors"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#E9E2D8] border border-[#252525]/10 mb-5">
                <ResilientImage
                  src={service.image}
                  alt={service.title}
                  fallbackVariant={service.artworkVariant}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>

              <div className="flex items-baseline justify-between gap-4 mb-2">
                <span className="font-mono text-xs font-semibold text-[#A99B8A] tabular-nums">
                  {service.number}
                </span>
                <span className="text-xs font-medium text-[#252525]/60">{service.timeline}</span>
              </div>

              <h3 className="font-serif text-2xl font-bold mb-2 group-hover:text-[#A99B8A] transition-colors">
                {service.title}
              </h3>

              <p className="text-sm text-[#252525]/75 leading-relaxed mb-5 flex-1">
                {service.shortDescription}
              </p>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveService(service);
                }}
                className="inline-flex items-center gap-2 text-xs tracking-[0.12em] uppercase font-bold text-[#252525] group-hover:gap-3 transition-all self-start cursor-pointer"
              >
                Explore Service
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </article>
          ))}
        </div>
      </div>

      {/* Dedicated Service Detail Modal */}
      <AnimatePresence>
        {activeService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#191816]/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            onClick={() => setActiveService(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="service-modal-title"
              className="bg-[#F7F5F0] text-[#252525] max-w-3xl w-full max-h-[90vh] overflow-y-auto rounded-3xl border border-[#252525]/15"
            >
              <div className="relative h-60 sm:h-72 overflow-hidden bg-[#E9E2D8]">
                <ResilientImage
                  src={activeService.image}
                  alt={activeService.title}
                  fallbackVariant={activeService.artworkVariant}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setActiveService(null)}
                  aria-label="Close service details"
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#F7F5F0] text-[#252525] border border-[#252525]/15 flex items-center justify-center hover:bg-[#252525] hover:text-[#F7F5F0] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-7 sm:p-10">
                <div className="flex flex-wrap items-center gap-3 text-xs font-bold tracking-[0.16em] uppercase text-[#A99B8A] mb-3">
                  <span>Service {activeService.number}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeService.idealFor}</span>
                </div>

                <h3 id="service-modal-title" className="font-serif text-3xl sm:text-4xl font-bold mb-4">
                  {activeService.title}
                </h3>

                <p className="text-base text-[#252525]/80 leading-relaxed mb-8">
                  {activeService.fullDescription}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 p-6 rounded-2xl bg-[#E9E2D8]/55 border border-[#252525]/10 mb-8">
                  <div className="md:col-span-8">
                    <h4 className="text-xs font-bold tracking-[0.16em] uppercase text-[#A99B8A] mb-4">
                      Key Deliverables
                    </h4>
                    <ul className="space-y-2.5">
                      {activeService.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-sm text-[#252525]/85">
                          <Check className="w-4 h-4 text-[#A99B8A] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="md:col-span-4 md:border-l md:border-[#252525]/12 md:pl-8">
                    <h4 className="text-xs font-bold tracking-[0.16em] uppercase text-[#A99B8A] mb-3">
                      Typical Timeline
                    </h4>
                    <p className="flex items-center gap-2 text-sm font-bold text-[#252525]">
                      <Clock className="w-4 h-4 text-[#A99B8A]" />
                      {activeService.timeline}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      const title = activeService.title;
                      setActiveService(null);
                      onSelectServiceForConsultation(title);
                    }}
                    className="px-7 py-3.5 rounded-full bg-[#252525] text-[#F7F5F0] text-xs tracking-[0.14em] uppercase font-bold hover:bg-[#3a3835] transition-colors cursor-pointer"
                  >
                    Book Consultation for This Service
                  </button>
                  <a
                    href={getWhatsAppUrl(`Hello! I would like to inquire about ${activeService.title}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#252525]/25 text-xs tracking-[0.14em] uppercase font-bold hover:bg-[#E9E2D8] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#25D366]" />
                    Discuss via WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
