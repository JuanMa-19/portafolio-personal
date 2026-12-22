import { useState, type MouseEvent } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import type { IconType } from 'react-icons';
import { DiMsqlServer } from 'react-icons/di';
import { FaJava } from 'react-icons/fa6';
import { GrOracle } from 'react-icons/gr';
import {
  SiCisco,
  SiFirebase,
  SiLinux,
  SiMysql,
  SiPhp,
  SiPython,
  SiReact,
  SiSpringboot,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si';
import type { StackCategory } from '../data/portfolioData';

interface TechStackSectionProps {
  stack: StackCategory[];
}

interface OrbTechConfig {
  id: string;
  name: string;
  category: string;
  icon: IconType;
  accentColor: string;
  sizeClass: string;
  depth: number;
  floatDuration: number;
  floatDelay: number;
  floatOffset: number;
}

const TECH_ORBS: OrbTechConfig[] = [
  {
    id: 'react',
    name: 'React',
    category: 'Frontend',
    icon: SiReact,
    accentColor: '#61DAFB',
    sizeClass: 'h-16 w-16 sm:h-[72px] sm:w-[72px]',
    depth: 18,
    floatDuration: 4.2,
    floatDelay: 0,
    floatOffset: 8,
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'Frontend',
    icon: SiTypescript,
    accentColor: '#3178C6',
    sizeClass: 'h-15 w-15 sm:h-16 sm:w-16',
    depth: 14,
    floatDuration: 4.8,
    floatDelay: 0.3,
    floatOffset: 6,
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: 'Frontend',
    icon: SiTailwindcss,
    accentColor: '#38BDF8',
    sizeClass: 'h-15 w-15 sm:h-16 sm:w-16',
    depth: 20,
    floatDuration: 4.5,
    floatDelay: 0.6,
    floatOffset: 9,
  },
  {
    id: 'firebase',
    name: 'Firebase',
    category: 'Datos / Cloud',
    icon: SiFirebase,
    accentColor: '#FFCA28',
    sizeClass: 'h-16 w-16 sm:h-[72px] sm:w-[72px]',
    depth: 22,
    floatDuration: 5.0,
    floatDelay: 0.2,
    floatOffset: 8,
  },
  {
    id: 'java',
    name: 'Java',
    category: 'Backend',
    icon: FaJava,
    accentColor: '#F89820',
    sizeClass: 'h-15 w-15 sm:h-16 sm:w-16',
    depth: 12,
    floatDuration: 4.6,
    floatDelay: 0.8,
    floatOffset: 7,
  },
  {
    id: 'spring-boot',
    name: 'Spring Boot',
    category: 'Backend',
    icon: SiSpringboot,
    accentColor: '#6DB33F',
    sizeClass: 'h-14 w-14 sm:h-15 sm:w-15',
    depth: 16,
    floatDuration: 4.4,
    floatDelay: 0.4,
    floatOffset: 8,
  },
  {
    id: 'python',
    name: 'Python',
    category: 'Backend',
    icon: SiPython,
    accentColor: '#FFD43B',
    sizeClass: 'h-15 w-15 sm:h-16 sm:w-16',
    depth: 19,
    floatDuration: 5.2,
    floatDelay: 0.9,
    floatOffset: 7,
  },
  {
    id: 'php',
    name: 'PHP',
    category: 'Backend',
    icon: SiPhp,
    accentColor: '#777BB4',
    sizeClass: 'h-14 w-14 sm:h-15 sm:w-15',
    depth: 15,
    floatDuration: 4.7,
    floatDelay: 0.5,
    floatOffset: 6,
  },
  {
    id: 'sql-server',
    name: 'SQL Server',
    category: 'Datos / Cloud',
    icon: DiMsqlServer,
    accentColor: '#EF4444',
    sizeClass: 'h-14 w-14 sm:h-15 sm:w-15',
    depth: 17,
    floatDuration: 4.9,
    floatDelay: 0.1,
    floatOffset: 8,
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'Datos / Cloud',
    icon: SiMysql,
    accentColor: '#4479A1',
    sizeClass: 'h-15 w-15 sm:h-16 sm:w-16',
    depth: 21,
    floatDuration: 4.3,
    floatDelay: 0.7,
    floatOffset: 7,
  },
  {
    id: 'oracle',
    name: 'Oracle',
    category: 'Datos / Cloud',
    icon: GrOracle,
    accentColor: '#F80000',
    sizeClass: 'h-14 w-14 sm:h-15 sm:w-15',
    depth: 13,
    floatDuration: 5.1,
    floatDelay: 0.35,
    floatOffset: 6,
  },
  {
    id: 'cisco',
    name: 'Cisco / Redes',
    category: 'Infraestructura & Redes',
    icon: SiCisco,
    accentColor: '#22C55E',
    sizeClass: 'h-16 w-16 sm:h-[70px] sm:w-[70px]',
    depth: 24,
    floatDuration: 4.6,
    floatDelay: 0.65,
    floatOffset: 9,
  },
  {
    id: 'linux',
    name: 'Linux',
    category: 'Infraestructura & Redes',
    icon: SiLinux,
    accentColor: '#E2E8F0',
    sizeClass: 'h-14 w-14 sm:h-15 sm:w-15',
    depth: 16,
    floatDuration: 4.8,
    floatDelay: 0.25,
    floatOffset: 7,
  },
];

interface TechOrbProps {
  orb: OrbTechConfig;
  parallaxX: MotionValue<number>;
  parallaxY: MotionValue<number>;
  isHovered: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
}

function TechOrb({
  orb,
  parallaxX,
  parallaxY,
  isHovered,
  onHoverStart,
  onHoverEnd,
}: TechOrbProps) {
  const Icon = orb.icon;
  const x = useTransform(parallaxX, [-1, 1], [-orb.depth, orb.depth]);
  const y = useTransform(parallaxY, [-1, 1], [-orb.depth * 0.7, orb.depth * 0.7]);

  return (
    <motion.div
      style={{ x, y }}
      className={`relative flex items-center justify-center ${
        isHovered ? 'z-30' : 'z-10'
      }`}
    >
      <motion.button
        type="button"
        onMouseEnter={onHoverStart}
        onMouseLeave={onHoverEnd}
        onFocus={onHoverStart}
        onBlur={onHoverEnd}
        aria-label={`${orb.name} (${orb.category})`}
        animate={{
          y: [-orb.floatOffset, orb.floatOffset, -orb.floatOffset],
        }}
        transition={{
          duration: orb.floatDuration,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: orb.floatDelay,
        }}
        whileHover={{ scale: 1.16 }}
        className={`group relative flex items-center justify-center rounded-full border transition-colors duration-200 focus:outline-none ${orb.sizeClass} ${
          isHovered
            ? 'border-[#22C55E]/60 shadow-[0_0_28px_rgba(34,197,94,0.32)]'
            : 'border-white/[0.14] shadow-[0_12px_28px_rgba(0,0,0,0.65)]'
        }`}
        style={{
          background:
            'radial-gradient(circle at 30% 26%, rgba(255,255,255,0.16) 0%, rgba(24,32,28,0.92) 38%, rgba(8,10,9,0.98) 100%)',
        }}
      >
        {/* Top metallic specular crescent */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1.5 left-1/2 h-2.5 w-7 -translate-x-1/2 rounded-full bg-white/15 blur-[2px]"
        />

        {/* Subtle colored core halo */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-2 rounded-full opacity-20 blur-md transition-opacity duration-300 group-hover:opacity-50"
          style={{ backgroundColor: orb.accentColor }}
        />

        <Icon
          className="relative z-10 h-6 w-6 sm:h-7 sm:w-7 transition-transform duration-200 group-hover:scale-110"
          style={{ color: isHovered ? orb.accentColor : '#E2E8F0' }}
        />

        {/* Interactive Tooltip */}
        <AnimatePresence>
          {isHovered && (
            <motion.span
              initial={{ opacity: 0, y: 6, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4, scale: 0.94 }}
              transition={{ duration: 0.16 }}
              className="pointer-events-none absolute -top-11 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#22C55E]/40 bg-[#080A09]/95 px-3 py-1 font-mono text-[11px] font-semibold text-[#F8FAFC] shadow-[0_8px_24px_rgba(0,0,0,0.75)] backdrop-blur-md"
            >
              {orb.name}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </motion.div>
  );
}

export function TechStackSection({ stack }: TechStackSectionProps) {
  const [hoveredOrbId, setHoveredOrbId] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('todas');

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 120, damping: 18 });
  const smoothY = useSpring(rawY, { stiffness: 120, damping: 18 });

  const handleCloudMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const normY = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    rawX.set(normX);
    rawY.set(normY);
  };

  const handleCloudMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const visibleCategories =
    selectedCategory === 'todas'
      ? stack
      : stack.filter((cat) => cat.id === selectedCategory);

  return (
    <section
      id="stack"
      className="scroll-mt-24 rounded-2xl border border-white/[0.08] bg-[#111513]/85 p-6 sm:p-8 lg:p-10 backdrop-blur-xl shadow-[0_18px_50px_rgba(0,0,0,0.45)]"
    >
      {/* 2-Column Top Layout: Left Editorial + Right Floating Metallic Orbs */}
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.95fr_1.15fr]">
        {/* Left Column */}
        <div className="space-y-6">
          <div className="space-y-2.5">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-[#22C55E] shadow-[0_0_8px_#22C55E]" />
              <span className="font-mono text-xs font-medium tracking-[0.18em] text-[#22C55E] uppercase">
                STACK TECNOLÓGICO
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-[1.1] text-[#F8FAFC]">
              Tecnologías Que Dominan Mi Flujo
            </h2>
          </div>

          <p className="text-sm sm:text-base leading-relaxed text-[#94A3B8]">
            Combino un enfoque{' '}
            <span className="font-semibold text-[#F8FAFC]">
              80% Desarrollo de Software
            </span>{' '}
            en aplicaciones web modernas y bases de datos con un{' '}
            <span className="font-semibold text-[#22C55E]">
              20% Infraestructura y Redes
            </span>{' '}
            para diseñar sistemas robustos de extremo a extremo.
          </p>

          {/* 80% / 20% Balance Indicator */}
          <div className="space-y-2.5 rounded-2xl border border-white/[0.08] bg-[#080A09]/70 p-4">
            <div className="flex items-center justify-between font-mono text-[11px]">
              <span className="text-[#F8FAFC]">80% Desarrollo Full Stack</span>
              <span className="text-[#22C55E]">20% Infraestructura & Redes</span>
            </div>
            <div className="flex h-2 w-full overflow-hidden rounded-full bg-white/[0.06]">
              <div className="h-full w-[80%] bg-gradient-to-r from-[#22C55E] to-[#10B981]" />
              <div className="h-full w-[20%] bg-[#94A3B8]/40" />
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Floating Metallic/Glass Orbs */}
        <div
          onMouseMove={handleCloudMouseMove}
          onMouseLeave={handleCloudMouseLeave}
          className="relative overflow-visible rounded-3xl border border-white/[0.08] bg-[#080A09]/75 p-6 sm:p-8"
        >
          <div
            aria-hidden="true"
            className="bg-tech-grid pointer-events-none absolute inset-0 overflow-hidden rounded-3xl opacity-55"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-8 rounded-full bg-radial from-[#22C55E]/[0.14] via-transparent to-transparent blur-2xl"
          />

          <div className="relative z-10 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4 py-2 overflow-visible">
            {TECH_ORBS.map((orb) => (
              <TechOrb
                key={orb.id}
                orb={orb}
                parallaxX={smoothX}
                parallaxY={smoothY}
                isHovered={hoveredOrbId === orb.id}
                onHoverStart={() => setHoveredOrbId(orb.id)}
                onHoverEnd={() =>
                  setHoveredOrbId((prev) => (prev === orb.id ? null : prev))
                }
              />
            ))}
          </div>

          <p className="relative z-10 mt-4 text-center font-mono text-[11px] text-[#94A3B8]/80">
            Pasa el cursor sobre cada orbe para explorar el stack
          </p>
        </div>
      </div>

      {/* Discreet Recruiter Category Selector Below */}
      <div className="mt-8 border-t border-white/[0.08] pt-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-mono text-xs tracking-wider text-[#94A3B8] uppercase">
            Vista rápida por categoría
          </span>

          <div
            role="tablist"
            aria-label="Filtrar stack por categoría"
            className="flex flex-wrap items-center gap-1.5 rounded-2xl sm:rounded-full border border-white/[0.08] bg-[#080A09]/80 p-1 self-start sm:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'todas'}
              onClick={() => setSelectedCategory('todas')}
              className={`relative rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                selectedCategory === 'todas'
                  ? 'text-[#051409]'
                  : 'text-[#94A3B8] hover:text-[#F8FAFC]'
              }`}
            >
              {selectedCategory === 'todas' && (
                <motion.span
                  layoutId="stack-cat-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-[#22C55E]"
                />
              )}
              <span className="relative z-10">Todas</span>
            </button>

            {stack.map((category) => {
              const isSelected = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`relative rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                    isSelected
                      ? 'text-[#051409]'
                      : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="stack-cat-pill"
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-[#22C55E]"
                    />
                  )}
                  <span className="relative z-10 whitespace-nowrap">
                    {category.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className={`mt-5 grid grid-cols-1 gap-4 ${
            visibleCategories.length === 1
              ? 'sm:grid-cols-1'
              : 'sm:grid-cols-2 lg:grid-cols-4'
          }`}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleCategories.map((category) => (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.2 }}
                className="rounded-2xl border border-white/[0.08] bg-[#080A09]/65 p-4"
              >
                <h3 className="font-mono text-xs font-semibold tracking-wider text-[#22C55E] uppercase">
                  {category.label}
                </h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {category.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/[0.08] bg-[#111513] px-2.5 py-1 text-xs text-[#CBD5E1]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
