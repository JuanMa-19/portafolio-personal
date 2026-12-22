import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  Play,
  Sparkles,
  X,
} from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { ProjectPreview } from './ProjectPreview';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onOpenPreview: (project: ProjectItem) => void;
}

export function ProjectModal({
  project,
  onClose,
  onOpenPreview,
}: ProjectModalProps) {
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

  return (
    <AnimatePresence>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#040605]/80 backdrop-blur-md"
            aria-hidden="true"
          />

          {/* Glassmorphic Modal Panel */}
          <motion.div
            data-lenis-prevent
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/[0.1] bg-[#111513]/95 p-5 sm:p-7 backdrop-blur-2xl shadow-[0_24px_80px_rgba(0,0,0,0.75)]"
          >
            {/* Top header bar */}
            <div className="mb-5 flex items-start justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center rounded-full bg-[#22C55E]/15 border border-[#22C55E]/35 px-3 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[#22C55E] uppercase">
                    {project.category}
                  </span>
                  {project.featured && (
                    <span className="inline-flex items-center rounded-full border border-white/[0.1] bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-[#CBD5E1]">
                      Caso Principal
                    </span>
                  )}
                </div>
                <h3
                  id="project-modal-title"
                  className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F8FAFC]"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar caso de estudio"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/[0.1] bg-[#080A09]/80 text-[#94A3B8] transition-colors hover:border-[#22C55E]/40 hover:text-[#F8FAFC]"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            {/* Large Preview */}
            <ProjectPreview
              project={project}
              zoomOnHover={false}
              showCategoryBadge={false}
            />

            {/* Ferresys Demo Highlight */}
            {project.demoHighlight && (
              <div className="mt-5 flex items-start gap-3 rounded-2xl border border-[#22C55E]/35 bg-[#22C55E]/10 px-4 py-3 text-xs sm:text-sm text-[#ECFDF5]">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#22C55E]" />
                <p className="font-medium leading-relaxed">
                  {project.demoHighlight}
                </p>
              </div>
            )}

            {/* Case Study Content */}
            <div className="mt-6 space-y-6">
              <div className="space-y-2">
                <h4 className="font-mono text-xs font-semibold tracking-widest text-[#22C55E] uppercase">
                  Problema Resuelto
                </h4>
                <p className="text-sm leading-relaxed text-[#94A3B8]">
                  {project.problemSolved}
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="font-mono text-xs font-semibold tracking-widest text-[#22C55E] uppercase">
                  Arquitectura & Funcionalidades Clave
                </h4>
                <ul className="space-y-2.5">
                  {project.keyFeatures.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#E2E8F0]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#22C55E]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Full Stack */}
              <div className="space-y-2.5 border-t border-white/[0.08] pt-5">
                <h4 className="font-mono text-xs font-semibold tracking-widest text-[#94A3B8] uppercase">
                  Stack Tecnológico Completo
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/[0.08] bg-[#080A09]/80 px-3 py-1 font-mono text-xs text-[#CBD5E1]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer CTA */}
            <div className="mt-7 flex flex-col-reverse gap-3 border-t border-white/[0.08] pt-5 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center rounded-full border border-white/[0.1] bg-[#080A09]/70 px-5 py-2.5 text-xs sm:text-sm font-medium text-[#94A3B8] transition-colors hover:border-white/[0.2] hover:text-[#F8FAFC]"
              >
                Cerrar
              </button>

              <div className="flex flex-wrap items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenPreview(project);
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#22C55E] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#051409] shadow-[0_0_24px_rgba(34,197,94,0.3)] transition-all hover:bg-[#34D369] hover:shadow-[0_0_30px_rgba(34,197,94,0.45)]"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  <span>Probar vista previa en vivo</span>
                </button>

                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/[0.12] bg-[#080A09]/80 px-5 py-2.5 text-xs sm:text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[#22C55E]/45 hover:text-[#22C55E]"
                >
                  <span>Abrir aplicación en vivo</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
