import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Cloud,
  Database,
  Layers,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react';
import type { ServiceIconId, ServiceItem } from '../data/portfolioData';

interface ServicesSectionProps {
  services: ServiceItem[];
  onRequestService: (serviceTitle: string) => void;
}

const HEADING_WORDS = [
  'Soluciones',
  'Tecnológicas',
  'Que',
  'Generan',
  'Impacto',
] as const;

const SERVICE_ICONS: Record<ServiceIconId, LucideIcon> = {
  erp: Layers,
  cloud: Cloud,
  database: Database,
  security: ShieldCheck,
};

interface ScrollRevealWordProps {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}

function ScrollRevealWord({
  word,
  index,
  total,
  progress,
}: ScrollRevealWordProps) {
  const step = 1 / total;
  const start = Math.max(0, index * step * 0.72);
  const end = Math.min(1, start + 0.42);

  const opacity = useTransform(progress, [start, end], [0.28, 1]);
  const color = useTransform(progress, [start, end], ['#64748B', '#F8FAFC']);

  return (
    <motion.span style={{ opacity, color }} className="inline-block mr-[0.26em]">
      {word}
    </motion.span>
  );
}

export function ServicesSection({
  services,
  onRequestService,
}: ServicesSectionProps) {
  const headingRef = useRef<HTMLDivElement | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(
    services[0]?.id ?? null,
  );

  const { scrollYProgress } = useScroll({
    target: headingRef,
    offset: ['start 90%', 'center 52%'],
  });

  return (
    <section
      id="servicios"
      className="scroll-mt-24 relative rounded-2xl border border-white/[0.08] bg-[#111513]/85 p-6 sm:p-8 lg:p-10 backdrop-blur-xl shadow-[0_18px_50px_rgba(0,0,0,0.45)]"
    >
      {/* Header with Scroll-Linked Opacity/Color Reveal */}
      <div ref={headingRef} className="relative space-y-3 pb-8">
        <div className="flex items-center gap-2.5">
          <span className="h-2 w-2 rounded-full bg-[#22C55E] shadow-[0_0_8px_#22C55E]" />
          <span className="font-mono text-xs font-medium tracking-[0.18em] text-[#22C55E] uppercase">
            SERVICIOS
          </span>
        </div>

        <h2 className="font-display max-w-3xl text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.1]">
          {HEADING_WORDS.map((word, index) => (
            <ScrollRevealWord
              key={word}
              word={word}
              index={index}
              total={HEADING_WORDS.length}
              progress={scrollYProgress}
            />
          ))}
        </h2>
      </div>

      {/* Interactive 4-Row Service List */}
      <div className="border-y border-white/10 divide-y divide-white/10">
        {services.map((service) => {
          const isExpanded = expandedId === service.id;
          const ServiceIcon = SERVICE_ICONS[service.iconKind];
          const detailsId = `service-details-${service.id}`;

          return (
            <div
              key={service.id}
              className={`group relative transition-colors duration-300 ${
                isExpanded
                  ? 'bg-[#22C55E]/[0.035]'
                  : 'hover:bg-[#22C55E]/[0.025]'
              }`}
            >
              {/* Left Emerald Accent Illumination Bar */}
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute top-3 bottom-3 left-0 w-[3px] rounded-full bg-[#22C55E] shadow-[0_0_14px_rgba(34,197,94,0.85)] transition-all duration-300 ${
                  isExpanded
                    ? 'opacity-100 scale-y-100'
                    : 'opacity-0 scale-y-50 group-hover:opacity-100 group-hover:scale-y-100'
                }`}
              />

              <button
                type="button"
                onClick={() =>
                  setExpandedId((prev) =>
                    prev === service.id ? null : service.id,
                  )
                }
                aria-expanded={isExpanded}
                aria-controls={detailsId}
                className="relative z-10 flex w-full items-center justify-between gap-4 py-6 sm:py-7 pl-4 pr-2 sm:pl-6 sm:pr-3 text-left"
              >
                <div className="flex min-w-0 items-start gap-4 sm:gap-6">
                  {/* Number 01/ .. 04/ */}
                  <span
                    className={`mt-1.5 shrink-0 font-mono text-sm sm:text-base font-medium transition-colors duration-300 ${
                      isExpanded
                        ? 'text-[#22C55E]'
                        : 'text-[#94A3B8] group-hover:text-[#22C55E]'
                    }`}
                  >
                    {service.number}
                  </span>

                  {/* Icon + Title & Subtitle */}
                  <div className="min-w-0 space-y-1.5 transition-transform duration-300 group-hover:translate-x-1.5">
                    <div className="flex items-center gap-3">
                      <span
                        className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors duration-300 ${
                          isExpanded
                            ? 'border-[#22C55E]/40 bg-[#22C55E]/15 text-[#22C55E]'
                            : 'border-white/[0.08] bg-[#080A09]/80 text-[#94A3B8] group-hover:border-[#22C55E]/35 group-hover:text-[#22C55E]'
                        }`}
                      >
                        <ServiceIcon className="h-4 w-4" />
                      </span>
                      <h3
                        className={`font-display text-lg sm:text-2xl lg:text-[26px] font-bold tracking-tight transition-colors duration-300 ${
                          isExpanded
                            ? 'text-[#F8FAFC]'
                            : 'text-[#F8FAFC] group-hover:text-[#22C55E]'
                        }`}
                      >
                        {service.title}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-[#94A3B8] sm:pl-12">
                      {service.subtitle}
                    </p>
                  </div>
                </div>

                {/* Right Arrow */}
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                    isExpanded
                      ? 'border-[#22C55E]/50 bg-[#22C55E]/15 text-[#22C55E]'
                      : 'border-white/[0.08] bg-[#080A09]/60 text-[#94A3B8] group-hover:border-[#22C55E]/45 group-hover:text-[#22C55E]'
                  }`}
                >
                  <ArrowRight
                    className={`h-4 w-4 transition-transform duration-300 ${
                      isExpanded ? 'rotate-90' : 'group-hover:translate-x-1'
                    }`}
                  />
                </span>
              </button>

              {/* Expandable Service Tech Stack + Direct Contact CTA */}
              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    id={detailsId}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="relative z-10 overflow-hidden"
                  >
                    <div className="ml-4 sm:ml-16 mr-2 sm:mr-3 mb-6 rounded-xl border border-white/[0.08] bg-[#080A09]/75 p-4 sm:p-5 space-y-4">
                      <p className="max-w-3xl text-xs sm:text-sm leading-relaxed text-[#94A3B8]">
                        {service.description}
                      </p>

                      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex flex-wrap gap-2">
                          {service.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full border border-white/[0.08] bg-[#111513] px-3 py-1 font-mono text-[11px] text-[#CBD5E1]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <a
                          href="#contacto"
                          onClick={(e) => {
                            e.preventDefault();
                            onRequestService(service.title);
                          }}
                          className="inline-flex shrink-0 items-center justify-center gap-1.5 self-start rounded-full bg-[#22C55E] px-4 py-2 text-xs font-semibold text-[#051409] shadow-[0_0_20px_rgba(34,197,94,0.25)] transition-all hover:bg-[#34D369] sm:self-auto"
                        >
                          <span>Solicitar este servicio</span>
                          <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.5]" />
                        </a>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
