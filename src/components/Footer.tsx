import { ArrowUp, Clock, Mail, MapPin, Phone } from 'lucide-react';
import type { MouseEvent } from 'react';
import { useApp } from '../context/AppContext';
import { CLINIC_INFO, NAV_LINKS } from '../data/clinicData';
import { CLINIC_IMAGES } from '../data/imageManifest';

export function Footer() {
  const { lang, page, navigateTo } = useApp();
  const year = new Date().getFullYear();

  const handleFooterLink = (
    e: MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (page !== 'home') {
      e.preventDefault();
      navigateTo('home', href);
    }
  };

  const copy = {
    summary: {
      ar: 'رعاية متكاملة في زراعة وتجميل وجراحة الفم والأسنان وفق أحدث معايير التعقيم والجودة الطبية في العاشر من رمضان – الأردنية – سما مول.',
      en: 'Comprehensive dental implantology, cosmetic dentistry, and oral surgery delivered under hospital-grade sterilization in 10th of Ramadan — Sama Mall.',
    },
    quickLinks: {
      ar: 'روابط سريعة',
      en: 'Quick Links',
    },
    contactHours: {
      ar: 'التواصل ومواعيد العمل',
      en: 'Contact & Hours',
    },
    rights: {
      ar: 'جميع الحقوق محفوظة.',
      en: 'All rights reserved.',
    },
    backToTop: {
      ar: 'العودة للأعلى',
      en: 'Back to top',
    },
    footerNavAria: {
      ar: 'روابط التنقل السريع في التذييل',
      en: 'Footer quick navigation',
    },
  };

  return (
   <footer className="bg-[var(--footer-bg)] border-t border-line pt-14 pb-24 sm:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-line">
          {/* Clinic Summary */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center">
              <img
                src={CLINIC_IMAGES.logoLockup}
                alt={CLINIC_INFO.clinicName[lang]}
                className="h-20 w-auto max-w-full object-contain md:h-24"
                loading="lazy"
              />
            </div>
            <p className="text-sm font-medium text-brand">
              {CLINIC_INFO.specialty[lang]}
            </p>
            <p className="text-sm text-ink-secondary leading-relaxed max-w-md">
              {copy.summary[lang]}
            </p>
            <div className="flex items-start gap-2 text-sm text-ink-muted">
              <MapPin
                className="w-4 h-4 text-brand shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{CLINIC_INFO.address[lang]}</span>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-3">
            <h2 className="text-sm font-bold text-ink uppercase tracking-wide mb-4">
              {copy.quickLinks[lang]}
            </h2>
            <nav aria-label={copy.footerNavAria[lang]}>
              <ul className="space-y-2.5 list-none p-0 m-0">
                {NAV_LINKS.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      onClick={(e) => handleFooterLink(e, link.href)}
                      className="text-sm text-ink-secondary hover:text-brand transition-colors duration-150 ease-out"
                    >
                      {link.label[lang]}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Working Hours & Contact Numbers */}
          <div className="md:col-span-4 space-y-4">
            <h2 className="text-sm font-bold text-ink uppercase tracking-wide mb-4">
              {copy.contactHours[lang]}
            </h2>

            <div className="flex items-start gap-2.5 text-sm text-ink-secondary">
              <Clock
                className="w-4 h-4 text-brand shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <p className="font-medium text-ink">
                  {CLINIC_INFO.workingHoursShort[lang]}
                </p>
                <p className="text-xs text-ink-muted mt-0.5">
                  {CLINIC_INFO.closedDayLabel[lang]}
                </p>
              </div>
            </div>

            <div className="space-y-2 pt-1">
              {CLINIC_INFO.phones.map((phoneItem) => (
                <a
                  key={phoneItem.display}
                  href={phoneItem.href}
                  className="flex items-center gap-2.5 text-sm text-ink-secondary hover:text-brand transition-colors duration-150 ease-out"
                >
                  <Phone className="w-4 h-4 text-brand shrink-0" aria-hidden="true" />
                  <span dir="ltr" className="font-semibold tabular-nums-data">
                    {phoneItem.display}
                  </span>
                </a>
              ))}
              <a
                href={CLINIC_INFO.emailHref}
                className="flex items-center gap-2.5 text-sm text-ink-secondary hover:text-brand transition-colors duration-150 ease-out"
              >
                <Mail className="w-4 h-4 text-brand shrink-0" aria-hidden="true" />
                <span dir="ltr" className="font-medium">
                  {CLINIC_INFO.email}
                </span>
              </a>
            </div>

            <img
              src={CLINIC_IMAGES.signature}
              alt={lang === 'ar' ? 'توقيع الدكتور' : 'Doctor signature'}
              className="mt-4 h-20 w-auto max-w-[260px] object-contain object-start opacity-90 md:h-24"
              loading="lazy"
            />
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-muted">
          <p>
            © <span className="tabular-nums-data">{year}</span>{' '}
            {CLINIC_INFO.clinicName[lang]}. {copy.rights[lang]}
          </p>

          <a
            href="#hero"
            onClick={(e) => {
              if (page !== 'home') {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className="inline-flex items-center gap-1.5 font-semibold text-ink-secondary hover:text-brand transition-colors duration-150 ease-out"
          >
            <span>{copy.backToTop[lang]}</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}