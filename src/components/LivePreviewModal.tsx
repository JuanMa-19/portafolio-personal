import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ExternalLink,
  Loader2,
  Monitor,
  RotateCw,
  Smartphone,
  Sparkles,
  Tablet,
  X,
} from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface LivePreviewModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

type ViewportPreset = 'desktop' | 'tablet' | 'mobile';

const VIEWPORT_OPTIONS: {
  id: ViewportPreset;
  label: string;
  widthLabel: string;
  maxWidth: string;
  icon: typeof Monitor;
}[] = [
  {
    id: 'desktop',
    label: 'Escritorio',
    widthLabel: '100%',
    maxWidth: '100%',
    icon: Monitor,
  },
  {
    id: 'tablet',
    label: 'Tablet',
    widthLabel: '768px',
    maxWidth: '768px',
    icon: Tablet,
  },
  {
    id: 'mobile',
    label: 'Móvil',
    widthLabel: '390px',
    maxWidth: '390px',
    icon: Smartphone,
  },
];

function IframeStage({ project }: { project: ProjectItem }) {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="relative h-full w-full bg-[#080A09]">
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 bg-[#080A09]/95 px-4 text-center"
          >
            <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-[#22C55E]/35 bg-[#22C55E]/10 shadow-[0_0_28px_rgba(34,197,94,0.2)]">
              <Loader2 className="h-6 w-6 animate-spin text-[#22C55E]" />
            </div>
            <div className="space-y-1">
              <p className="font-mono text-xs font-semibold tracking-wider text-[#F8FAFC] uppercase">
                Conectando con {project.title}
              </p>
              <p className="font-mono text-[11px] text-[#94A3B8]">
                {project.url}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <iframe
        src={project.url}
        title={`Vista previa en vivo de ${project.title}`}
        onLoad={() => setIsLoading(false)}
        className="h-full w-full border-0 bg-white"
        allow="camera; microphone; clipboard-write; fullscreen"
      />
    </div>
  );
}

export function LivePreviewModal({ project, onClose }: LivePreviewModalProps) {
  const [viewport, setViewport] = useState<ViewportPreset>('desktop');
  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  const activePreset =
    VIEWPORT_OPTIONS.find((opt) => opt.id === viewport) ?? VIEWPORT_OPTIONS[0];

  return (
    <AnimatePresence>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="live-preview-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#040605]/85 backdrop-blur-md"
            aria-hidden="true"
          />

          {/* Wide Preview Shell */}
          <motion.div
            data-lenis-prevent
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-[88vh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl border border-white/[0.12] bg-[#111513]/95 shadow-[0_24px_90px_rgba(0,0,0,0.85)] backdrop-blur-2xl"
          >
            {/* Top Browser-Style Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#0B0F0D]/95 px-4 py-3 sm:px-5">
              {/* Left: Window Dots + [EN VIVO] + Real URL */}
              <div className="flex min-w-0 flex-1 items-center gap-3">
                <div className="hidden items-center gap-1.5 sm:flex">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#22C55E]" />
                </div>

                <span
                  id="live-preview-title"
                  className="sr-only"
                >
                  Vista previa en vivo de {project.title}
                </span>

                <div className="flex min-w-0 flex-1 items-center gap-2 rounded-full border border-white/[0.08] bg-[#080A09] px-3 py-1.5">
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#22C55E]/15 px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider text-[#22C55E]">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#22C55E]" />
                    [EN VIVO]
                  </span>
                  <span className="truncate font-mono text-xs text-[#CBD5E1]">
                    {project.url}
                  </span>
                </div>
              </div>

              {/* Center: Resolution Switcher */}
              <div
                role="group"
                aria-label="Selector de resolución"
                className="hidden items-center gap-1 rounded-full border border-white/[0.08] bg-[#080A09] p-1 md:flex"
              >
                {VIEWPORT_OPTIONS.map((option) => {
                  const Icon = option.icon;
                  const isActive = viewport === option.id;

                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setViewport(option.id)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-medium transition-all ${
                        isActive
                          ? 'bg-[#22C55E] text-[#051409]'
                          : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span>
                        {option.label} {option.widthLabel}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Right: Reload, Open in New Tab, Close */}
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setReloadCount((prev) => prev + 1)}
                  title="Recargar vista previa"
                  aria-label="Recargar"
                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/[0.1] bg-[#080A09] px-3 text-xs font-medium text-[#CBD5E1] transition-colors hover:border-[#22C55E]/40 hover:text-[#22C55E]"
                >
                  <RotateCw className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Recargar</span>
                </button>

                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Abrir en nueva pestaña"
                  className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#22C55E] px-3.5 text-xs font-semibold text-[#051409] transition-colors hover:bg-[#34D369]"
                >
                  <span className="hidden sm:inline">Abrir en nueva pestaña</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Cerrar vista previa"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.1] bg-[#080A09] text-[#94A3B8] transition-colors hover:border-[#22C55E]/40 hover:text-[#F8FAFC]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Ferresys Quick Role Login Tip Banner */}
            {project.id === 'ferresys-erp-pos' && (
              <div className="flex items-center justify-center gap-2 border-b border-[#22C55E]/25 bg-[#22C55E]/10 px-4 py-2 text-center text-xs font-medium text-[#ECFDF5]">
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#22C55E]" />
                <span>
                  Tip: usa los botones de Acceso Rápido por Roles en el login para
                  probar el sistema en 1 clic
                </span>
              </div>
            )}

            {/* Responsive Iframe Viewport Stage */}
            <div className="flex-1 overflow-auto bg-[#060807] p-2 sm:p-4">
              <div
                style={{ maxWidth: activePreset.maxWidth }}
                className={`mx-auto h-full w-full overflow-hidden transition-[max-width] duration-300 ease-out ${
                  viewport !== 'desktop'
                    ? 'rounded-2xl border border-white/[0.14] shadow-[0_0_50px_rgba(0,0,0,0.7)]'
                    : 'rounded-xl border border-white/[0.08]'
                }`}
              >
                <IframeStage
                  key={`${project.id}-${reloadCount}`}
                  project={project}
                />
              </div>
            </div>

            {/* Subtle Fullscreen Backup Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] bg-[#0B0F0D]/95 px-4 py-2 text-[11px] text-[#94A3B8] sm:px-5">
              <span>
                Vista interactiva de <strong className="text-[#F8FAFC]">{project.title}</strong>
              </span>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[#22C55E] hover:underline"
              >
                <span>¿Prefieres pantalla completa? Ábrelo en nueva pestaña</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
