import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { FaGithub, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa6';
import type { ProfileInfo } from '../data/portfolioData';
import {
  isFirebaseConfigured,
  submitContactMessage,
} from '../firebase/config';

interface ContactSectionProps {
  profile: ProfileInfo;
  selectedService: string | null;
}

const CONTACT_WORDS = [
  'Sistemas',
  'Proyectos',
  'Productos',
  'Desarrollos',
] as const;

const TOPIC_PILLS = [
  'Sistema Web / ERP',
  'Web Corporativa / Tienda',
  'Vacante Desarrollador',
  'Soporte TI / Redes',
  'Otro',
] as const;

type TopicOption = (typeof TOPIC_PILLS)[number];

function mapPreselectedTopic(input: string | null): TopicOption | null {
  if (!input) return null;
  const normalized = input.toLowerCase();
  if (normalized.includes('erp') || normalized.includes('pos') || normalized.includes('datos') || normalized.includes('freelance')) {
    return 'Sistema Web / ERP';
  }
  if (normalized.includes('cloud') || normalized.includes('web') || normalized.includes('tienda')) {
    return 'Web Corporativa / Tienda';
  }
  if (normalized.includes('empresa') || normalized.includes('contratación')) {
    return 'Vacante Desarrollador';
  }
  if (normalized.includes('soporte') || normalized.includes('redes') || normalized.includes('ciberseguridad')) {
    return 'Soporte TI / Redes';
  }
  return 'Otro';
}

function ContactTypewriterWord() {
  const [wordIndex, setWordIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const word = CONTACT_WORDS[wordIndex];
    let delay = isDeleting ? 38 : 65;

    if (!isDeleting && charCount === word.length) {
      delay = 1800;
    } else if (isDeleting && charCount === 0) {
      delay = 280;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting) {
        if (charCount < word.length) {
          setCharCount((prev) => prev + 1);
        } else {
          setIsDeleting(true);
        }
      } else if (charCount > 0) {
        setCharCount((prev) => prev - 1);
      } else {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % CONTACT_WORDS.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charCount, isDeleting, wordIndex]);

  const visibleWord = CONTACT_WORDS[wordIndex].slice(0, charCount);

  return (
    <span className="block min-h-[1.2em] text-[#22C55E]">
      {visibleWord}
      <motion.span
        aria-hidden="true"
        animate={{ opacity: [1, 0, 1] }}
        transition={{ duration: 0.85, repeat: Infinity, ease: 'linear' }}
        className="ml-0.5 inline-block h-[0.85em] w-[3px] translate-y-[0.06em] bg-[#22C55E]"
      />
    </span>
  );
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection({
  profile,
  selectedService,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [userTopicState, setUserTopicState] = useState<{
    forService: string | null;
    topic: TopicOption;
  } | null>(null);
  const topic: TopicOption =
    userTopicState && userTopicState.forService === selectedService
      ? userTopicState.topic
      : (mapPreselectedTopic(selectedService) ?? 'Sistema Web / ERP');

  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [toastCopied, setToastCopied] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<
    'idle' | 'sent-firestore' | 'sent-mailto'
  >('idle');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setToastCopied(true);
      window.setTimeout(() => setToastCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`[Portafolio] ${topic} — ${name.trim()}`);
    const body = encodeURIComponent(
      `Hola Juan Manuel,\n\nSoy ${name.trim()} (${email.trim()}).\nMotivo: ${topic}\n\n${message.trim()}`,
    );
    return `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError(null);

    // Silent anti-spam honeypot trap
    if (honeypot.trim().length > 0) {
      setSubmitState('sent-firestore');
      return;
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMessage = message.trim();

    if (cleanName.length < 2) {
      setFormError('Por favor ingresa tu nombre (mínimo 2 caracteres).');
      return;
    }

    if (!EMAIL_REGEX.test(cleanEmail)) {
      setFormError('Por favor ingresa un correo electrónico válido.');
      return;
    }

    if (cleanMessage.length < 10) {
      setFormError(
        'Cuéntame un poco más sobre tu proyecto o consulta (mínimo 10 caracteres).',
      );
      return;
    }

    setSubmitting(true);

    try {
      const result = await submitContactMessage({
        name: cleanName,
        email: cleanEmail,
        topic,
        message: cleanMessage,
      });

      if (result.status === 'firestore') {
        setSubmitState('sent-firestore');
        setName('');
        setEmail('');
        setMessage('');
      } else {
        // Safe fallback to mailto when Firebase env vars are not configured yet
        const mailtoUrl = buildMailtoHref();
        setSubmitState('sent-mailto');
        window.location.href = mailtoUrl;
      }
    } catch {
      setFormError(
        'No se pudo enviar automáticamente en este momento. Puedes enviarlo directamente por correo o WhatsApp.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contacto"
      className="scroll-mt-24 relative rounded-2xl border border-white/[0.08] bg-[#111513]/85 p-6 sm:p-8 lg:p-10 backdrop-blur-xl shadow-[0_18px_50px_rgba(0,0,0,0.45)]"
    >
      {/* Floating Copy Toast Notification */}
      <AnimatePresence>
        {toastCopied && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-full border border-[#22C55E]/45 bg-[#080A09]/95 px-4 py-2.5 text-xs font-medium text-[#F8FAFC] shadow-[0_12px_36px_rgba(0,0,0,0.65)] backdrop-blur-xl"
          >
            <Check className="h-4 w-4 text-[#22C55E]" />
            <span>Correo copiado</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12 items-start">
        {/* Left Column: Dynamic Typewriter Title & Direct Info */}
        <div className="space-y-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22C55E] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22C55E]" />
              </span>
              <span className="font-mono text-xs font-medium tracking-[0.18em] text-[#22C55E] uppercase">
                CONTACTO
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight leading-[1.12] text-[#F8FAFC]">
              <span className="block">Construyamos</span>
              <ContactTypewriterWord />
              <span className="block">Increíbles Juntos</span>
            </h2>

            <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#94A3B8]">
              Disponible para integrarme a equipos de desarrollo e ingeniería TI
              o liderar la creación de tu próximo sistema web a medida.
            </p>
          </div>

          {/* Direct Channels */}
          <div className="space-y-4 border-t border-white/[0.08] pt-6">
            <div>
              <span className="block font-mono text-[11px] tracking-wider text-[#94A3B8] uppercase">
                Correo directo (clic para copiar)
              </span>
              <div className="mt-1.5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="group inline-flex items-center gap-2 font-mono text-base sm:text-lg font-semibold text-[#F8FAFC] underline decoration-[#22C55E]/60 underline-offset-4 transition-colors hover:text-[#22C55E]"
                >
                  <Mail className="h-4 w-4 text-[#22C55E]" />
                  <span>{profile.email}</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
              <div className="flex items-center gap-2.5 rounded-xl border border-white/[0.08] bg-[#080A09]/65 px-3.5 py-2.5 text-xs sm:text-sm text-[#94A3B8]">
                <MapPin className="h-4 w-4 shrink-0 text-[#22C55E]" />
                <span>{profile.location}</span>
              </div>

              <a
                href={profile.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 rounded-xl border border-white/[0.08] bg-[#080A09]/65 px-3.5 py-2.5 text-xs sm:text-sm text-[#94A3B8] transition-colors hover:border-[#22C55E]/40 hover:text-[#F8FAFC]"
              >
                <FaWhatsapp className="h-4 w-4 shrink-0 text-[#22C55E]" />
                <span className="font-mono">{profile.phone}</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-2.5 pt-2">
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#080A09]/75 px-4 py-2 text-xs font-medium text-[#94A3B8] transition-all hover:border-[#22C55E]/45 hover:text-[#22C55E]"
              >
                <FaLinkedinIn className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
              </a>

              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#080A09]/75 px-4 py-2 text-xs font-medium text-[#94A3B8] transition-all hover:border-[#22C55E]/45 hover:text-[#22C55E]"
              >
                <FaGithub className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Glassmorphic Contact Form Card */}
        <div className="relative overflow-hidden rounded-3xl border border-white/[0.1] bg-[#0B0F0D]/90 p-6 sm:p-8 backdrop-blur-2xl shadow-[0_20px_60px_rgba(0,0,0,0.55)]">
          {/* Subtle radial emerald glow inside card */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-radial from-[#22C55E]/18 via-[#10B981]/5 to-transparent blur-3xl"
          />

          <AnimatePresence mode="wait">
            {submitState !== 'idle' ? (
              <motion.div
                key="contact-success"
                initial={{ opacity: 0, y: 12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28 }}
                className="relative z-10 flex min-h-[340px] flex-col items-center justify-center text-center space-y-4 py-6"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#22C55E]/40 bg-[#22C55E]/15 text-[#22C55E] shadow-[0_0_28px_rgba(34,197,94,0.25)]">
                  <CheckCircle2 className="h-7 w-7" />
                </div>

                <div className="space-y-2 max-w-sm">
                  <h3 className="font-display text-2xl font-bold text-[#F8FAFC]">
                    {submitState === 'sent-firestore'
                      ? '¡Mensaje Recibido!'
                      : '¡Cliente de Correo Abierto!'}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#94A3B8]">
                    {submitState === 'sent-firestore'
                      ? 'Gracias por escribirme. Tu consulta quedó registrada correctamente y te responderé a la brevedad.'
                      : 'Completamos tu borrador de correo para enviarlo directo a manuelqc1997@gmail.com.'}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  {submitState === 'sent-mailto' && (
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#22C55E] px-5 py-2 text-xs font-semibold text-[#051409]"
                    >
                      <span>Reabrir correo</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSubmitState('idle')}
                    className="inline-flex items-center rounded-full border border-white/[0.12] bg-[#111513] px-5 py-2 text-xs font-medium text-[#F8FAFC] transition-colors hover:border-[#22C55E]/45 hover:text-[#22C55E]"
                  >
                    Enviar otro mensaje
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="contact-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                noValidate
                className="relative z-10 space-y-6"
              >
                {/* Invisible anti-spam honeypot */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
                >
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                {/* Topic Pills */}
                <div className="space-y-2.5">
                  <span className="block font-mono text-[11px] font-medium tracking-wider text-[#94A3B8] uppercase">
                    ¿En qué te puedo ayudar?
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {TOPIC_PILLS.map((pill) => {
                      const isActive = topic === pill;
                      return (
                        <button
                          key={pill}
                          type="button"
                          onClick={() =>
                            setUserTopicState({
                              forService: selectedService,
                              topic: pill,
                            })
                          }
                          aria-pressed={isActive}
                          className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all ${
                            isActive
                              ? 'border-[#22C55E] bg-[#22C55E] text-[#051409] shadow-[0_0_16px_rgba(34,197,94,0.28)]'
                              : 'border-white/[0.1] bg-[#111513]/80 text-[#94A3B8] hover:border-white/[0.22] hover:text-[#F8FAFC]'
                          }`}
                        >
                          {pill}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Bottom-bordered minimalist fields */}
                <div className="space-y-5">
                  <div>
                    <label htmlFor="contact-name" className="sr-only">
                      Tu nombre
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      maxLength={120}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Tu nombre"
                      className="w-full border-b border-white/[0.14] bg-transparent py-3 text-sm text-[#F8FAFC] placeholder:text-[#94A3B8]/70 transition-colors focus:border-[#22C55E] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="sr-only">
                      Tu correo
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      maxLength={160}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Tu correo"
                      className="w-full border-b border-white/[0.14] bg-transparent py-3 text-sm text-[#F8FAFC] placeholder:text-[#94A3B8]/70 transition-colors focus:border-[#22C55E] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="sr-only">
                      Tu mensaje
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={4}
                      maxLength={3000}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tu mensaje..."
                      className="w-full resize-none border-b border-white/[0.14] bg-transparent py-3 text-sm text-[#F8FAFC] placeholder:text-[#94A3B8]/70 transition-colors focus:border-[#22C55E] focus:outline-none"
                    />
                  </div>
                </div>

                {formError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 rounded-xl border border-red-500/35 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-200"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                    <span>{formError}</span>
                  </div>
                )}

                <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#22C55E] px-6 py-3 text-sm font-semibold text-[#051409] shadow-[0_0_26px_rgba(34,197,94,0.3)] transition-all hover:bg-[#34D369] hover:shadow-[0_0_32px_rgba(34,197,94,0.45)] disabled:cursor-not-allowed disabled:opacity-65"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Enviando...</span>
                      </>
                    ) : (
                      <>
                        <span>Enviar Mensaje</span>
                        <Send className="h-3.5 w-3.5" />
                      </>
                    )}
                  </button>

                  <span className="font-mono text-[10px] text-[#94A3B8]/75">
                    {isFirebaseConfigured
                      ? 'Entrega directa en Firestore'
                      : 'Modo seguro vía cliente de correo'}
                  </span>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
