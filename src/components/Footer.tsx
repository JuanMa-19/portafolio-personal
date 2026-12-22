import { ArrowUp } from 'lucide-react';

interface FooterProps {
  onScrollTop: () => void;
}

export function Footer({ onScrollTop }: FooterProps) {
  return (
    <footer className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-6 text-center sm:flex-row sm:text-left">
      <p className="font-mono text-xs text-[#94A3B8]">
        © 2026 Juan Manuel Quispe Carbajal. Todos los derechos reservados.
      </p>

      <button
        type="button"
        onClick={onScrollTop}
        className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-[#111513]/75 px-3.5 py-1.5 font-mono text-xs text-[#94A3B8] transition-colors hover:border-[#22C55E]/40 hover:text-[#22C55E]"
      >
        <span>Volver arriba</span>
        <ArrowUp className="h-3.5 w-3.5" />
      </button>
    </footer>
  );
}
