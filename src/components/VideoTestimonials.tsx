import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

const REEL_URLS = [
  'https://www.facebook.com/reel/1752941492350130',
  'https://www.facebook.com/reel/1105875282386016',
  'https://www.facebook.com/reel/1091409837039985',
  'https://www.facebook.com/reel/961028256333444',
  'https://www.facebook.com/reel/1821231385543413',
  'https://www.facebook.com/reel/1122851713407730',
  'https://www.facebook.com/reel/1036527715738718',
] as const;

function buildEmbedUrl(reelUrl: string, autoplay = false) {
  return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(
    reelUrl
  )}&show_text=false&width=360&t=0${autoplay ? '&autoplay=true' : ''}`;
}

export function VideoTestimonials() {
  const { lang, isRtl } = useApp();
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  const scrollTrack = useCallback(
    (direction: 'prev' | 'next') => {
      const el = trackRef.current;
      if (!el) return;

      const firstCard = el.querySelector<HTMLElement>('[data-reel-card]');
      const cardStep = firstCard ? firstCard.offsetWidth + 20 : 280;
      const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
      const currentAbs = Math.abs(el.scrollLeft);

      if (direction === 'next' && currentAbs >= maxScroll - 16) {
        el.scrollTo({ left: 0, behavior: 'smooth' });
      } else if (direction === 'prev' && currentAbs <= 16) {
        el.scrollTo({
          left: isRtl ? -maxScroll : maxScroll,
          behavior: 'smooth',
        });
      } else {
        const sign = direction === 'next' ? 1 : -1;
        el.scrollBy({
          left: (isRtl ? -1 : 1) * sign * cardStep,
          behavior: 'smooth',
        });
      }
    },
    [isRtl]
  );

  // Auto-advance one step at a time, pausing on hover/focus/modal/reduced-motion
  useEffect(() => {
    if (isPaused || activeIndex !== null) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      scrollTrack('next');
    }, 3800);

    return () => window.clearInterval(timer);
  }, [isPaused, activeIndex, scrollTrack]);

  const moveModal = (delta: number) => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + delta + REEL_URLS.length) % REEL_URLS.length
    );
  };

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveIndex(null);
      if (event.key === 'ArrowRight') moveModal(1);
      if (event.key === 'ArrowLeft') moveModal(-1);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex]);

  return (
    <div
      className="mt-12 sm:mt-14 lg:mt-16"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      <div className="mb-6 flex flex-col items-start gap-1.5 text-start sm:mb-7">
        <h3 className="text-xl font-bold leading-tight text-[#F7F8FC] sm:text-2xl">
          {lang === 'ar' ? 'اسمعها منهم' : 'Hear It From Them'}
        </h3>
        <p className="text-xs font-medium text-[#A1A7BB] sm:text-sm">
          {lang === 'ar'
            ? 'تجارب حقيقية لمرضانا بالفيديو من داخل العيادة'
            : 'Real video stories shared by our patients'}
        </p>
      </div>

      {/* Aligned Square Card Strip with Subtle Side Fade */}
      <div className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-20 hidden w-12 bg-gradient-to-r from-[#000000]/80 to-transparent sm:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-20 hidden w-12 bg-gradient-to-l from-[#000000]/80 to-transparent sm:block"
        />

        <div
          ref={trackRef}
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {REEL_URLS.map((reelUrl, index) => (
            <div
              key={reelUrl}
              data-reel-card
              className="group relative aspect-[9/16] w-[225px] shrink-0 snap-start overflow-hidden rounded-[18px] border border-white/15 bg-[#0B1020] shadow-[0_18px_38px_-16px_rgba(0,0,0,0.85)] transition-[border-color,transform] duration-300 hover:border-[#7184D6]/70 sm:w-[250px] lg:w-[calc(25%-15px)]"
            >
              {/* Full uncropped vertical Reel preview (non-interactive until clicked) */}
              <iframe
                src={buildEmbedUrl(reelUrl, false)}
                title={
                  lang === 'ar'
                    ? `فيديو تقييم مريض ${index + 1}`
                    : `Patient video testimonial ${index + 1}`
                }
                loading="lazy"
                scrolling="no"
                allow="encrypted-media; picture-in-picture"
                className="pointer-events-none h-full w-full border-0 bg-[#0B1020]"
              />

              {/* Click overlay to open full video inside the site modal (uses Facebook's own single play button) */}
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={
                  lang === 'ar'
                    ? `تشغيل فيديو تقييم ${index + 1} داخل الموقع`
                    : `Play testimonial video ${index + 1}`
                }
                className="absolute inset-0 z-10 cursor-pointer bg-transparent transition-colors duration-200 hover:bg-white/[0.04] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7184D6]"
              />
            </div>
          ))}
        </div>
      </div>

      {/* In-Site Video Player Modal */}
      {activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={
            lang === 'ar'
              ? `فيديو تقييم مريض ${activeIndex + 1}`
              : `Patient video testimonial ${activeIndex + 1}`
          }
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md sm:p-6"
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label={lang === 'ar' ? 'إغلاق' : 'Close'}
            className="absolute top-4 end-4 z-20 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#101426]/90 text-[#F7F8FC] transition-colors hover:border-[#7184D6] hover:text-[#7184D6]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              moveModal(-1);
            }}
            aria-label={lang === 'ar' ? 'الفيديو السابق' : 'Previous video'}
            className="absolute start-3 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#101426]/90 text-[#F7F8FC] transition-colors hover:border-[#7184D6] hover:text-[#7184D6] sm:start-6"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative aspect-[9/16] h-[min(84vh,680px)] w-auto max-w-[92vw] overflow-hidden rounded-[22px] border border-white/15 bg-[#08090D] shadow-2xl"
          >
            <iframe
              key={REEL_URLS[activeIndex]}
              src={buildEmbedUrl(REEL_URLS[activeIndex], true)}
              title={
                lang === 'ar'
                  ? `فيديو تقييم مريض ${activeIndex + 1}`
                  : `Patient video testimonial ${activeIndex + 1}`
              }
              scrolling="no"
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              allowFullScreen
              className="h-full w-full border-0 bg-[#08090D]"
            />
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              moveModal(1);
            }}
            aria-label={lang === 'ar' ? 'الفيديو التالي' : 'Next video'}
            className="absolute end-3 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#101426]/90 text-[#F7F8FC] transition-colors hover:border-[#7184D6] hover:text-[#7184D6] sm:end-6"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
