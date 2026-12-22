import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  ChevronLeft,
  ChevronRight,
  Code2,
  Database,
  Network,
  ShieldCheck,
} from 'lucide-react';
import { SiCisco } from 'react-icons/si';
import { GrOracle } from 'react-icons/gr';
import type { CertificationItem } from '../data/portfolioData';

interface CertificationsSectionProps {
  certifications: CertificationItem[];
}

function CertificationIcon({ cert }: { cert: CertificationItem }) {
  const issuerLower = cert.issuer.toLowerCase();
  const titleLower = cert.title.toLowerCase();

  if (issuerLower.includes('cisco')) {
    return <SiCisco className="h-6 w-6 text-[#22C55E]" />;
  }
  if (titleLower.includes('oracle')) {
    return <GrOracle className="h-5 w-5 text-[#22C55E]" />;
  }
  if (cert.area === 'security') {
    return <ShieldCheck className="h-5 w-5 text-[#22C55E]" />;
  }
  if (cert.area === 'networking') {
    return <Network className="h-5 w-5 text-[#22C55E]" />;
  }
  if (cert.area === 'cloud-db') {
    return <Database className="h-5 w-5 text-[#22C55E]" />;
  }
  if (cert.area === 'backend') {
    return <Code2 className="h-5 w-5 text-[#22C55E]" />;
  }
  return <Award className="h-5 w-5 text-[#22C55E]" />;
}

export function CertificationsSection({
  certifications,
}: CertificationsSectionProps) {
  const [cardsPerView, setCardsPerView] = useState(3);
  const [startIndex, setStartIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const updateViewCount = () => {
      if (window.innerWidth < 640) {
        setCardsPerView(1);
      } else if (window.innerWidth < 1024) {
        setCardsPerView(2);
      } else {
        setCardsPerView(3);
      }
    };

    updateViewCount();
    window.addEventListener('resize', updateViewCount);
    return () => window.removeEventListener('resize', updateViewCount);
  }, []);

  const maxStartIndex = Math.max(0, certifications.length - cardsPerView);
  const safeStartIndex = Math.min(startIndex, maxStartIndex);
  const visibleCerts = certifications.slice(
    safeStartIndex,
    safeStartIndex + cardsPerView,
  );

  const handlePrev = () => {
    if (safeStartIndex === 0) return;
    setDirection(-1);
    setStartIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    if (safeStartIndex >= maxStartIndex) return;
    setDirection(1);
    setStartIndex((prev) => Math.min(maxStartIndex, prev + 1));
  };

  return (
    <section
      id="certificaciones"
      className="scroll-mt-24 rounded-2xl border border-white/[0.08] bg-[#111513]/85 p-6 sm:p-8 lg:p-10 backdrop-blur-xl shadow-[0_18px_50px_rgba(0,0,0,0.45)]"
    >
      {/* Header + Circular Navigation Arrows in Top-Right */}
      <div className="flex flex-col gap-5 border-b border-white/[0.08] pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-[#22C55E] shadow-[0_0_8px_#22C55E]" />
            <span className="font-mono text-xs font-medium tracking-[0.18em] text-[#22C55E] uppercase">
              CERTIFICACIONES
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC]">
            8 Certificaciones Acreditadas
          </h2>
          <p className="text-xs sm:text-sm text-[#94A3B8]">
            Formación continua validada por Cisco Networking Academy, UNI y Lima Educa.
          </p>
        </div>

        <div className="flex items-center justify-between gap-4 sm:justify-end">
          <span className="font-mono text-xs text-[#94A3B8]">
            <span className="text-[#F8FAFC] font-semibold">
              {String(safeStartIndex + 1).padStart(2, '0')}
            </span>
            {' — '}
            <span className="text-[#F8FAFC] font-semibold">
              {String(
                Math.min(safeStartIndex + cardsPerView, certifications.length),
              ).padStart(2, '0')}
            </span>
            {' / '}
            {String(certifications.length).padStart(2, '0')}
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              disabled={safeStartIndex === 0}
              aria-label="Certificación anterior"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.1] bg-[#080A09]/80 text-[#F8FAFC] transition-all hover:border-[#22C55E]/50 hover:bg-[#22C55E]/10 hover:text-[#22C55E] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-white/[0.1] disabled:hover:bg-[#080A09]/80 disabled:hover:text-[#F8FAFC]"
            >
              <ChevronLeft className="h-4.5 w-4.5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              disabled={safeStartIndex >= maxStartIndex}
              aria-label="Siguiente certificación"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.1] bg-[#080A09]/80 text-[#F8FAFC] transition-all hover:border-[#22C55E]/50 hover:bg-[#22C55E]/10 hover:text-[#22C55E] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-white/[0.1] disabled:hover:bg-[#080A09]/80 disabled:hover:text-[#F8FAFC]"
            >
              <ChevronRight className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Carousel Grid */}
      <div className="mt-7 overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false} custom={direction}>
          <motion.div
            key={`${safeStartIndex}-${cardsPerView}`}
            custom={direction}
            initial={{ opacity: 0, x: direction > 0 ? 28 : -28 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction > 0 ? -28 : 28 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {visibleCerts.map((cert) => (
              <article
                key={cert.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111513] p-5 sm:p-6 transition-all duration-300 hover:border-[#22C55E]/35 hover:shadow-[0_14px_38px_rgba(34,197,94,0.08)]"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full bg-[#22C55E]/[0.05] blur-2xl transition-opacity group-hover:bg-[#22C55E]/[0.12]"
                />

                <div>
                  {/* Top Icon + Year Badge */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.08] bg-[#080A09]/85 shadow-inner">
                      <CertificationIcon cert={cert} />
                    </div>

                    <span className="rounded-full border border-[#22C55E]/30 bg-[#22C55E]/10 px-3 py-1 font-mono text-xs font-semibold text-[#22C55E]">
                      {cert.year}
                    </span>
                  </div>

                  {/* Title & Issuer */}
                  <div className="mt-5 space-y-1.5">
                    <h3 className="font-display text-lg font-bold tracking-tight text-[#F8FAFC] transition-colors group-hover:text-[#22C55E]">
                      {cert.title}
                    </h3>
                    <p className="font-mono text-[11px] font-medium text-[#94A3B8]">
                      {cert.issuer}
                    </p>
                  </div>

                  {/* Brief Validated Competency */}
                  <p className="mt-3.5 text-xs sm:text-sm leading-relaxed text-[#94A3B8]">
                    {cert.competency}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/[0.06] pt-3 font-mono text-[11px] text-[#94A3B8]/80">
                  <span>EMISIÓN</span>
                  <span className="text-[#CBD5E1]">{cert.date}</span>
                </div>
              </article>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Subtle Progress Dots */}
      {maxStartIndex > 0 && (
        <div
          aria-label="Indicadores del carrusel"
          className="mt-6 flex items-center justify-center gap-1.5"
        >
          {Array.from({ length: maxStartIndex + 1 }).map((_, idx) => {
            const isCurrent = idx === safeStartIndex;
            return (
              <button
                key={`cert-dot-${idx}`}
                type="button"
                onClick={() => {
                  setDirection(idx > safeStartIndex ? 1 : -1);
                  setStartIndex(idx);
                }}
                aria-label={`Ir a posición ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  isCurrent
                    ? 'w-7 bg-[#22C55E]'
                    : 'w-2 bg-white/15 hover:bg-white/30'
                }`}
              />
            );
          })}
        </div>
      )}
    </section>
  );
}
