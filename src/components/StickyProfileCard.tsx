import { useState } from 'react';
import { Check, Copy, Download, Mail, MapPin } from 'lucide-react';
import { FaGithub, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa6';
import type { ProfileInfo } from '../data/portfolioData';
import { AvatarBadge } from './AvatarBadge';

interface StickyProfileCardProps {
  profile: ProfileInfo;
}

export function StickyProfileCard({ profile }: StickyProfileCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may fail in restricted contexts; fallback to mailto link remains available
    }
  };

  return (
    <aside className="w-full lg:sticky lg:top-24">
      <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111513]/90 p-5 sm:p-6 backdrop-blur-xl shadow-[0_18px_50px_rgba(0,0,0,0.55)]">
        {/* Subtle top emerald accent line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#22C55E]/50 to-transparent"
        />

        {/* Photo container with soft bottom blend */}
        <AvatarBadge
          src={profile.avatarPath}
          alt={profile.fullName}
          initials={profile.initials}
          variant="card"
        />

        {/* Identity */}
        <div className="relative -mt-4 z-30 space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#22C55E]/25 bg-[#080A09]/85 px-2.5 py-1 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22C55E] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22C55E]" />
            </span>
            <span className="font-mono text-[10px] font-medium tracking-wide text-[#22C55E]">
              {profile.availabilityText}
            </span>
          </div>

          <div>
            <h1 className="font-display text-2xl sm:text-[26px] font-bold tracking-tight text-[#F8FAFC]">
              {profile.displayName}
            </h1>
            <p className="mt-1 font-mono text-[11px] font-semibold tracking-[0.1em] text-[#22C55E] uppercase">
              {profile.cardRole}
            </p>
          </div>
        </div>

        {/* Contact metadata: Copyable email & Location */}
        <div className="mt-5 space-y-2.5 border-t border-white/[0.08] pt-4 text-xs sm:text-sm">
          <div className="flex items-center justify-between gap-2 rounded-xl border border-white/[0.07] bg-[#080A09]/65 px-3 py-2">
            <a
              href={`mailto:${profile.email}`}
              className="flex min-w-0 items-center gap-2.5 text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
              title="Enviar correo"
            >
              <Mail className="h-4 w-4 shrink-0 text-[#22C55E]" />
              <span className="truncate font-mono text-xs">{profile.email}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copiar correo electrónico"
              title={copied ? '¡Copiado!' : 'Copiar correo'}
              className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-white/[0.08] bg-[#111513] px-2 py-1 font-mono text-[10px] text-[#94A3B8] transition-colors hover:border-[#22C55E]/40 hover:text-[#22C55E]"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3 text-[#22C55E]" />
                  <span className="text-[#22C55E]">Copiado</span>
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" />
                  <span className="hidden sm:inline">Copiar</span>
                </>
              )}
            </button>
          </div>

          <div className="flex items-center gap-2.5 rounded-xl border border-white/[0.07] bg-[#080A09]/65 px-3 py-2 text-[#94A3B8]">
            <MapPin className="h-4 w-4 shrink-0 text-[#22C55E]" />
            <span className="truncate text-xs">{profile.location}</span>
          </div>
        </div>

        {/* Minimalist social icons + Download CV */}
        <div className="mt-5 space-y-3 border-t border-white/[0.08] pt-4">
          <div className="grid grid-cols-3 gap-2">
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className="flex h-10 items-center justify-center rounded-xl border border-white/[0.08] bg-[#080A09]/70 text-[#94A3B8] transition-all hover:border-[#22C55E]/45 hover:bg-[#22C55E]/10 hover:text-[#22C55E]"
            >
              <FaLinkedinIn className="h-4 w-4" />
            </a>

            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
              className="flex h-10 items-center justify-center rounded-xl border border-white/[0.08] bg-[#080A09]/70 text-[#94A3B8] transition-all hover:border-[#22C55E]/45 hover:bg-[#22C55E]/10 hover:text-[#22C55E]"
            >
              <FaGithub className="h-4 w-4" />
            </a>

            <a
              href={profile.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              title={`WhatsApp (${profile.phone})`}
              className="flex h-10 items-center justify-center rounded-xl border border-white/[0.08] bg-[#080A09]/70 text-[#94A3B8] transition-all hover:border-[#22C55E]/45 hover:bg-[#22C55E]/10 hover:text-[#22C55E]"
            >
              <FaWhatsapp className="h-4 w-4" />
            </a>
          </div>

          <a
            href={profile.cvPath}
            download="CV_Juan_Quispe.pdf"
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#22C55E]/40 bg-[#22C55E]/15 px-4 py-2.5 text-sm font-semibold text-[#F8FAFC] transition-all hover:border-[#22C55E] hover:bg-[#22C55E] hover:text-[#051409]"
          >
            <Download className="h-4 w-4 shrink-0" />
            <span>Descargar CV</span>
          </a>
        </div>
      </div>
    </aside>
  );
}
