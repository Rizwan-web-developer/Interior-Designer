import React, { useMemo, useState } from 'react';
import { ArrowUpRight, MapPin, MessageCircle, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  getWhatsAppUrl,
  PORTFOLIO_CATEGORIES,
  STUDIO_CONFIG,
  type ProjectCategory,
  type StudioProject,
} from '../config/studioConfig';
import { ResilientImage } from './ResilientImage';

interface PortfolioSectionProps {
  selectedProject: StudioProject | null;
  onSelectProject: (project: StudioProject | null) => void;
  onBookConsultation: (projectTitle?: string) => void;
  activeCategoryFilter?: ProjectCategory;
  onCategoryChange?: (category: ProjectCategory) => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  selectedProject,
  onSelectProject,
  onBookConsultation,
  activeCategoryFilter,
  onCategoryChange,
}) => {
  const [internalCategory, setInternalCategory] = useState<ProjectCategory>('All Projects');
  const activeCategory = activeCategoryFilter ?? internalCategory;

  const setCategory = (category: ProjectCategory) => {
    setInternalCategory(category);
    onCategoryChange?.(category);
  };

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All Projects') {
      return STUDIO_CONFIG.projects;
    }
    return STUDIO_CONFIG.projects.filter(
      (project) =>
        project.category === activeCategory ||
        project.secondaryCategories?.includes(activeCategory)
    );
  }, [activeCategory]);

  const getGridSpanClass = (aspect: StudioProject['aspect'], index: number) => {
    if (activeCategory !== 'All Projects') {
      return 'md:col-span-6 lg:col-span-4 aspect-[4/3]';
    }
    if (aspect === 'wide' || index === 0) {
      return 'md:col-span-12 lg:col-span-8 aspect-[16/10]';
    }
    if (aspect === 'portrait') {
      return 'md:col-span-6 lg:col-span-4 aspect-[3/4]';
    }
    if (aspect === 'square') {
      return 'md:col-span-6 lg:col-span-4 aspect-square';
    }
    return 'md:col-span-6 lg:col-span-6 aspect-[4/3]';
  };

  const relatedProjects = useMemo(() => {
    if (!selectedProject) return [];
    return selectedProject.relatedIds
      .map((id) => STUDIO_CONFIG.projects.find((p) => p.id === id))
      .filter((p): p is StudioProject => Boolean(p));
  }, [selectedProject]);

  return (
    <section id="portfolio" className="py-20 sm:py-28 lg:py-32 bg-[#F7F5F0] text-[#252525]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#A99B8A] mb-3">
              Curated Portfolio
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.8vw,3.4rem)] leading-[1.08] font-bold">
              Selected Works
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#252525]/75 max-w-md leading-relaxed">
            A curated collection of spaces designed with purpose, passion, and precision.
          </p>
        </div>

        {/* Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Portfolio categories"
          className="flex flex-wrap items-center gap-2 pb-10 mb-10 border-b border-[#252525]/12"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setCategory(category)}
                className={`px-4 py-2 rounded-full text-xs font-bold tracking-[0.08em] uppercase transition-colors cursor-pointer whitespace-nowrap shrink-0 border ${
                  isActive
                    ? 'bg-[#252525] text-[#F7F5F0] border-[#252525]'
                    : 'bg-white/70 text-[#252525]/75 border-[#252525]/15 hover:text-[#252525] hover:border-[#252525]/40'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Asymmetrical Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-7 lg:gap-8 items-start">
          {filteredProjects.map((project, idx) => (
            <motion.article
              layout
              key={project.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => onSelectProject(project)}
              className={`group cursor-pointer flex flex-col bg-[#FFFFFF]/70 rounded-2xl border border-[#252525]/12 p-3.5 sm:p-4 hover:border-[#252525]/35 transition-colors ${
                activeCategory === 'All Projects'
                  ? idx === 0
                    ? 'md:col-span-12 lg:col-span-8'
                    : project.aspect === 'portrait'
                    ? 'md:col-span-6 lg:col-span-4'
                    : project.aspect === 'square'
                    ? 'md:col-span-6 lg:col-span-4'
                    : 'md:col-span-6 lg:col-span-6'
                  : 'md:col-span-6 lg:col-span-4'
              }`}
            >
              <div
                className={`relative w-full overflow-hidden rounded-xl border border-[#252525]/10 bg-[#E9E2D8] mb-4 ${
                  getGridSpanClass(project.aspect, idx).split(' ').pop()
                }`}
              >
                <ResilientImage
                  src={project.image}
                  alt={`${project.title} in ${project.location}`}
                  fallbackVariant={project.artworkVariant}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />

                {/* Editorial Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#191816]/85 via-[#191816]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-6 text-white">
                  <div>
                    <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#E9E2D8] mb-1">
                      {project.category}
                    </p>
                    <p className="font-serif text-2xl font-bold">{project.title}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F7F5F0] text-[#252525] text-[11px] font-bold tracking-[0.12em] uppercase">
                    View Project
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>

              {/* Clean unboxed editorial metadata */}
              <div className="flex items-start justify-between gap-4 px-1 pb-1">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#A99B8A] mb-1">
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.location}</span>
                  </div>
                  <h3 className="font-serif text-2xl font-bold group-hover:text-[#A99B8A] transition-colors">
                    {project.title}
                  </h3>
                </div>
                <span className="font-mono text-xs font-semibold text-[#252525]/55 tabular-nums pt-1">
                  {project.year}
                </span>
              </div>
            </motion.article>
          ))}
        </div>

        <p className="mt-10 text-xs text-[#A99B8A]">
          Sample portfolio projects presented for studio demonstration — replace with commissioned case studies and photography.
        </p>
      </div>

      {/* Detailed Project Monograph Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#191816]/80 backdrop-blur-sm overflow-y-auto p-3 sm:p-6 lg:p-10"
            onClick={() => onSelectProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              className="max-w-5xl mx-auto bg-[#F7F5F0] text-[#252525] rounded-3xl overflow-hidden border border-[#252525]/15"
            >
              {/* Cover Visual */}
              <div className="relative aspect-[16/9] bg-[#E9E2D8] overflow-hidden">
                <ResilientImage
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  fallbackVariant={selectedProject.artworkVariant}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => onSelectProject(null)}
                  aria-label="Close project detail view"
                  className="absolute top-4 right-4 w-11 h-11 rounded-full bg-[#F7F5F0] text-[#252525] border border-[#252525]/15 flex items-center justify-center hover:bg-[#252525] hover:text-[#F7F5F0] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 sm:p-10 lg:p-14 space-y-12">
                {/* Header */}
                <div className="border-b border-[#252525]/12 pb-8">
                  <div className="flex flex-wrap items-center gap-3 text-xs font-bold tracking-[0.16em] uppercase text-[#A99B8A] mb-3">
                    <span>{selectedProject.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {selectedProject.location}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{selectedProject.area}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{selectedProject.year}</span>
                  </div>
                  <h3 id="project-modal-title" className="font-serif text-3xl sm:text-5xl font-bold">
                    {selectedProject.title}
                  </h3>
                </div>

                {/* Overview & Design Concept */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                  <div className="lg:col-span-7 space-y-8">
                    <div>
                      <h4 className="text-xs font-bold tracking-[0.18em] uppercase text-[#A99B8A] mb-3">
                        Project Overview
                      </h4>
                      <p className="text-base text-[#252525]/85 leading-relaxed">
                        {selectedProject.overview}
                      </p>
                    </div>
                    <div>
                      <h4 className="text-xs font-bold tracking-[0.18em] uppercase text-[#A99B8A] mb-3">
                        Design Concept
                      </h4>
                      <p className="text-base text-[#252525]/85 leading-relaxed">
                        {selectedProject.designConcept}
                      </p>
                    </div>
                  </div>

                  {/* Project Specifications */}
                  <div className="lg:col-span-5 bg-[#E9E2D8]/55 rounded-2xl border border-[#252525]/12 p-6 sm:p-8 space-y-5">
                    <h4 className="text-xs font-bold tracking-[0.18em] uppercase text-[#A99B8A]">
                      Project Details
                    </h4>
                    <dl className="divide-y divide-[#252525]/12 text-sm">
                      <div className="py-3 flex justify-between gap-4">
                        <dt className="text-[#252525]/65">Location</dt>
                        <dd className="font-bold text-right">{selectedProject.location}</dd>
                      </div>
                      <div className="py-3 flex justify-between gap-4">
                        <dt className="text-[#252525]/65">Area</dt>
                        <dd className="font-bold tabular-nums">{selectedProject.area}</dd>
                      </div>
                      <div className="py-3 flex justify-between gap-4">
                        <dt className="text-[#252525]/65">Timeline</dt>
                        <dd className="font-bold tabular-nums">{selectedProject.details.timeline}</dd>
                      </div>
                      <div className="py-3 flex justify-between gap-4">
                        <dt className="text-[#252525]/65">Lead Architect</dt>
                        <dd className="font-bold">{selectedProject.details.leadArchitect}</dd>
                      </div>
                      <div className="py-3 flex justify-between gap-4">
                        <dt className="text-[#252525]/65">Scope</dt>
                        <dd className="font-bold text-right">{selectedProject.details.scope}</dd>
                      </div>
                    </dl>
                  </div>
                </div>

                {/* Material & Color Palette */}
                <div>
                  <h4 className="text-xs font-bold tracking-[0.18em] uppercase text-[#A99B8A] mb-5">
                    Material & Color Palette
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
                    {selectedProject.palette.map((swatch) => (
                      <div key={swatch.name} className="space-y-2.5">
                        <div
                          className="h-20 w-full rounded-xl border border-[#252525]/15"
                          style={{ backgroundColor: swatch.hex }}
                        />
                        <p className="text-sm font-bold text-[#252525]">{swatch.name}</p>
                        <p className="text-xs text-[#252525]/65">
                          {swatch.material} · <span className="font-mono">{swatch.hex}</span>
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Project Gallery */}
                <div>
                  <h4 className="text-xs font-bold tracking-[0.18em] uppercase text-[#A99B8A] mb-5">
                    Project Gallery
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {selectedProject.galleryNotes.map((note, idx) => (
                      <div key={note} className="space-y-2.5">
                        <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-[#E9E2D8] border border-[#252525]/12">
                          <ResilientImage
                            src={selectedProject.galleryImages[idx] || selectedProject.image}
                            alt={note}
                            fallbackVariant={selectedProject.artworkVariant}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <p className="text-xs font-medium text-[#252525]/75 leading-relaxed">{note}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Direct Consultation & WhatsApp CTA */}
                <div className="flex flex-wrap items-center justify-between gap-4 py-6 px-6 sm:px-8 rounded-2xl bg-[#E9E2D8]/65 border border-[#252525]/12">
                  <div>
                    <p className="font-serif text-2xl font-bold">
                      Envisioning a similar transformation?
                    </p>
                    <p className="text-sm text-[#252525]/75">
                      Speak directly with our senior design team about your residence or commercial space.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        const title = selectedProject.title;
                        onSelectProject(null);
                        onBookConsultation(title);
                      }}
                      className="px-6 py-3 rounded-full bg-[#252525] text-[#F7F5F0] text-xs tracking-[0.14em] uppercase font-bold hover:bg-[#3a3835] transition-colors cursor-pointer"
                    >
                      Book Consultation
                    </button>
                    <a
                      href={getWhatsAppUrl(
                        `Hello! I loved the "${selectedProject.title}" project and would like to discuss a similar interior design project.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white border border-[#252525]/20 text-xs tracking-[0.12em] uppercase font-bold hover:bg-[#F7F5F0] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-[#25D366]" />
                      WhatsApp About Project
                    </a>
                  </div>
                </div>

                {/* Related Projects */}
                {relatedProjects.length > 0 && (
                  <div className="pt-4 border-t border-[#252525]/12">
                    <h4 className="text-xs font-bold tracking-[0.18em] uppercase text-[#A99B8A] mb-6">
                      Related Projects
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                      {relatedProjects.map((rel) => (
                        <button
                          key={rel.id}
                          type="button"
                          onClick={() => onSelectProject(rel)}
                          className="group text-left cursor-pointer"
                        >
                          <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-[#252525]/12 bg-[#E9E2D8] mb-3">
                            <ResilientImage
                              src={rel.image}
                              alt={rel.title}
                              fallbackVariant={rel.artworkVariant}
                              className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                            />
                          </div>
                          <p className="text-xs font-semibold text-[#A99B8A] mb-0.5">{rel.category}</p>
                          <p className="font-serif text-xl font-bold group-hover:text-[#A99B8A] transition-colors">
                            {rel.title}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
