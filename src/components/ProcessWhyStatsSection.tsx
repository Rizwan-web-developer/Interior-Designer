import React, { useEffect, useRef, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Compass,
  Eye,
  Hammer,
  Layers,
  MessageSquare,
  Palette,
  Ruler,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { motion, useInView } from 'motion/react';
import { STUDIO_CONFIG } from '../config/studioConfig';

const PROCESS_ICONS = [Compass, Palette, Eye, Hammer, Sparkles];

const WHY_ICONS = [
  Compass,
  Users,
  Layers,
  Ruler,
  CheckCircle2,
  MessageSquare,
  ShieldCheck,
  Award,
];

const AnimatedCounter: React.FC<{ target: number; suffix: string }> = ({
  target,
  suffix,
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1100;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
};

export const ProcessWhyStatsSection: React.FC = () => {
  return (
    <>
      {/* 8. Design Process Section */}
      <section id="process" className="py-20 sm:py-28 lg:py-32 bg-[#F7F5F0] text-[#252525]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="mb-14 lg:mb-16 max-w-2xl">
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#A99B8A] mb-3">
              Our Methodology
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.1] font-bold text-balance">
              From First Conversation to Final Reveal.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
            {STUDIO_CONFIG.processSteps.map((step, idx) => {
              const Icon = PROCESS_ICONS[idx] || Compass;
              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col justify-between p-6 sm:p-7 rounded-2xl bg-[#FFFFFF]/80 border border-[#252525]/12"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="font-serif font-bold text-3xl text-[#A99B8A] tabular-nums">
                        {step.step}
                      </span>
                      <span className="w-9 h-9 rounded-full border border-[#252525]/12 flex items-center justify-center bg-[#F7F5F0]">
                        <Icon className="w-4 h-4 text-[#252525]/75" strokeWidth={1.6} />
                      </span>
                    </div>
                    <h3 className="font-serif text-2xl font-bold mb-3">{step.title}</h3>
                    <p className="text-sm text-[#252525]/75 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. Why Choose Us Section */}
      <section className="py-20 sm:py-24 bg-[#FFFFFF] text-[#252525] border-y border-[#252525]/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#A99B8A] mb-3">
                The Atelier Standard
              </p>
              <h2 className="font-serif text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.1] font-bold text-balance">
                Thoughtful Design. Exceptional Results.
              </h2>
            </div>
            <p className="text-sm text-[#252525]/70 max-w-md leading-relaxed">
              Every commission is guided by architectural rigor, transparent budgets, and an uncompromising standard of craft.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {STUDIO_CONFIG.whyChooseUs.map((benefit, idx) => {
              const Icon = WHY_ICONS[idx % WHY_ICONS.length];
              return (
                <div
                  key={benefit.title}
                  className="p-7 rounded-2xl border border-[#252525]/12 bg-[#F7F5F0]/55 flex flex-col justify-between hover:border-[#252525]/30 transition-colors"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-white border border-[#252525]/10 flex items-center justify-center mb-5">
                      <Icon className="w-5 h-5 text-[#A99B8A]" strokeWidth={1.6} />
                    </div>
                    <h3 className="font-serif text-xl font-bold mb-2.5">
                      {benefit.title}
                    </h3>
                    <p className="text-sm text-[#252525]/75 leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. Statistics Strip */}
      <section className="py-16 sm:py-20 bg-[#252525] text-[#F7F5F0]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-10">
            {STUDIO_CONFIG.statistics.map((stat) => (
              <div
                key={stat.label}
                className="space-y-2 p-5 sm:p-6 rounded-2xl border border-white/12 bg-white/5"
              >
                <p className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-[#F7F5F0]">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </p>
                <p className="text-xs sm:text-sm font-semibold tracking-[0.08em] uppercase text-[#E9E2D8]/85">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-8 pt-6 border-t border-white/10 text-xs text-[#A99B8A]">
            {STUDIO_CONFIG.statisticsNote}
          </p>
        </div>
      </section>
    </>
  );
};
