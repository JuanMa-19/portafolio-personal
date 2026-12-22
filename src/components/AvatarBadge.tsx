import { useState } from 'react';

interface AvatarBadgeProps {
  src: string;
  alt: string;
  initials: string;
  variant?: 'nav' | 'card';
}

export function AvatarBadge({
  src,
  alt,
  initials,
  variant = 'nav',
}: AvatarBadgeProps) {
  const [imgAvailable, setImgAvailable] = useState(true);

  if (variant === 'nav') {
    return (
      <div className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#22C55E]/40 bg-[#111513] font-mono text-xs font-semibold text-[#F8FAFC] shadow-[0_0_16px_rgba(34,197,94,0.18)]">
        <span aria-hidden={imgAvailable}>{initials}</span>
        {imgAvailable && (
          <img
            src={src}
            alt={alt}
            onError={() => setImgAvailable(false)}
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}
      </div>
    );
  }

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#0B0F0D]">
      {/* Tech fallback background when avatar.webp is not present yet */}
      <div className="bg-tech-grid absolute inset-0 opacity-80" />
      <div className="absolute inset-0 bg-radial from-[#22C55E]/20 via-[#10B981]/5 to-transparent" />

      <div className="relative z-10 flex h-full w-full flex-col items-center justify-center gap-2">
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-[#22C55E]/35 bg-[#111513]/90 font-mono text-2xl font-bold tracking-wider text-[#F8FAFC] shadow-[0_0_32px_rgba(34,197,94,0.2)]">
          {initials}
        </div>
        <span className="font-mono text-[10px] tracking-[0.2em] text-[#22C55E]/80 uppercase">
          SYS_DEV // PROFILE
        </span>
      </div>

      {imgAvailable && (
        <img
          src={src}
          alt={alt}
          onError={() => setImgAvailable(false)}
          className="absolute inset-0 z-20 h-full w-full object-cover object-top"
        />
      )}

      {/* Soft bottom gradient blending seamlessly with card surface (#111513) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-24 bg-gradient-to-t from-[#111513] via-[#111513]/55 to-transparent"
      />
    </div>
  );
}
