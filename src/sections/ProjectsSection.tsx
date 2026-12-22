import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Eye, Play } from 'lucide-react';
import { LivePreviewModal } from '../components/LivePreviewModal';
import { ProjectModal } from '../components/ProjectModal';
import { ProjectPreview } from '../components/ProjectPreview';
import type { ProjectFilterId, ProjectItem } from '../data/portfolioData';

interface ProjectsSectionProps {
  projects: ProjectItem[];
}

const FILTER_OPTIONS: { id: ProjectFilterId; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'erp-pos', label: 'ERP & POS' },
  { id: 'web-cloud', label: 'Web & Cloud' },
  { id: 'gestion-finanzas', label: 'Gestión & Finanzas' },
];

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilterId>('todos');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );
  const [previewProject, setPreviewProject] = useState<ProjectItem | null>(
    null,
  );

  const filteredProjects =
    activeFilter === 'todos'
      ? projects
      : projects.filter((project) => project.filterGroup === activeFilter);

  return (
    <section
      id="proyectos"
      className="scroll-mt-24 rounded-2xl border border-white/[0.08] bg-[#111513]/85 p-6 sm:p-8 lg:p-10 backdrop-blur-xl shadow-[0_18px_50px_rgba(0,0,0,0.45)]"
    >
      {/* Header + Minimalist Pill Filters */}
      <div className="flex flex-col gap-5 border-b border-white/[0.08] pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-2">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-[#22C55E] shadow-[0_0_8px_#22C55E]" />
            <span className="font-mono text-xs font-medium tracking-[0.18em] text-[#22C55E] uppercase">
              PORTAFOLIO
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC]">
            Proyectos Destacados
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Filtrar proyectos por categoría"
          className="flex flex-wrap items-center gap-1.5 rounded-2xl sm:rounded-full border border-white/[0.08] bg-[#080A09]/80 p-1.5 self-start lg:self-auto"
        >
          {FILTER_OPTIONS.map((filter) => {
            const isActive = activeFilter === filter.id;

            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter.id)}
                className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  isActive
                    ? 'text-[#051409]'
                    : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="projects-filter-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#22C55E]"
                  />
                )}
                <span className="relative z-10 whitespace-nowrap">
                  {filter.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Symmetrical 2x2 Desktop Project Grid (1 col mobile) */}
      <motion.div
        layout
        className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {filteredProjects.map((project) => {
            const isSingleResult = filteredProjects.length === 1;

            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className={`group relative overflow-hidden rounded-3xl border border-white/[0.08] bg-[#111513] p-4 sm:p-5 transition-all duration-300 hover:border-[#22C55E]/40 hover:shadow-[0_18px_50px_rgba(34,197,94,0.09)] ${
                  isSingleResult
                    ? 'md:col-span-2 grid grid-cols-1 gap-5 md:grid-cols-[1.05fr_1fr] md:items-center'
                    : 'flex flex-col justify-between gap-5'
                }`}
              >
                {/* Clickable 16:9 Preview Area -> opens LivePreviewModal */}
                <button
                  type="button"
                  onClick={() => setPreviewProject(project)}
                  aria-label={`Abrir vista previa en vivo de ${project.title}`}
                  className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22C55E]/60 rounded-2xl"
                >
                  <ProjectPreview project={project} />
                </button>

                {/* Card Body */}
                <div
                  className={`flex flex-1 flex-col justify-between gap-4 px-1 ${
                    isSingleResult ? 'md:py-2' : ''
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#F8FAFC] transition-colors duration-300 group-hover:text-[#22C55E]">
                        {project.title}
                      </h3>
                      {project.featured && (
                        <span className="shrink-0 rounded-full border border-[#22C55E]/30 bg-[#22C55E]/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#22C55E]">
                          Principal
                        </span>
                      )}
                    </div>

                    <p
                      title={project.shortLine}
                      className="text-xs sm:text-sm text-[#94A3B8] line-clamp-1"
                    >
                      {project.shortLine}
                    </p>

                    {/* 3-4 Stack Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.stack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/[0.08] bg-[#080A09]/75 px-2.5 py-0.5 font-mono text-[11px] text-[#CBD5E1]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Quick Actions: Vista Previa (primary) + Detalles + Open in new tab icon */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-white/[0.06]">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setPreviewProject(project)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#22C55E] px-4 py-2 text-xs font-semibold text-[#051409] shadow-[0_0_20px_rgba(34,197,94,0.25)] transition-all hover:bg-[#34D369]"
                      >
                        <Play className="h-3 w-3 fill-current" />
                        <span>Vista Previa</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-[#080A09]/75 px-4 py-2 text-xs font-medium text-[#94A3B8] transition-colors hover:border-white/[0.22] hover:text-[#F8FAFC]"
                      >
                        <Eye className="h-3.5 w-3.5 text-[#22C55E]" />
                        <span>Detalles</span>
                      </button>
                    </div>

                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Abrir en pestaña nueva"
                      aria-label={`Abrir ${project.title} en pestaña nueva`}
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/[0.1] bg-[#080A09]/75 text-[#94A3B8] transition-colors hover:border-[#22C55E]/45 hover:text-[#22C55E]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenPreview={(project) => setPreviewProject(project)}
      />

      {/* Interactive Live Iframe Preview Modal */}
      <LivePreviewModal
        project={previewProject}
        onClose={() => setPreviewProject(null)}
      />
    </section>
  );
}
