import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Briefcase, CheckCircle2, Sparkles } from 'lucide-react';
import type { CollaborationMode } from '../data/portfolioData';

interface CollaborationSectionProps {
  modes: CollaborationMode[];
  onStartConversation: (modeLabel: string) => void;
}

export function CollaborationSection({
  modes,
  onStartConversation,
}: CollaborationSectionProps) {
  const [activeModeId, setActiveModeId] = useState<'empresa' | 'freelance'>(
    modes[0]?.id ?? 'empresa',
  );

  const activeMode =
    modes.find((mode) => mode.id === activeModeId) ?? modes[0];

  if (!activeMode) return null;

  return (
    <section
      aria-label="Modalidades de colaboración"
      className="relative overflow-hidden rounded-3xl border border-[#22C55E]/25 bg-[#111513]/90 p-6 sm:p-8 lg:p-10 backdrop-blur-2xl shadow-[0_24px_70px_rgba(0,0,0,0.55)]"
    >
      {/* Signature Radial Emerald Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-radial from-[#22C55E]/20 via-[#10B981]/8 to-transparent blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-[#22C55E]/60 to-transparent"
      />

      {/* Top Mode Tabs */}
      <div className="relative z-10 flex flex-col gap-5 border-b border-white/[0.08] pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22C55E] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22C55E]" />
          </span>
          <span className="font-mono text-xs font-medium tracking-[0.18em] text-[#22C55E] uppercase">
            MODALIDAD DE TRABAJO
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Seleccionar modalidad de colaboración"
          className="inline-flex flex-wrap items-center gap-1 rounded-full border border-white/[0.1] bg-[#080A09]/85 p-1 self-start sm:self-auto"
        >
          {modes.map((mode) => {
            const isSelected = mode.id === activeMode.id;
            const Icon = mode.id === 'empresa' ? Briefcase : Sparkles;

            return (
              <button
                key={mode.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveModeId(mode.id)}
                className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors ${
                  isSelected
                    ? 'text-[#051409]'
                    : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="collaboration-mode-pill"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#22C55E] shadow-[0_0_20px_rgba(34,197,94,0.3)]"
                  />
                )}
                <Icon className="relative z-10 h-3.5 w-3.5 shrink-0" />
                <span className="relative z-10 whitespace-nowrap">
                  {mode.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Animated Mode Panel */}
      <div className="relative z-10 mt-7">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeMode.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6"
          >
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl space-y-2.5">
                <span className="inline-block rounded-full border border-[#22C55E]/30 bg-[#22C55E]/10 px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-[#22C55E] uppercase">
                  {activeMode.badge}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F8FAFC]">
                  {activeMode.headline}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#94A3B8]">
                  {activeMode.description}
                </p>
              </div>

              <a
                href="#contacto"
                onClick={(e) => {
                  e.preventDefault();
                  onStartConversation(activeMode.label);
                }}
                className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-full bg-[#22C55E] px-6 py-3 text-sm font-semibold text-[#051409] shadow-[0_0_28px_rgba(34,197,94,0.35)] transition-all hover:bg-[#34D369] hover:shadow-[0_0_34px_rgba(34,197,94,0.5)] lg:self-auto"
              >
                <span>{activeMode.ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
              </a>
            </div>

            <div className="grid grid-cols-1 gap-3.5 pt-2 md:grid-cols-2">
              {activeMode.highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-white/[0.08] bg-[#080A09]/70 p-4 transition-colors hover:border-[#22C55E]/30"
                >
                  <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#22C55E]" />
                  <p className="text-xs sm:text-sm leading-relaxed text-[#E2E8F0]">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
