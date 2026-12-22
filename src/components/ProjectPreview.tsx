import { useState } from 'react';
import { Globe, Layers } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectPreviewProps {
  project: ProjectItem;
  zoomOnHover?: boolean;
  showCategoryBadge?: boolean;
}

export function ProjectPreview({
  project,
  zoomOnHover = true,
  showCategoryBadge = true,
}: ProjectPreviewProps) {
  const [imgStatus, setImgStatus] = useState<'loading' | 'loaded' | 'error'>(
    'loading',
  );

  const cleanHost = project.url.replace(/^https?:\/\//, '');

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#080A09]">
      {/* Tech Mockup Fallback (visible until real .webp loads, or permanently if image is missing) */}
      <div
        className={`absolute inset-0 flex flex-col justify-between bg-[#090D0B] p-3.5 sm:p-4 ${
          zoomOnHover
            ? 'transition-transform duration-500 ease-out group-hover:scale-105'
            : ''
        }`}
      >
        <div className="bg-tech-grid absolute inset-0 opacity-75" />
        <div className="pointer-events-none absolute -top-12 -right-12 h-44 w-44 rounded-full bg-[#22C55E]/[0.14] blur-3xl" />
        <div className="pointer-events-none absolute -bottom-10 left-8 h-32 w-48 rounded-full bg-[#10B981]/[0.1] blur-2xl" />

        {/* Browser Mockup Top Bar */}
        <div className="relative z-10 flex items-center justify-between gap-2 rounded-xl border border-white/[0.07] bg-[#111513]/90 px-3 py-1.5 backdrop-blur-md">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-[#22C55E]/70" />
          </div>
          <div className="flex min-w-0 items-center gap-1.5 font-mono text-[10px] text-[#94A3B8]">
            <Globe className="h-3 w-3 shrink-0 text-[#22C55E]" />
            <span className="truncate">{cleanHost}</span>
          </div>
          <span className="hidden sm:inline-flex items-center gap-1 font-mono text-[9px] text-[#22C55E]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#22C55E]" />
            ONLINE
          </span>
        </div>

        {/* Center Mockup Content */}
        <div className="relative z-10 my-auto flex flex-col items-center justify-center px-2 text-center">
          <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl border border-[#22C55E]/30 bg-[#22C55E]/10 text-[#22C55E] shadow-[0_0_24px_rgba(34,197,94,0.18)]">
            <Layers className="h-5 w-5" />
          </div>
          <p className="font-display max-w-[90%] truncate text-base sm:text-lg font-bold tracking-tight text-[#F8FAFC]">
            {project.title}
          </p>
          <p className="mt-1 font-mono text-[10px] tracking-wider text-[#94A3B8]">
            {project.stack.slice(0, 3).join(' · ')}
          </p>
        </div>

        {/* Bottom subtle spacing for floating category capsule */}
        <div className="h-5" />
      </div>

      {/* Real Screenshot when available */}
      {imgStatus !== 'error' && (
        <img
          src={project.image}
          alt={`Vista previa de ${project.title}`}
          loading="lazy"
          onLoad={() => setImgStatus('loaded')}
          onError={() => setImgStatus('error')}
          className={`relative z-10 h-full w-full object-cover transition-all duration-500 ease-out ${
            imgStatus === 'loaded' ? 'opacity-100' : 'opacity-0'
          } ${zoomOnHover ? 'group-hover:scale-105' : ''}`}
        />
      )}

      {/* Subtle bottom vignette so floating pill reads cleanly over light screenshots */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-20 bg-gradient-to-t from-[#080A09]/85 via-[#080A09]/30 to-transparent"
      />

      {/* Floating Emerald Category Pill (bottom-left) */}
      {showCategoryBadge && (
        <span className="absolute bottom-3 left-3 z-20 inline-flex items-center gap-1.5 rounded-full bg-[#22C55E] px-3 py-1 font-mono text-[10px] font-bold tracking-wider text-[#051409] uppercase shadow-[0_4px_16px_rgba(34,197,94,0.35)]">
          {project.category}
        </span>
      )}
    </div>
  );
}
