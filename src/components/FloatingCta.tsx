import { useEffect, useRef, useState } from 'react';
import { Facebook, Instagram, MapPin, Phone, Plus } from 'lucide-react';
import { FaTiktok, FaWhatsapp } from 'react-icons/fa';
import { useApp } from '../context/AppContext';
import { CLINIC_INFO } from '../data/clinicData';

export function FloatingCta() {
  const { lang } = useApp();
  const [hasScrolledPastHero, setHasScrolledPastHero] = useState(false);
  const [userOverride, setUserOverride] = useState<boolean | null>(null);
  const prevPastHeroRef = useRef(false);

  useEffect(() => {
    let frameId = 0;

    const updateRailState = () => {
      frameId = 0;
      const rail = document.getElementById('hero-social-rail');
      const passedHero = rail
        ? rail.getBoundingClientRect().bottom < 0
        : window.scrollY > 240;

      if (passedHero !== prevPastHeroRef.current) {
        prevPastHeroRef.current = passedHero;
        setHasScrolledPastHero(passedHero);
        setUserOverride(null);
      }
    };

    const scheduleUpdate = () => {
      if (frameId) return;
      frameId = window.requestAnimationFrame(updateRailState);
    };

    updateRailState();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  const isOpen = userOverride ?? hasScrolledPastHero;

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setUserOverride(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const copy = {
    navAria: {
      ar: 'إجراءات التواصل السريع',
      en: 'Quick contact actions',
    },
    toggleAria: isOpen
      ? { ar: 'إغلاق', en: 'Close' }
      : { ar: 'تواصل', en: 'Contact' },
    whatsappLabel: {
      ar: 'واتساب',
      en: 'WhatsApp',
    },
    whatsappAria: {
      ar: 'تواصل مع عيادة دنتال تاون - د. أيمن السيد عبر واتساب',
      en: 'Message Dental Town — Dr. Ayman Elsayed on WhatsApp',
    },
    callAria: {
      ar: `اتصل بعيادة دنتال تاون - د. أيمن السيد على ${CLINIC_INFO.phones.map((p) => p.display).join(' / ')}`,
      en: `Call Dental Town — Dr. Ayman Elsayed at ${CLINIC_INFO.phones.map((p) => p.display).join(' / ')}`,
    },
  };

  const actions = [
    {
      id: 'whatsapp',
      href: CLINIC_INFO.whatsappUrl,
      external: true,
      label: copy.whatsappAria[lang],
      title: copy.whatsappLabel[lang],
      icon: FaWhatsapp,
      iconClass: 'h-5 w-5',
      hoverClass: 'hover:bg-[#25D366] hover:border-[#25D366] hover:text-white',
    },
    {
      id: 'phone',
      href: CLINIC_INFO.mobileHref,
      external: false,
      label: copy.callAria[lang],
      title: CLINIC_INFO.phones.map((p) => p.display).join(' / '),
      icon: Phone,
      iconClass: 'h-4.5 w-4.5',
      hoverClass: 'hover:bg-[#7184D6] hover:border-[#7184D6] hover:text-[#08090D]',
    },
    {
      id: 'maps',
      href: CLINIC_INFO.googleMapsUrl,
      external: true,
      label:
        lang === 'ar'
          ? 'موقع العيادة على خرائط جوجل'
          : 'Clinic location on Google Maps',
      title: lang === 'ar' ? 'خرائط جوجل' : 'Google Maps',
      icon: MapPin,
      iconClass: 'h-4.5 w-4.5',
      hoverClass: 'hover:bg-[#4285F4] hover:border-[#4285F4] hover:text-white',
    },
    {
      id: 'facebook',
      href: CLINIC_INFO.facebookUrl,
      external: true,
      label: lang === 'ar' ? 'فيسبوك العيادة' : 'Clinic Facebook',
      title: lang === 'ar' ? 'فيسبوك' : 'Facebook',
      icon: Facebook,
      iconClass: 'h-4.5 w-4.5',
      hoverClass: 'hover:bg-[#1877F2] hover:border-[#1877F2] hover:text-white',
    },
    {
      id: 'instagram',
      href: CLINIC_INFO.instagramUrl,
      external: true,
      label: lang === 'ar' ? 'إنستجرام العيادة' : 'Clinic Instagram',
      title: lang === 'ar' ? 'إنستجرام' : 'Instagram',
      icon: Instagram,
      iconClass: 'h-4.5 w-4.5',
      hoverClass: 'hover:bg-[#C13584] hover:border-[#C13584] hover:text-white',
    },
    {
      id: 'tiktok',
      href: CLINIC_INFO.tiktokUrl,
      external: true,
      label: lang === 'ar' ? 'تيك توك العيادة' : 'Clinic TikTok',
      title: lang === 'ar' ? 'تيك توك' : 'TikTok',
      icon: FaTiktok,
      iconClass: 'h-4.5 w-4.5',
      hoverClass: 'hover:bg-[#000000] hover:border-white/40 hover:text-white',
    },
  ];

  return (
    <div
      role="region"
      aria-label={copy.navAria[lang]}
      className="pointer-events-none fixed bottom-4 end-3 z-40 sm:bottom-6 sm:end-6"
    >
      <div className="relative flex flex-col items-center">
        <div
          aria-hidden={!isOpen}
          className={`absolute bottom-15 left-1/2 z-10 flex -translate-x-1/2 flex-col-reverse items-center gap-2.5 pb-1 ${
            isOpen ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
        >
          {actions.map((action, index) => {
            const Icon = action.icon;
            return (
              <a
                key={action.id}
                href={action.href}
                target={action.external ? '_blank' : undefined}
                rel={action.external ? 'noopener noreferrer' : undefined}
                aria-label={action.label}
                title={action.title}
                tabIndex={isOpen ? 0 : -1}
                style={{
                  transitionDelay: isOpen
                    ? `${index * 40}ms`
                    : `${(actions.length - 1 - index) * 25}ms`,
                }}
                className={`inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-[#141418] text-white/85 shadow-[0_10px_24px_-8px_rgba(0,0,0,0.85)] backdrop-blur-md transition-[opacity,transform,background-color,border-color,color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7184D6] ${action.hoverClass} ${
                  isOpen
                    ? 'translate-y-0 scale-100 opacity-100'
                    : 'translate-y-3 scale-90 opacity-0'
                }`}
              >
                <Icon className={action.iconClass} aria-hidden="true" />
              </a>
            );
          })}
        </div>

        <button
          type="button"
          aria-expanded={isOpen}
          aria-label={copy.toggleAria[lang]}
          onClick={() => setUserOverride(!isOpen)}
          className="pointer-events-auto inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#141418] text-white shadow-[0_12px_28px_-10px_rgba(0,0,0,0.9)] backdrop-blur-md transition-colors duration-200 hover:border-[#7184D6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7184D6]"
        >
          <Plus
            strokeWidth={1.75}
            aria-hidden="true"
            className={`h-5 w-5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isOpen ? 'rotate-[225deg]' : 'rotate-0'
            }`}
          />
        </button>
      </div>
    </div>
  );
}
