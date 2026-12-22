import { useState, type MouseEvent } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
} from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import type { TimelineEntryKind, TimelineItem } from '../data/portfolioData';

interface ResumeSectionProps {
  timeline: TimelineItem[];
}

type FilterOption = 'todo' | TimelineEntryKind;

const FILTER_TABS: { id: FilterOption; label: string }[] = [
  { id: 'todo', label: 'Todo' },
  { id: 'experiencia', label: 'Experiencia' },
  { id: 'educacion', label: 'Educación' },
];

interface TimelineRowProps {
  item: TimelineItem;
  isExpanded: boolean;
  onToggle: () => void;
}

function TimelineRow({ item, isExpanded, onToggle }: TimelineRowProps) {
  const mouseX = useMotionValue(-300);

  const spotlightBackground = useMotionTemplate`radial-gradient(380px circle at ${mouseX}px 50%, rgba(34, 197, 94, 0.12), transparent 72%)`;

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
  };

  const handleMouseLeave = () => {
    mouseX.set(-300);
  };

  const panelId = `timeline-panel-${item.id}`;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative pl-8 sm:pl-9"
    >
      {/* Hollow green circle indicator on vertical timeline */}
      <span
        aria-hidden="true"
        className={`absolute left-[3px] top-5 z-10 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[#22C55E] bg-[#080A09] transition-all duration-300 ${
          isExpanded
            ? 'scale-110 shadow-[0_0_12px_rgba(34,197,94,0.65)]'
            : 'group-hover:scale-110 group-hover:shadow-[0_0_10px_rgba(34,197,94,0.45)]'
        }`}
      >
        <span
          className={`h-1.5 w-1.5 rounded-full bg-[#22C55E] transition-opacity duration-200 ${
            isExpanded ? 'opacity-100' : 'opacity-0 group-hover:opacity-60'
          }`}
        />
      </span>

      {/* Interactive Spotlight Container */}
      <div
        className={`relative overflow-hidden rounded-xl border transition-colors duration-200 ${
          isExpanded
            ? 'border-[#22C55E]/35 bg-[#0B0F0D]/90'
            : 'border-white/[0.06] bg-[#080A09]/50 hover:border-white/[0.14]'
        }`}
      >
        {/* Emerald radial spotlight layer following pointer X */}
        <motion.div
          aria-hidden="true"
          style={{ background: spotlightBackground }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isExpanded}
          aria-controls={panelId}
          className="relative z-10 flex w-full flex-col gap-2 p-4 text-left sm:flex-row sm:items-center sm:justify-between sm:gap-4"
        >
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-display text-sm sm:text-base font-bold tracking-tight text-[#F8FAFC] transition-colors group-hover:text-white">
                {item.title}
              </h3>
              <span className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] tracking-wide text-[#94A3B8] uppercase">
                {item.kind === 'experiencia' ? 'EXP' : 'EDU'}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#94A3B8]">
              {item.organization}
            </p>
          </div>

          <div className="flex items-center justify-between gap-3 sm:justify-end shrink-0">
            <span className="font-mono text-xs text-[#94A3B8] sm:text-right">
              {item.period}
            </span>
            <ChevronDown
              className={`h-4 w-4 shrink-0 text-[#94A3B8] transition-transform duration-300 group-hover:text-[#22C55E] ${
                isExpanded ? 'rotate-180 text-[#22C55E]' : ''
              }`}
            />
          </div>
        </button>

        {/* Smooth Framer Motion Accordion */}
        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              id={panelId}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 overflow-hidden"
            >
              <div className="border-t border-white/[0.06] px-4 pt-3 pb-4 text-xs sm:text-sm text-[#94A3B8] space-y-2.5">
                {item.description && (
                  <p className="leading-relaxed text-[#94A3B8]">
                    {item.description}
                  </p>
                )}

                {item.highlights && item.highlights.length > 0 && (
                  <ul className="space-y-1.5 pt-0.5">
                    {item.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 leading-relaxed text-[#CBD5E1]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#22C55E]"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export function ResumeSection({ timeline }: ResumeSectionProps) {
  const [filter, setFilter] = useState<FilterOption>('todo');
  const [expandedId, setExpandedId] = useState<string | null>(
    timeline[0]?.id ?? null,
  );

  const filteredItems =
    filter === 'todo'
      ? timeline
      : timeline.filter((item) => item.kind === filter);

  const handleFilterChange = (nextFilter: FilterOption) => {
    setFilter(nextFilter);
    const nextList =
      nextFilter === 'todo'
        ? timeline
        : timeline.filter((item) => item.kind === nextFilter);
    if (nextList.length > 0 && !nextList.some((i) => i.id === expandedId)) {
      setExpandedId(nextList[0].id);
    }
  };

  return (
    <section
      id="trayectoria"
      className="scroll-mt-24 rounded-2xl border border-white/[0.08] bg-[#111513]/85 p-6 sm:p-8 backdrop-blur-xl shadow-[0_18px_50px_rgba(0,0,0,0.45)]"
    >
      {/* Header + Discreet Filter Tabs */}
      <div className="flex flex-col gap-4 border-b border-white/[0.08] pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-[#22C55E] shadow-[0_0_8px_#22C55E]" />
            <span className="font-mono text-xs font-medium tracking-[0.18em] text-[#22C55E] uppercase">
              TRAYECTORIA
            </span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F8FAFC]">
            Educación y Experiencia
          </h2>
        </div>

        {/* Filter Pills */}
        <div
          role="tablist"
          aria-label="Filtrar trayectoria"
          className="inline-flex self-start rounded-full border border-white/[0.08] bg-[#080A09]/80 p-1 sm:self-auto"
        >
          {FILTER_TABS.map((tab) => {
            const isSelected = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleFilterChange(tab.id)}
                className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  isSelected
                    ? 'text-[#051409]'
                    : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="resume-filter-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#22C55E]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Vertical Timeline List */}
      <div className="relative mt-6">
        {/* Continuous vertical timeline line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-5 bottom-5 left-[9px] w-px bg-gradient-to-b from-[#22C55E]/50 via-white/[0.1] to-transparent"
        />

        <motion.div layout className="space-y-3.5">
          <AnimatePresence mode="popLayout" initial={false}>
            {filteredItems.map((item) => (
              <TimelineRow
                key={item.id}
                item={item}
                isExpanded={expandedId === item.id}
                onToggle={() =>
                  setExpandedId((prev) => (prev === item.id ? null : item.id))
                }
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
