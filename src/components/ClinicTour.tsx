import { useCallback, useEffect, useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

const CLINIC_TOUR_PHOTOS = [
  {
    id: 'tour-05',
    src: '/images/clinic-tour/05_reception_wide_view.webp',
    caption: { ar: 'صالة الاستقبال الرئيسية', en: 'Main Reception Lounge' },
  },
  {
    id: 'tour-03',
    src: '/images/clinic-tour/03_reception_marble_desk.webp',
    caption: { ar: 'مكتب الاستقبال', en: 'Reception Desk' },
  },
  {
    id: 'tour-06',
    src: '/images/clinic-tour/06_kids_clinic_chair_1.webp',
    caption: { ar: 'عيادة أسنان الأطفال', en: 'Kids Dental Suite' },
  },
  {
    id: 'tour-02',
    src: '/images/clinic-tour/02_reception_lounge_mirror.webp',
    caption: { ar: 'منطقة الانتظار', en: 'Waiting Area' },
  },
  {
    id: 'tour-10',
    src: '/images/clinic-tour/10_clinic_corridor_2.webp',
    caption: { ar: 'ممرات العيادة المجهزة', en: 'Clinic Suites Corridor' },
  },
  {
    id: 'tour-11',
    src: '/images/clinic-tour/11_kids_play_area_1.webp',
    caption: { ar: 'منطقة ألعاب الأطفال', en: 'Kids Play Area' },
  },
  {
    id: 'tour-01',
    src: '/images/clinic-tour/01_reception_kids_corner.webp',
    caption: { ar: 'ركن الأطفال في الاستقبال', en: 'Reception Kids Corner' },
  },
  {
    id: 'tour-04',
    src: '/images/clinic-tour/04_reception_waiting_bench.webp',
    caption: { ar: 'جلسة انتظار مريحة', en: 'Comfortable Seating' },
  },
  {
    id: 'tour-07',
    src: '/images/clinic-tour/07_kids_clinic_chair_2.webp',
    caption: { ar: 'وحدة علاج الأطفال', en: 'Pediatric Dental Unit' },
  },
  {
    id: 'tour-08',
    src: '/images/clinic-tour/08_kids_clinic_chair_3.webp',
    caption: { ar: 'تجهيزات Dental Town Kids', en: 'Dental Town Kids Suite' },
  },
  {
    id: 'tour-09',
    src: '/images/clinic-tour/09_clinic_corridor_1.webp',
    caption: { ar: 'غرف العيادات', en: 'Treatment Suites' },
  },
  {
    id: 'tour-12',
    src: '/images/clinic-tour/12_kids_play_area_2.webp',
    caption: { ar: 'مساحة ترفيه للأطفال', en: 'Children Recreation Zone' },
  },
  {
    id: 'tour-13',
    src: '/images/clinic-tour/13_kids_play_area_3.webp',
    caption: { ar: 'بيئة مريحة للطفل', en: 'Child-Friendly Space' },
  },
] as const;

export function ClinicTour() {
  const { lang, isRtl } = useApp();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const dragStateRef = useRef({
    active: false,
    startX: 0,
    startScrollLeft: 0,
    moved: false,
  });

  const activePhoto =
    activeIndex !== null ? CLINIC_TOUR_PHOTOS[activeIndex] : null;

  const scrollByOneCard = useCallback(
    (direction: 'prev' | 'next') => {
      const el = trackRef.current;
      if (!el) return;

      const firstCard = el.querySelector<HTMLElement>('[data-tour-card]');
      const cardWidth = firstCard ? firstCard.offsetWidth + 24 : 320;

      const logicalSign = direction === 'next' ? 1 : -1;
      const delta = (isRtl ? -1 : 1) * logicalSign * cardWidth;

      const maxScroll = el.scrollWidth - el.clientWidth;
      const currentAbs = Math.abs(el.scrollLeft);

      if (direction === 'next' && currentAbs >= maxScroll - 16) {
        el.scrollTo({ left: 0, behavior: 'smooth' });
      } else if (direction === 'prev' && currentAbs <= 16) {
        el.scrollTo({
          left: isRtl ? -maxScroll : maxScroll,
          behavior: 'smooth',
        });
      } else {
        el.scrollBy({ left: delta, behavior: 'smooth' });
      }
    },
    [isRtl]
  );

  useEffect(() => {
    if (isPaused || isDragging || activeIndex !== null) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      scrollByOneCard('next');
    }, 4500);

    return () => window.clearInterval(timer);
  }, [isPaused, isDragging, activeIndex, scrollByOneCard]);

  const handleMouseDown = (e: MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const el = trackRef.current;
    if (!el) return;

    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: el.scrollLeft,
      moved: false,
    };
    setIsDragging(true);
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active) return;
    const el = trackRef.current;
    if (!el) return;

    const dx = e.clientX - dragStateRef.current.startX;
    if (Math.abs(dx) > 6) {
      dragStateRef.current.moved = true;
    }
    el.scrollLeft = dragStateRef.current.startScrollLeft - dx * 1.15;
  };

  const endDrag = () => {
    if (!dragStateRef.current.active) return;
    dragStateRef.current.active = false;
    setIsDragging(false);

    window.setTimeout(() => {
      dragStateRef.current.moved = false;
    }, 0);
  };

  const handleCardClick = (index: number) => {
    if (dragStateRef.current.moved) return;
    setActiveIndex(index);
  };

  const moveLightbox = (delta: number) => {
    setActiveIndex((prev) =>
      prev === null
        ? null
        : (prev + delta + CLINIC_TOUR_PHOTOS.length) % CLINIC_TOUR_PHOTOS.length
    );
  };

  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveIndex(null);
      if (event.key === 'ArrowRight') moveLightbox(1);
      if (event.key === 'ArrowLeft') moveLightbox(-1);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex]);

  return (
    <section
      id="clinic-tour"
      aria-labelledby="clinic-tour-heading"
      className="border-t border-white/[0.06] bg-[#000000] py-16 sm:py-20"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => {
        setIsPaused(false);
        endDrag();
      }}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-start">
          <p className="text-sm font-medium text-[#A1A7BB] sm:text-base">
            {lang === 'ar'
              ? 'جولة مصوّرة داخل تجهيزات العيادة وركن الأطفال'
              : 'A glimpse inside our modern suites and kids spaces'}
          </p>
          <h2
            id="clinic-tour-heading"
            className="mt-2 text-4xl font-extrabold tracking-tight text-[#7184D6] sm:text-5xl"
          >
            {lang === 'ar' ? 'داخل دينتال تاون' : 'Inside Dental Town'}
          </h2>
        </div>

        {/* Horizontal 3-Column Carousel Track (Auto-advance + Mouse Drag + Touch Swipe) */}
        <div
          ref={trackRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={endDrag}
          onMouseLeave={endDrag}
          className={`mt-10 flex gap-6 overflow-x-auto pb-4 select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
            isDragging
              ? 'cursor-grabbing snap-none'
              : 'cursor-grab snap-x snap-mandatory'
          }`}
        >
          {CLINIC_TOUR_PHOTOS.map((photo, index) => (
            <article
              key={photo.id}
              data-tour-card
              role="button"
              tabIndex={0}
              onClick={() => handleCardClick(index)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveIndex(index);
                }
              }}
              aria-label={
                lang === 'ar'
                  ? `${photo.caption.ar} — اضغط للعرض بالحجم الكامل`
                  : `${photo.caption.en} — Click to view full size`
              }
              className="group relative aspect-square w-[82%] shrink-0 snap-start overflow-hidden rounded-3xl border border-[#232C5B] bg-[#101426] transition-[border-color,box-shadow] duration-300 hover:border-[#7184D6]/70 hover:shadow-[0_22px_44px_-16px_rgba(0,0,0,0.65)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7184D6] sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
            >
              <img
                src={photo.src}
                alt={photo.caption[lang]}
                draggable={false}
                loading="lazy"
                decoding="async"
                className="pointer-events-none h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.05]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent px-5 pt-14 pb-4"
              >
                <span className="block text-base font-bold text-[#F7F8FC] sm:text-lg">
                  {photo.caption[lang]}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Full-size Lightbox */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption[lang]}
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4 backdrop-blur-sm sm:p-8"
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label={lang === 'ar' ? 'إغلاق' : 'Close'}
            className="absolute top-4 end-4 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#101426]/90 text-[#F7F8FC] transition-colors hover:border-[#7184D6] hover:text-[#7184D6]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              moveLightbox(-1);
            }}
            aria-label={lang === 'ar' ? 'الصورة السابقة' : 'Previous photo'}
            className="absolute start-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#101426]/90 text-[#F7F8FC] transition-colors hover:border-[#7184D6] hover:text-[#7184D6] sm:start-6"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <figure
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[88vh] max-w-[90vw] flex-col items-center gap-3"
          >
            <img
              src={activePhoto.src}
              alt={activePhoto.caption[lang]}
              className="max-h-[80vh] max-w-[90vw] rounded-2xl border border-white/15 object-contain shadow-2xl"
            />
            <figcaption className="text-sm font-semibold text-[#DCE2FA]">
              {activePhoto.caption[lang]} • {(activeIndex ?? 0) + 1} /{' '}
              {CLINIC_TOUR_PHOTOS.length}
            </figcaption>
          </figure>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              moveLightbox(1);
            }}
            aria-label={lang === 'ar' ? 'الصورة التالية' : 'Next photo'}
            className="absolute end-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#101426]/90 text-[#F7F8FC] transition-colors hover:border-[#7184D6] hover:text-[#7184D6] sm:end-6"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
}

export default ClinicTour;
