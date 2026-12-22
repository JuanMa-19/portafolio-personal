import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import type { NavItem, ProfileInfo, SectionId } from '../data/portfolioData';
import { AvatarBadge } from './AvatarBadge';

interface NavbarProps {
  profile: ProfileInfo;
  navigation: NavItem[];
  activeSection: SectionId;
  onNavigate: (id: SectionId) => void;
}

export function Navbar({
  profile,
  navigation,
  activeSection,
  onNavigate,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (id: SectionId) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  useEffect(() => {
    if (!mobileOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.08] bg-[#080A09]/75 backdrop-blur-xl">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Avatar + JuanMa + Subtitle */}
        <a
          href="#sobre-mi"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('sobre-mi');
          }}
          className="group flex items-center gap-3 min-w-0"
        >
          <AvatarBadge
            src={profile.avatarPath}
            alt={profile.fullName}
            initials={profile.initials}
            variant="nav"
          />
          <div className="min-w-0">
            <p className="font-display truncate text-base font-bold tracking-tight text-[#F8FAFC] transition-colors group-hover:text-[#22C55E]">
              {profile.brandName}
            </p>
            <p className="truncate font-mono text-[10px] font-medium tracking-[0.14em] text-[#94A3B8] uppercase">
              {profile.navSubtitle}
            </p>
          </div>
        </a>

        {/* Center (Desktop): Smooth scroll links with dynamic green active highlight */}
        <nav
          aria-label="Navegación principal"
          className="hidden lg:flex items-center gap-1 rounded-full border border-white/[0.08] bg-[#111513]/85 px-1.5 py-1 backdrop-blur-md"
        >
          {navigation.map((item) => {
            const isActive = activeSection === item.id;

            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                aria-current={isActive ? 'location' : undefined}
                className={`relative rounded-full px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? 'text-[#22C55E]'
                    : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full border border-[#22C55E]/35 bg-[#22C55E]/12 shadow-[0_0_16px_rgba(34,197,94,0.14)]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Right: Pill CTA "Contrátame" + Mobile menu toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href="#contacto"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('contacto');
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#22C55E] px-4 py-2 text-xs sm:text-sm font-semibold text-[#051409] shadow-[0_0_24px_rgba(34,197,94,0.3)] transition-all hover:bg-[#34D369] hover:shadow-[0_0_28px_rgba(34,197,94,0.45)] active:scale-[0.98]"
          >
            <span>Contrátame</span>
            <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.5]" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.08] bg-[#111513] text-[#F8FAFC] transition-colors hover:border-[#22C55E]/40 hover:text-[#22C55E] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4.5 w-4.5" />
            ) : (
              <Menu className="h-4.5 w-4.5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-white/[0.08] bg-[#080A09]/95 backdrop-blur-xl lg:hidden"
          >
            <nav
              aria-label="Navegación móvil"
              className="mx-auto grid max-w-6xl grid-cols-1 gap-1 px-4 py-4 sm:grid-cols-2 sm:px-6"
            >
              {navigation.map((item) => {
                const isActive = activeSection === item.id;

                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.id);
                    }}
                    className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'border-[#22C55E]/40 bg-[#22C55E]/10 text-[#22C55E]'
                        : 'border-white/[0.06] bg-[#111513]/70 text-[#94A3B8] hover:border-white/[0.14] hover:text-[#F8FAFC]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-[11px] opacity-75">
                      {item.code}
                    </span>
                  </a>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
