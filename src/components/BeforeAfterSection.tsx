import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, MoveHorizontal } from 'lucide-react';
import { STUDIO_CONFIG, type TransformationCase } from '../config/studioConfig';
import { ResilientImage } from './ResilientImage';

interface BeforeAfterSectionProps {
  onViewProject: (projectId: string) => void;
}

export const BeforeAfterSection: React.FC<BeforeAfterSectionProps> = ({
  onViewProject,
}) => {
  const [activeCase, setActiveCase] = useState<TransformationCase>(
    STUDIO_CONFIG.transformations[0]
  );
  const [sliderPos, setSliderPos] = useState<number>(52);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = useCallback((clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(4, Math.min(96, rawPct));
    setSliderPos(Number(clamped.toFixed(2)));
  }, []);

  useEffect(() => {
    if (!isDragging) return;

    const handlePointerMove = (e: PointerEvent) => {
      updateFromClientX(e.clientX);
    };
    const handlePointerUp = () => {
      setIsDragging(false);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };
  }, [isDragging, updateFromClientX]);

  const handleSelectTransformation = (item: TransformationCase) => {
    setActiveCase(item);
    setSliderPos(50);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSliderPos((p) => Math.max(4, p - 4));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSliderPos((p) => Math.min(96, p + 4));
    }
  };

  return (
    <section id="transformations" className="py-20 sm:py-28 lg:py-32 bg-[#E9E2D8]/55 text-[#252525]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#A99B8A] mb-3">
              Before &amp; After Transformations
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3.3rem)] leading-[1.08] font-bold text-balance">
              From Ordinary to Extraordinary.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#252525]/75 max-w-md leading-relaxed">
            See the transformation. Experience the difference. Drag the handle across each study to compare existing conditions with the completed space.
          </p>
        </div>

        {/* Transformation Selector Tabs */}
        <div
          role="tablist"
          aria-label="Transformation case studies"
          className="flex flex-wrap gap-2 mb-8"
        >
          {STUDIO_CONFIG.transformations.map((item) => {
            const isSelected = activeCase.id === item.id;
            return (
              <button
                key={item.id}
                role="tab"
                aria-selected={isSelected}
                type="button"
                onClick={() => handleSelectTransformation(item)}
                className={`px-4 py-2 rounded-full text-xs font-bold tracking-[0.08em] uppercase transition-colors cursor-pointer whitespace-nowrap shrink-0 border ${
                  isSelected
                    ? 'bg-[#252525] text-[#F7F5F0] border-[#252525]'
                    : 'bg-[#F7F5F0] text-[#252525]/75 border-[#252525]/15 hover:text-[#252525] hover:border-[#252525]/40'
                }`}
              >
                {item.title}
              </button>
            );
          })}
        </div>

        {/* Interactive Comparison Slider */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-9">
            <div
              ref={containerRef}
              onPointerDown={(e) => {
                setIsDragging(true);
                updateFromClientX(e.clientX);
              }}
              onKeyDown={handleKeyDown}
              tabIndex={0}
              role="slider"
              aria-label={`Before and after comparison slider for ${activeCase.title}`}
              aria-valuemin={4}
              aria-valuemax={96}
              aria-valuenow={Math.round(sliderPos)}
              className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden rounded-3xl border border-[#252525]/15 bg-[#252525] select-none cursor-ew-resize touch-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#252525]"
            >
              {/* RIGHT / AFTER Layer */}
              <div className="absolute inset-0">
                <ResilientImage
                  src={activeCase.afterImage}
                  alt={`${activeCase.title} — After transformation`}
                  fallbackVariant="living-arch"
                  className="w-full h-full object-cover pointer-events-none"
                />
                <span className="absolute top-4 right-4 z-10 px-4 py-1.5 rounded-full bg-[#252525]/85 text-[#F7F5F0] text-[11px] font-bold tracking-[0.18em] uppercase pointer-events-none border border-white/15">
                  After
                </span>
              </div>

              {/* LEFT / BEFORE Layer */}
              <div
                className="absolute inset-0"
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              >
                <ResilientImage
                  src={activeCase.beforeImage}
                  alt={`${activeCase.title} — Before renovation`}
                  fallbackVariant="space-plan"
                  className="w-full h-full object-cover pointer-events-none"
                />
                <span className="absolute top-4 left-4 z-10 px-4 py-1.5 rounded-full bg-[#F7F5F0]/95 text-[#252525] text-[11px] font-bold tracking-[0.18em] uppercase pointer-events-none border border-[#252525]/15">
                  Before
                </span>
              </div>

              {/* Vertical Divider & Draggable Handle */}
              <div
                aria-hidden="true"
                className="absolute top-0 bottom-0 z-20 w-[2px] bg-white/95 shadow-sm pointer-events-none"
                style={{ left: `${sliderPos}%`, transform: 'translateX(-50%)' }}
              >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-[#F7F5F0] text-[#252525] border border-[#252525]/25 shadow-lg flex items-center justify-center">
                  <MoveHorizontal className="w-4 h-4" />
                </div>
              </div>
            </div>
          </div>

          {/* Case Metadata Panel */}
          <div className="lg:col-span-3 bg-[#F7F5F0] rounded-3xl p-7 sm:p-8 flex flex-col justify-between border border-[#252525]/15">
            <div>
              <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#A99B8A] mb-2">
                {activeCase.category}
              </p>
              <h3 className="font-serif text-3xl font-bold mb-4">
                {activeCase.title}
              </h3>
              <p className="text-sm text-[#252525]/80 leading-relaxed mb-6">
                {activeCase.description}
              </p>

              <div className="pt-5 border-t border-[#252525]/12">
                <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#A99B8A] mb-2">
                  Architectural Scope
                </p>
                <p className="text-xs text-[#252525]/75 leading-relaxed">
                  {activeCase.scopeSummary}
                </p>
              </div>
            </div>

            <div className="pt-8 space-y-4">
              <div className="flex items-center justify-between text-xs font-semibold text-[#252525]/65 font-mono tabular-nums">
                <span>BEFORE {Math.round(sliderPos)}%</span>
                <span>AFTER {Math.round(100 - sliderPos)}%</span>
              </div>
              <button
                type="button"
                onClick={() => onViewProject(activeCase.projectId)}
                className="w-full py-3.5 px-5 rounded-full bg-[#252525] text-[#F7F5F0] text-xs tracking-[0.14em] uppercase font-bold hover:bg-[#3a3835] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                View Full Project
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
