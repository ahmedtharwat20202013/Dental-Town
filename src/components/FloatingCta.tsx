import { useEffect, useState } from 'react';
import { Facebook, Instagram, MapPin, Phone } from 'lucide-react';
import { FaTiktok, FaWhatsapp } from 'react-icons/fa';
import { useApp } from '../context/AppContext';
import { CLINIC_INFO } from '../data/clinicData';

export function FloatingCta() {
  const { lang } = useApp();
  const [isPinned, setIsPinned] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [hasScrolledPastRail, setHasScrolledPastRail] = useState(false);

  useEffect(() => {
    let frameId = 0;

    const updateRailState = () => {
      frameId = 0;
      const rail = document.getElementById('hero-social-rail');
      if (!rail) {
        setHasScrolledPastRail(window.scrollY > 0);
        setIsPinned(false);
        return;
      }

      const railRect = rail.getBoundingClientRect();
      const railIsVisible = railRect.bottom > 0 && railRect.top < window.innerHeight;
      const passedRail = railRect.bottom < 0;

      setHasScrolledPastRail(passedRail);
      if (railIsVisible) setIsPinned(false);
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

  const isOpen = isPinned || isHovered || hasScrolledPastRail;

  const copy = {
    navAria: {
      ar: 'إجراءات التواصل السريع',
      en: 'Quick contact actions',
    },
    whatsappLabel: {
      ar: 'واتساب',
      en: 'WhatsApp',
    },
    whatsappAria: {
      ar: 'تواصل مع عيادة دنتال تاون - د. أيمن السيد عبر واتساب',
      en: 'Message Dental Town — Dr. Ayman Elsayed on WhatsApp',
    },
    callAria: {
      ar: 'اتصل بعيادة دنتال تاون - د. أيمن السيد على 01101114848',
      en: 'Call Dental Town — Dr. Ayman Elsayed at 01101114848',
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
      bgClass: 'bg-emerald-600 hover:bg-emerald-500 text-white',
    },
    {
      id: 'phone',
      href: CLINIC_INFO.mobileHref,
      external: false,
      label: copy.callAria[lang],
      title: CLINIC_INFO.mobileDisplay,
      icon: Phone,
      iconClass: 'h-4.5 w-4.5',
      bgClass: 'bg-[#7184D6] hover:bg-[#AAB6E8] text-white hover:text-[#08090D]',
    },
    {
      id: 'maps',
      href: CLINIC_INFO.googleMapsUrl,
      external: true,
      label: lang === 'ar' ? 'موقع العيادة على خرائط جوجل' : 'Clinic location on Google Maps',
      title: lang === 'ar' ? 'خرائط جوجل' : 'Google Maps',
      icon: MapPin,
      iconClass: 'h-4.5 w-4.5',
      bgClass: 'bg-[#4285F4] hover:bg-[#5a95f5] text-white',
    },
    {
      id: 'facebook',
      href: CLINIC_INFO.facebookUrl,
      external: true,
      label: lang === 'ar' ? 'فيسبوك العيادة' : 'Clinic Facebook',
      title: lang === 'ar' ? 'فيسبوك' : 'Facebook',
      icon: Facebook,
      iconClass: 'h-4.5 w-4.5',
      bgClass: 'bg-[#1877F2] hover:bg-[#3288f5] text-white',
    },
    {
      id: 'instagram',
      href: CLINIC_INFO.instagramUrl,
      external: true,
      label: lang === 'ar' ? 'إنستجرام العيادة' : 'Clinic Instagram',
      title: lang === 'ar' ? 'إنستجرام' : 'Instagram',
      icon: Instagram,
      iconClass: 'h-4.5 w-4.5',
      bgClass: 'bg-[#C13584] hover:bg-[#d14796] text-white',
    },
    {
      id: 'tiktok',
      href: CLINIC_INFO.tiktokUrl,
      external: true,
      label: lang === 'ar' ? 'تيك توك العيادة' : 'Clinic TikTok',
      title: lang === 'ar' ? 'تيك توك' : 'TikTok',
      icon: FaTiktok,
      iconClass: 'h-4.5 w-4.5',
      bgClass: 'bg-[#111111] hover:bg-[#242424] text-white border border-white/20',
    },
  ];

  return (
    <div
      role="region"
      aria-label={copy.navAria[lang]}
      className="group fixed bottom-4 end-3 z-40 h-14 w-14 sm:bottom-6 sm:end-6"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsHovered(false);
      }}
    >
      <button
        type="button"
        aria-expanded={isOpen}
        aria-label={copy.navAria[lang]}
        onClick={() => setIsPinned((pinned) => !pinned)}
        className="absolute inset-0 m-auto h-10 w-10 cursor-pointer rounded-full border border-[#7184D6]/35 bg-[#000000]/92 shadow-[0_12px_28px_-10px_rgba(0,0,0,0.9)] backdrop-blur-md transition-[width,height,border-radius,background-color,transform] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:h-12 group-hover:w-12 group-hover:bg-[#101426]/95"
      >
        <span
          aria-hidden="true"
          className={`absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7184D6] transition-[transform,opacity] duration-300 ${isOpen ? 'scale-75 opacity-0' : 'scale-100 opacity-100'}`}
        />
      </button>

      <div
        className={`absolute bottom-14 left-1/2 z-10 flex -translate-x-1/2 flex-col-reverse items-center gap-2.5 pb-1 ${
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
                transitionDelay: isOpen ? `${60 + index * 45}ms` : '0ms',
              }}
              className={`inline-flex h-11 w-11 items-center justify-center rounded-full ring-1 ring-white/15 shadow-[0_10px_24px_-8px_rgba(0,0,0,0.85)] transition-[opacity,transform,background-color] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:scale-110 ${action.bgClass} ${
                isOpen
                  ? 'translate-y-0 scale-100 opacity-100'
                  : 'translate-y-3 scale-75 opacity-0'
              }`}
            >
              <Icon className={action.iconClass} aria-hidden="true" />
            </a>
          );
        })}
      </div>
    </div>
  );
}
