import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Instagram,
  Quote,
  Star,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { STUDIO_CONFIG, type InspirationCategory } from '../config/studioConfig';
import { ResilientImage } from './ResilientImage';

interface TestimonialsInspirationFaqSectionProps {
  onSelectInspiration: (inspiration: InspirationCategory) => void;
}

export const TestimonialsInspirationFaqSection: React.FC<
  TestimonialsInspirationFaqSectionProps
> = ({ onSelectInspiration }) => {
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [openFaqId, setOpenFaqId] = useState<string>(STUDIO_CONFIG.faqs[0].id);

  const totalTestimonials = STUDIO_CONFIG.testimonials.length;
  const activeTestimonial = STUDIO_CONFIG.testimonials[testimonialIndex];

  const handlePrevTestimonial = () => {
    setTestimonialIndex((prev) => (prev - 1 + totalTestimonials) % totalTestimonials);
  };

  const handleNextTestimonial = () => {
    setTestimonialIndex((prev) => (prev + 1) % totalTestimonials);
  };

  return (
    <>
      {/* 11. Testimonials Carousel */}
      <section id="testimonials" className="py-20 sm:py-28 lg:py-32 bg-[#F7F5F0] text-[#252525]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#A99B8A] mb-3">
                Client Perspectives
              </p>
              <h2 className="font-serif text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.1] font-bold">
                Words From Our Clients.
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrevTestimonial}
                aria-label="Previous testimonial"
                className="w-11 h-11 rounded-full border border-[#252525]/20 flex items-center justify-center hover:bg-[#252525] hover:text-[#F7F5F0] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNextTestimonial}
                aria-label="Next testimonial"
                className="w-11 h-11 rounded-full border border-[#252525]/20 flex items-center justify-center hover:bg-[#252525] hover:text-[#F7F5F0] transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="bg-[#FFFFFF] rounded-3xl border border-[#252525]/12 p-7 sm:p-12 lg:p-16">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                <div className="lg:col-span-3 flex lg:flex-col items-center lg:items-start gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#E9E2D8] border border-[#252525]/10 text-[#252525] flex items-center justify-center font-serif font-bold text-xl shrink-0">
                    {activeTestimonial.initials}
                  </div>
                  <div>
                    <p className="font-bold text-sm text-[#252525]">
                      {activeTestimonial.clientName}
                    </p>
                    <p className="text-xs text-[#252525]/65 mt-0.5">
                      {activeTestimonial.clientRole}
                    </p>
                    <p className="text-xs font-semibold text-[#A99B8A] mt-2">
                      {activeTestimonial.projectType}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-9">
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <Quote className="w-7 h-7 text-[#A99B8A]/65" strokeWidth={1.5} />
                    <div
                      className="flex items-center gap-1"
                      aria-label={`${activeTestimonial.rating} out of 5 stars`}
                    >
                      {Array.from({ length: activeTestimonial.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="w-3.5 h-3.5 fill-[#A99B8A] text-[#A99B8A]"
                        />
                      ))}
                    </div>
                  </div>

                  <blockquote className="font-serif font-semibold text-2xl sm:text-3xl lg:text-[2rem] leading-[1.35] text-[#252525] mb-8">
                    “{activeTestimonial.quote}”
                  </blockquote>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#252525]/10">
                    <div className="flex items-center gap-2">
                      {STUDIO_CONFIG.testimonials.map((t, idx) => (
                        <button
                          key={t.id}
                          type="button"
                          aria-label={`View testimonial ${idx + 1}`}
                          onClick={() => setTestimonialIndex(idx)}
                          className={`h-2 rounded-full transition-all cursor-pointer ${
                            idx === testimonialIndex
                              ? 'w-8 bg-[#252525]'
                              : 'w-2 bg-[#252525]/20 hover:bg-[#252525]/45'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-xs font-semibold text-[#A99B8A]">
                      Sample Demo Review · {testimonialIndex + 1} / {totalTestimonials}
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
          <p className="mt-4 text-xs text-[#A99B8A]">{STUDIO_CONFIG.testimonialsNote}</p>
        </div>
      </section>

      {/* 12. Featured Design / Inspiration Section */}
      <section className="py-20 sm:py-28 bg-[#E9E2D8]/55 text-[#252525]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#A99B8A] mb-3">
                Aesthetic Directions
              </p>
              <h2 className="font-serif text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.1] font-bold">
                Design Inspiration &amp; Spatial Styles.
              </h2>
            </div>
            <p className="text-sm text-[#252525]/75 max-w-md leading-relaxed">
              Explore the architectural vocabularies that inform our material libraries, proportions, and custom furniture selections.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {STUDIO_CONFIG.designInspirations.map((item) => (
              <article
                key={item.id}
                onClick={() => onSelectInspiration(item)}
                className="group bg-[#F7F5F0] rounded-2xl border border-[#252525]/12 overflow-hidden cursor-pointer flex flex-col hover:border-[#252525]/35 transition-colors"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#E9E2D8]">
                  <ResilientImage
                    src={item.image}
                    alt={item.title}
                    fallbackVariant={item.artworkVariant}
                    className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700"
                  />
                </div>
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#A99B8A] mb-1.5">
                      {item.subtitle}
                    </p>
                    <h3 className="font-serif text-2xl font-bold mb-2.5 group-hover:text-[#A99B8A] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#252525]/75 leading-relaxed mb-5">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-[#252525]/10">
                    <div className="flex items-center gap-1.5" aria-label="Color palette swatches">
                      {item.paletteHexes.map((hex) => (
                        <span
                          key={hex}
                          className="w-4 h-4 rounded-full border border-[#252525]/20"
                          style={{ backgroundColor: hex }}
                          title={hex}
                        />
                      ))}
                    </div>
                    <span className="text-xs font-bold tracking-[0.1em] uppercase text-[#252525] group-hover:translate-x-1 transition-transform">
                      Consult This Style →
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 13. FAQ Accordion Section */}
      <section id="faq" className="py-20 sm:py-28 lg:py-32 bg-[#F7F5F0] text-[#252525]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#A99B8A] mb-3">
                Frequently Asked Questions
              </p>
              <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] leading-[1.1] font-bold mb-5 text-balance">
                Clarity Before We Begin.
              </h2>
              <p className="text-sm text-[#252525]/75 leading-relaxed">
                Essential details regarding timelines, investment frameworks, 3D visualization, and full-service project execution.
              </p>
            </div>

            <div className="lg:col-span-8 space-y-3">
              {STUDIO_CONFIG.faqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="rounded-2xl bg-[#FFFFFF]/85 border border-[#252525]/12 px-6 py-5"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                      className="w-full flex items-center justify-between gap-6 text-left cursor-pointer group"
                    >
                      <span className="font-serif text-xl sm:text-2xl font-bold group-hover:text-[#A99B8A] transition-colors">
                        {faq.question}
                      </span>
                      <span className="w-8 h-8 rounded-full border border-[#252525]/15 flex items-center justify-center shrink-0">
                        <ChevronDown
                          className={`w-4 h-4 text-[#252525] transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pt-4 pr-8 text-sm sm:text-base text-[#252525]/75 leading-relaxed">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 17. Instagram / Social Media Gallery */}
      <section className="py-20 sm:py-24 bg-[#FFFFFF] text-[#252525] border-t border-[#252525]/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#A99B8A] mb-2">
                {STUDIO_CONFIG.social.instagramHandle}
              </p>
              <h2 className="font-serif text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.1] font-bold">
                Follow Our Creative Journey.
              </h2>
            </div>
            <a
              href={STUDIO_CONFIG.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#252525] text-[#F7F5F0] text-xs tracking-[0.14em] uppercase font-bold hover:bg-[#3a3835] transition-colors self-start sm:self-auto whitespace-nowrap shrink-0"
            >
              <Instagram className="w-4 h-4" />
              Follow Us on Instagram
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {STUDIO_CONFIG.instagramPosts.map((post) => (
              <a
                key={post.id}
                href={STUDIO_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-square overflow-hidden rounded-2xl border border-[#252525]/12 bg-[#E9E2D8] block"
              >
                <ResilientImage
                  src={post.image}
                  alt={post.title}
                  fallbackVariant={post.artworkVariant}
                  className="w-full h-full object-cover group-hover:scale-[1.06] transition-transform duration-500"
                />

                <div className="absolute inset-0 bg-[#191816]/65 opacity-0 group-hover:opacity-100 transition-opacity duration-250 flex flex-col items-center justify-center p-4 text-center text-white">
                  <Instagram className="w-5 h-5 mb-2" />
                  <p className="text-xs font-medium leading-snug line-clamp-2">{post.title}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
