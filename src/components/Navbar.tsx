import { useEffect, useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import {
  CalendarCheck,
  Clock,
  Globe,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CLINIC_INFO, NAV_LINKS } from '../data/clinicData';
import { CLINIC_IMAGES } from '../data/imageManifest';
import { RubberSegment } from './RubberSegment';

function ClinicEmblem({ id }: { id?: string }) {
  return (
    <span
      id={id}
      className="flex h-10 shrink-0 items-center transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.03] sm:h-12 lg:h-[60px]"
    >
      <img
        src={CLINIC_IMAGES.logoLockup}
        alt={CLINIC_INFO.clinicName.en}
        className="h-full w-auto max-w-none object-contain"
      />
    </span>
  );
}

export function Navbar() {
  const { lang, isRtl, toggleLang, page, navigateTo } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const drawerPanelRef = useRef<HTMLDivElement>(null);
  const navTargetRef = useRef<string | null>(null);
  const navTargetTimerRef = useRef<number | null>(null);

  const sectionLinks = NAV_LINKS.filter((item) => item.id !== 'booking');

  useEffect(() => {
    let frameId = 0;
    const updateScrolled = () => {
      frameId = 0;
      const next = window.scrollY > 12;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    const onScroll = () => {
      if (frameId) return;
      frameId = window.requestAnimationFrame(updateScrolled);
    };
    updateScrolled();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  useEffect(() => {
    if (page !== 'home') return;

    const sectionIds = ['hero', 'about', 'general-anesthesia', 'before-after', 'reviews', 'faq'];
    let frameId = 0;
    const updateActiveSection = () => {
      frameId = 0;
      if (navTargetRef.current) return;

      const headerOffset = 96;
      let current = 'hero';

      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (!element) continue;

        const top = element.getBoundingClientRect().top;
        if (top <= headerOffset) {
          current = id;
        }
      }

      setActiveSection((prev) => (prev === current ? prev : current));
    };
    const scheduleUpdate = () => {
      if (frameId) return;
      frameId = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, [page]);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 50);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key === 'Tab') {
        const focusable = drawerPanelRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable?.length) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const closeDrawer = () => {
    setMobileMenuOpen(false);
    menuButtonRef.current?.focus();
  };

  const handleNavClick = (
    e: MouseEvent<HTMLAnchorElement>,
    href: string,
    itemId?: string
  ) => {
    setMobileMenuOpen(false);

    if (page === 'home' && itemId) {
      navTargetRef.current = itemId;
      setActiveSection(itemId);
      if (navTargetTimerRef.current) window.clearTimeout(navTargetTimerRef.current);
      navTargetTimerRef.current = window.setTimeout(() => {
        navTargetRef.current = null;
      }, 1400);
    }

    if (itemId === 'services') {
      e.preventDefault();
      navigateTo('services');
      return;
    }

    if (itemId === 'about') {
      e.preventDefault();
      navigateTo('about');
      return;
    }

    if (itemId === 'general-anesthesia') {
      e.preventDefault();
      navigateTo('anesthesia');
      return;
    }

    if (itemId === 'before-after') {
      e.preventDefault();
      navigateTo('cases');
      return;
    }

    if (page !== 'home') {
      e.preventDefault();
      navigateTo('home', href);
    }
  };

  const currentActiveId =
    page === 'cases'
      ? 'before-after'
      : page === 'anesthesia'
        ? 'general-anesthesia'
        : page === 'services'
          ? 'services'
          : page === 'about'
            ? 'about'
            : activeSection;

  return (
    <>
      <header className="sticky top-0 z-40 h-[64px] lg:h-[88px]">
        <div
          className={`glass-header absolute inset-x-0 top-0 transition-[height,box-shadow] duration-200 ${
            scrolled ? 'h-[56px] shadow-md lg:h-[72px]' : 'h-[64px] lg:h-[88px]'
          }`}
        >
          <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          {/* Brand Lockup — single logo image (emblem | DR. AYMAN EL SAYED) */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero', 'hero')}
            dir="ltr"
            className="group flex shrink-0 items-center rounded-xl py-1 focus-visible:outline-none"
          >
            <ClinicEmblem id="navbar-brand-logo" />
          </a>

          {/* Desktop Navigation — Original RubberSegment */}
          <nav
            aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Primary navigation'}
            className="reveal-down reveal-d2 hidden items-center lg:flex"
          >
            <RubberSegment
              ariaLabel={lang === 'ar' ? 'التنقل الرئيسي' : 'Primary navigation'}
              activeId={currentActiveId}
              items={sectionLinks.map((item) => ({
                id: item.id,
                href: item.href,
                label: item.label[lang],
              }))}
              onItemClick={handleNavClick}
            />
          </nav>

          {/* Actions — Original Language Toggle + Primary CTA + Mobile Trigger */}
          <div className="reveal-down reveal-d3 flex items-center gap-2">
            {/* Language Toggle */}
            <button
              type="button"
              onClick={toggleLang}
              aria-label={
                lang === 'ar'
                  ? 'التبديل إلى اللغة الإنجليزية'
                  : 'Switch language to Arabic'
              }
              className="inline-flex h-11 min-w-11 cursor-pointer items-center justify-center gap-1.5 rounded-xl px-2.5 text-sm font-medium text-[#A1A7BB]/80 transition-colors duration-200 hover:text-[#F7F8FC]"
            >
              <Globe className="h-3.5 w-3.5 text-[#7184D6]" aria-hidden="true" />
              <span>{lang === 'ar' ? 'EN' : 'عربي'}</span>
            </button>

            {/* Desktop Primary CTA */}
            <a
              href="#booking"
              onClick={(e) => handleNavClick(e, '#booking')}
              className="hidden h-11 cursor-pointer items-center gap-2 rounded-xl bg-[#7184D6] px-5 text-sm font-semibold tracking-wide text-[#000000] transition-colors duration-200 hover:bg-[#AAB6E8] lg:inline-flex"
            >
              <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{lang === 'ar' ? 'احجز موعدك' : 'Book Visit'}</span>
            </a>

            {/* Mobile Hamburger Trigger */}
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={
                mobileMenuOpen
                  ? lang === 'ar'
                    ? 'إغلاق القائمة'
                    : 'Close navigation menu'
                  : lang === 'ar'
                    ? 'فتح القائمة'
                    : 'Open navigation menu'
              }
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-[#F7F8FC]/15 text-[#F7F8FC] transition-colors duration-200 hover:border-[#7184D6]/60 lg:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
        </div>
      </header>

      {/* Mobile Slide-Over Drawer */}
      <div
        id="mobile-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-label={lang === 'ar' ? 'قائمة التنقل' : 'Mobile navigation menu'}
        aria-hidden={!mobileMenuOpen}
        inert={!mobileMenuOpen}
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-250 ease-[cubic-bezier(0.23,1,0.32,1)] ${
          mobileMenuOpen
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0'
        }`}
      >
        {/* Backdrop */}
        <div
          onClick={closeDrawer}
          className="absolute inset-0 bg-[#000000]/75 backdrop-blur-xs"
        />

        {/* Panel */}
        <div
          ref={drawerPanelRef}
          className={`absolute inset-y-0 end-0 flex w-full max-w-[360px] flex-col border-s border-line bg-[#000000] shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
            mobileMenuOpen
              ? 'translate-x-0'
              : isRtl
                ? '-translate-x-full'
                : 'translate-x-full'
          }`}
        >
          {/* Drawer Header */}
          <div className="flex h-[64px] items-center justify-between border-b border-white/10 px-5 sm:h-[76px]">
            <div dir="ltr" className="flex min-w-0 items-center">
              <ClinicEmblem />
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeDrawer}
              aria-label={lang === 'ar' ? 'إغلاق القائمة' : 'Close menu'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#F7F8FC]/70 transition-colors hover:border-[#7184D6]/50 hover:text-[#7184D6]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Drawer Links */}
          <nav
            aria-label={lang === 'ar' ? 'روابط الأقسام' : 'Section links'}
            className="flex-1 overflow-y-auto px-5 py-4"
          >
            <ul className="divide-y divide-white/8 border-y border-white/8">
              {sectionLinks.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href, item.id)}
                    className={`relative flex min-h-12 items-center justify-between px-3 text-[15px] font-semibold transition-colors duration-150 ${
                      (page === 'cases' && item.id === 'before-after') ||
                      (page === 'anesthesia' && item.id === 'general-anesthesia') ||
                      (page === 'services' && item.id === 'services') ||
                      (page === 'about' && item.id === 'about') ||
                      (page === 'home' && activeSection === item.id)
                        ? 'bg-[#7184D6]/10 text-[#7184D6]'
                        : 'text-[#F7F8FC]/78 hover:bg-white/5 hover:text-[#F7F8FC]'
                    }`}
                  >
                    <span>{item.label[lang]}</span>
                  </a>
                </li>
              ))}
            </ul>

            {/* Quick Clinic Info */}
            <div className="mt-5 grid grid-cols-1 gap-3 border-y border-white/10 py-4 text-xs text-[#F7F8FC]/65">
              <div className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#7184D6]" aria-hidden="true" />
                <span>{CLINIC_INFO.workingHoursShort[lang]}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#7184D6]" aria-hidden="true" />
                <div className="flex flex-wrap gap-x-3 gap-y-1.5">
                  {CLINIC_INFO.phones.map((phoneItem) => (
                    <a
                      key={phoneItem.display}
                      href={phoneItem.href}
                      dir="ltr"
                      className="font-semibold tabular-nums-data text-[#F7F8FC] hover:text-[#7184D6]"
                    >
                      {phoneItem.display}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </nav>

          {/* Drawer Footer CTA */}
          <div className="border-t border-white/10 p-4">
            <a
              href="#booking"
              onClick={(e) => handleNavClick(e, '#booking')}
              className="flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#7184D6] px-4 text-sm font-bold text-[#000000] transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-[#AAB6E8]"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              <span>{lang === 'ar' ? 'احجز موعدك الآن' : 'Book Your Appointment'}</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

export default Navbar;
