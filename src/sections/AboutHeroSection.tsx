import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView } from 'framer-motion';
import { ArrowDownRight, Download, Terminal } from 'lucide-react';
import type { ProfileInfo, SectionId } from '../data/portfolioData';

interface AboutHeroSectionProps {
  profile: ProfileInfo;
  onNavigate: (id: SectionId) => void;
}

const ROTATING_ROLES = [
  'Desarrollador Full Stack',
  'Ingeniero de Sistemas',
  'Especialista Soporte TI',
  'Arquitecto de Apps Web',
] as const;

interface MetricConfig {
  id: string;
  target: number;
  suffix: string;
  label: string;
}

const HERO_METRICS: MetricConfig[] = [
  {
    id: 'systems',
    target: 4,
    suffix: '',
    label: 'Sistemas Web en Producción',
  },
  {
    id: 'years',
    target: 5,
    suffix: '+',
    label: 'Años en Tecnología y TI',
  },
  {
    id: 'certs',
    target: 8,
    suffix: '+',
    label: 'Certificaciones Técnicas',
  },
];

function TypewriterRoles() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = ROTATING_ROLES[roleIndex];

    let timeoutMs = isDeleting ? 34 : 58;

    if (!isDeleting && charCount === currentWord.length) {
      timeoutMs = 1900;
    } else if (isDeleting && charCount === 0) {
      timeoutMs = 320;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting) {
        if (charCount < currentWord.length) {
          setCharCount((prev) => prev + 1);
        } else {
          setIsDeleting(true);
        }
      } else if (charCount > 0) {
        setCharCount((prev) => prev - 1);
      } else {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % ROTATING_ROLES.length);
      }
    }, timeoutMs);

    return () => window.clearTimeout(timer);
  }, [charCount, isDeleting, roleIndex]);

  const visibleText = ROTATING_ROLES[roleIndex].slice(0, charCount);

  return (
    <div className="inline-flex max-w-full flex-wrap items-center gap-1.5 rounded-full border border-white/[0.1] bg-[#0B0F0D]/90 px-4 py-2 text-xs sm:text-sm shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] backdrop-blur-md">
      <Terminal className="mr-1 h-3.5 w-3.5 shrink-0 text-[#22C55E]" />
      <span className="text-[#94A3B8]">¡Hola! Soy</span>
      <span className="font-mono font-semibold text-[#22C55E]">
        {visibleText}
        <motion.span
          aria-hidden="true"
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 0.85, repeat: Infinity, ease: 'linear' }}
          className="ml-0.5 inline-block h-4 w-[2px] translate-y-[2px] bg-[#22C55E]"
        />
      </span>
    </div>
  );
}

function CountUpMetric({ target, suffix, label }: MetricConfig) {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const controls = animate(0, target, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        setDisplayValue(Math.round(latest));
      },
    });

    return () => controls.stop();
  }, [isInView, target]);

  return (
    <div
      ref={ref}
      className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#080A09]/70 p-4 sm:p-5 transition-colors hover:border-[#22C55E]/35"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-8 -right-8 h-20 w-20 rounded-full bg-[#22C55E]/[0.06] blur-xl transition-opacity group-hover:bg-[#22C55E]/[0.14]"
      />
      <div className="font-display flex items-baseline gap-0.5 text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC]">
        <span>{displayValue}</span>
        <span className="text-[#22C55E]">{suffix}</span>
      </div>
      <p className="mt-1.5 text-xs sm:text-sm leading-snug text-[#94A3B8]">
        {label}
      </p>
    </div>
  );
}

export function AboutHeroSection({
  profile,
  onNavigate,
}: AboutHeroSectionProps) {
  return (
    <section
      id="sobre-mi"
      className="scroll-mt-24 relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111513]/85 p-6 sm:p-8 lg:p-10 backdrop-blur-xl shadow-[0_18px_50px_rgba(0,0,0,0.45)]"
    >
      {/* Subtle radial glow inside hero card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-64 w-64 rounded-full bg-[#22C55E]/[0.07] blur-[90px]"
      />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 space-y-6"
      >
        {/* Minimalist label with pulsing green dot */}
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22C55E] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22C55E]" />
          </span>
          <span className="font-mono text-xs font-medium tracking-[0.18em] text-[#22C55E] uppercase">
            SOBRE MÍ
          </span>
        </div>

        {/* Interactive Typewriter Capsule */}
        <div>
          <TypewriterRoles />
        </div>

        {/* High-impact Headline */}
        <h2 className="font-display text-4xl sm:text-5xl xl:text-6xl font-bold tracking-tight leading-[1.06] text-[#F8FAFC]">
          Código que Impulsa{' '}
          <span className="bg-gradient-to-r from-[#F8FAFC] via-[#A7F3D0] to-[#22C55E] bg-clip-text text-transparent">
            Operaciones Reales
          </span>
        </h2>

        {/* Concise 3-line max professional intro */}
        <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-[#94A3B8]">
          Diseño y desarrollo sistemas web modernos, ERP/POS y plataformas en la
          nube de alto rendimiento, respaldados por experiencia real en
          infraestructura, redes y soporte TI avanzado.
        </p>

        {/* Subtle Quick Action Buttons */}
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <a
            href="#proyectos"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('proyectos');
            }}
            className="inline-flex items-center gap-2 rounded-full border border-[#22C55E]/40 bg-[#22C55E]/15 px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#F8FAFC] transition-all hover:border-[#22C55E] hover:bg-[#22C55E] hover:text-[#051409]"
          >
            <span>Ver Proyectos</span>
            <ArrowDownRight className="h-4 w-4" />
          </a>

          <a
            href={profile.cvPath}
            download="CV_Juan_Quispe.pdf"
            className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-[#080A09]/75 px-5 py-2.5 text-xs sm:text-sm font-medium text-[#94A3B8] transition-all hover:border-white/[0.22] hover:text-[#F8FAFC]"
          >
            <Download className="h-4 w-4 text-[#22C55E]" />
            <span>Descargar CV</span>
          </a>
        </div>

        {/* 3 Large CountUp Metrics */}
        <div className="grid grid-cols-1 gap-3 pt-4 border-t border-white/[0.08] sm:grid-cols-3 sm:gap-4">
          {HERO_METRICS.map((metric) => (
            <CountUpMetric key={metric.id} {...metric} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
