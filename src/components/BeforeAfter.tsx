import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent } from 'react';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { FaTooth } from 'react-icons/fa';
import { useApp } from '../context/AppContext';

const HOMEPAGE_FEATURED_IDS = [1, 2, 3, 4]; // حالات الوجه الكامل الـ 4 في الرئيسية

interface ResolvedCase {
  id: number;
  beforeSrc: string;
  afterSrc: string;
  aspectRatio: number;
  isPortrait: boolean;
  fitClass?: 'object-cover' | 'object-contain';
  fillDesktopHeight?: boolean;
}

type CaseBlock =
  | { kind: 'tall'; items: ResolvedCase[] }
  | { kind: 'wide'; items: ResolvedCase[] };

const EMBEDDED_CASES: ResolvedCase[] = [
  // حالات الوجه الكامل (1–4 فقط؛ الحالة 7 هي سن مقرب فتم نقلها للأسفل)
  {
    id: 1,
    beforeSrc: '/images/cases/1before.png',
    afterSrc: '/images/cases/1after.png',
    aspectRatio: 2 / 3,
    isPortrait: true,
  },
  {
    id: 2,
    beforeSrc: '/images/cases/2before.png',
    afterSrc: '/images/cases/2after.png',
    aspectRatio: 2 / 3,
    isPortrait: true,
  },
  {
    id: 3,
    beforeSrc: '/images/cases/3before.png',
    afterSrc: '/images/cases/3after.png',
    aspectRatio: 2 / 3,
    isPortrait: true,
  },
  {
    id: 4,
    beforeSrc: '/images/cases/4before.png',
    afterSrc: '/images/cases/4after.png',
    aspectRatio: 2 / 3,
    isPortrait: true,
  },

  // حالات الأسنان المقربة (5–9)
  {
    id: 5,
    beforeSrc: '/images/cases/5before.webp',
    afterSrc: '/images/cases/5after.webp',
    aspectRatio: 16 / 10,
    isPortrait: false,
  },
  {
    id: 6,
    beforeSrc: '/images/cases/6before.webp',
    afterSrc: '/images/cases/6after.webp',
    aspectRatio: 16 / 10,
    isPortrait: false,
  },
  {
    id: 7,
    beforeSrc: '/images/cases/7before.webp',
    afterSrc: '/images/cases/7after.webp',
    aspectRatio: 2 / 3,
    isPortrait: false,
    fillDesktopHeight: true,
  },
  {
    id: 8,
    beforeSrc: '/images/cases/8before.webp',
    afterSrc: '/images/cases/8after.webp',
    aspectRatio: 16 / 10,
    isPortrait: false,
  },
  {
    id: 9,
    beforeSrc: '/images/cases/9before.webp',
    afterSrc: '/images/cases/9after.webp',
    aspectRatio: 16 / 10,
    isPortrait: false,
  },
];

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function buildBlocks(items: ResolvedCase[]): CaseBlock[] {
  const portraits = items.filter((c) => c.isPortrait);
  const landscapes = items.filter((c) => !c.isPortrait);
  const blocks: CaseBlock[] = [];

  if (portraits.length > 0) {
    blocks.push({ kind: 'tall', items: portraits });
  }
  if (landscapes.length > 0) {
    blocks.push({ kind: 'wide', items: landscapes });
  }

  return blocks;
}

interface ComparisonTileProps {
  item: ResolvedCase;
  phaseOffsetMs: number;
  lang: 'ar' | 'en';
}

function ComparisonTile({ item, phaseOffsetMs, lang }: ComparisonTileProps) {
  const [position, setPosition] = useState<number>(50);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [hasInteracted, setHasInteracted] = useState<boolean>(false);
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const activePointerIdRef = useRef<number | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (hasInteracted || !isVisible) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let frameId = 0;
    let startTime: number | null = null;
    const periodMs = 4800;
    const amplitude = 16;

    const animate = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime + phaseOffsetMs;
      const next = 50 + Math.sin((elapsed / periodMs) * Math.PI * 2) * amplitude;
      setPosition(Math.round(next * 10) / 10);
      frameId = window.requestAnimationFrame(animate);
    };

    frameId = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(frameId);
  }, [hasInteracted, isVisible, phaseOffsetMs]);

  const stopAutoAnimation = useCallback(() => {
    setHasInteracted(true);
  }, []);

  const updatePositionFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.round(clamp(pct, 0, 100)));
  }, []);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    stopAutoAnimation();
    if (activePointerIdRef.current !== null) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    activePointerIdRef.current = e.pointerId;
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (activePointerIdRef.current !== e.pointerId) return;
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerEnd = (e: PointerEvent<HTMLDivElement>) => {
    if (activePointerIdRef.current !== e.pointerId) return;
    activePointerIdRef.current = null;
    setIsDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 5;
    switch (e.key) {
      case 'ArrowLeft':
        e.preventDefault();
        stopAutoAnimation();
        setPosition((prev) => clamp(prev - step, 0, 100));
        break;
      case 'ArrowRight':
        e.preventDefault();
        stopAutoAnimation();
        setPosition((prev) => clamp(prev + step, 0, 100));
        break;
      case 'Home':
        e.preventDefault();
        stopAutoAnimation();
        setPosition(0);
        break;
      case 'End':
        e.preventDefault();
        stopAutoAnimation();
        setPosition(100);
        break;
      default:
        break;
    }
  };

  const beforeLabel = lang === 'ar' ? 'قبل' : 'Before';
  const afterLabel = lang === 'ar' ? 'بعد' : 'After';

  return (
    <div
      ref={containerRef}
      dir="ltr"
      role="slider"
      tabIndex={0}
      aria-label={
        lang === 'ar'
          ? `حالة ${item.id} — اسحب للمقارنة قبل وبعد`
          : `Case ${item.id} — Drag to compare before and after`
      }
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(position)}
      aria-valuetext={`${Math.round(position)}% ${beforeLabel} / ${Math.round(100 - position)}% ${afterLabel}`}
      onPointerDown={handlePointerDown}
      onTouchStart={stopAutoAnimation}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      onKeyDown={handleKeyDown}
      style={item.fillDesktopHeight ? undefined : { aspectRatio: String(item.aspectRatio) }}
      className={`group relative w-full cursor-ew-resize touch-none select-none overflow-hidden rounded-2xl border border-[#232C5B]/70 bg-[#000000] shadow-[0_12px_28px_-14px_rgba(0,0,0,0.85)] transition-[border-color,box-shadow] duration-200 hover:border-[#7184D6]/70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7184D6] ${
        item.fillDesktopHeight ? 'aspect-[2/3] lg:aspect-auto lg:h-full' : ''
      }`}
    >
      {/* Base Image: After */}
      <div className="pointer-events-none absolute inset-0 bg-[#000000]">
        <img
          src={item.afterSrc}
          alt={lang === 'ar' ? `النتيجة بعد العلاج - حالة ${item.id}` : `After result — Case ${item.id}`}
          draggable={false}
          loading="lazy"
          decoding="async"
          className={`h-full w-full ${item.fitClass ?? 'object-cover'} object-center`}
        />
      </div>

      {/* Clipped Top Image: Before */}
      <div
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        className="pointer-events-none absolute inset-0 bg-[#000000]"
      >
        <img
          src={item.beforeSrc}
          alt={lang === 'ar' ? `الحالة قبل العلاج - حالة ${item.id}` : `Before treatment — Case ${item.id}`}
          draggable={false}
          loading="lazy"
          decoding="async"
          className={`h-full w-full ${item.fitClass ?? 'object-cover'} object-center`}
        />
      </div>

      {/* Corner Labels */}
      <span
        className={`pointer-events-none absolute top-2.5 left-2.5 z-10 rounded-full border border-white/15 bg-black/65 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-[#F7F8FC] backdrop-blur-xs transition-opacity duration-200 ${
          isDragging ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
        }`}
      >
        {beforeLabel}
      </span>
      <span
        className={`pointer-events-none absolute top-2.5 right-2.5 z-10 rounded-full border border-white/20 bg-[#7184D6]/85 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-[#08090D] backdrop-blur-xs transition-opacity duration-200 ${
          isDragging ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
        }`}
      >
        {afterLabel}
      </span>

      {/* Divider & Circular Handle */}
      <div
        aria-hidden="true"
        style={{ left: `${position}%` }}
        className="pointer-events-none absolute inset-y-0 z-20 flex -translate-x-1/2 items-center justify-center"
      >
        <div className="h-full w-[2px] bg-white/95 shadow-[0_0_8px_rgba(0,0,0,0.7)]" />
        <div
          className={`absolute flex h-8 w-8 items-center justify-center rounded-full border-[1.5px] border-white bg-black/35 text-white shadow-[0_2px_10px_rgba(0,0,0,0.65)] backdrop-blur-xs transition-transform duration-150 ease-out ${
            isDragging ? 'scale-110 bg-black/55' : 'group-hover:scale-105'
          }`}
        >
          <ChevronLeft className="-me-0.5 h-3 w-3" />
          <ChevronRight className="-ms-0.5 h-3 w-3" />
        </div>
      </div>
    </div>
  );
}

interface CaseBlocksProps {
  blocks: CaseBlock[];
  lang: 'ar' | 'en';
  isRtl: boolean;
}

function CaseBlocks({ blocks, lang, isRtl }: CaseBlocksProps) {
  let tileIndex = 0;
  const nextPhase = () => {
    const phase = tileIndex * 650;
    tileIndex += 1;
    return phase;
  };

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="flex flex-col gap-4 lg:gap-5">
      {blocks.map((block) => {
        if (block.kind === 'tall') {
          return (
            <div
              key={`tall-${block.items[0].id}`}
              className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5"
            >
              {block.items.map((item) => (
                <ComparisonTile key={item.id} item={item} phaseOffsetMs={nextPhase()} lang={lang} />
              ))}
            </div>
          );
        }

        const portraitCloseUp = block.items.find((item) => item.aspectRatio < 1);
        const wideCloseUps = block.items.filter((item) => item.aspectRatio >= 1);

        if (portraitCloseUp && wideCloseUps.length > 0) {
          return (
            <div
              key={`wide-${block.items[0].id}`}
              className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-12 lg:gap-5"
            >
              <div className="mx-auto w-full max-w-[230px] sm:max-w-[260px] lg:col-span-4 lg:max-w-none">
                <ComparisonTile
                  item={portraitCloseUp}
                  phaseOffsetMs={nextPhase()}
                  lang={lang}
                />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8 lg:gap-5">
                {wideCloseUps.map((item) => (
                  <ComparisonTile
                    key={item.id}
                    item={item}
                    phaseOffsetMs={nextPhase()}
                    lang={lang}
                  />
                ))}
              </div>
            </div>
          );
        }

        return (
          <div
            key={`wide-${block.items[0].id}`}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5"
          >
            {block.items.map((item) => (
              <ComparisonTile key={item.id} item={item} phaseOffsetMs={nextPhase()} lang={lang} />
            ))}
          </div>
        );
      })}
    </div>
  );
}

export function BeforeAfter({ standalone = false }: { standalone?: boolean }) {
  const { lang, isRtl, navigateTo } = useApp();
  const ForwardArrow = isRtl ? ArrowLeft : ArrowRight;

  const featuredCases = useMemo(
    () =>
      HOMEPAGE_FEATURED_IDS.map((id) => EMBEDDED_CASES.find((c) => c.id === id)).filter(
        (c): c is ResolvedCase => Boolean(c)
      ),
    []
  );

  const blocks = useMemo(() => buildBlocks(EMBEDDED_CASES), []);

  /* ===== الصفحة الرئيسية: العنوان + 4 حالات وجه كامل جنب بعض + زر جميع الحالات ===== */
  if (!standalone) {
    return (
      <section
        id="before-after"
        aria-labelledby="before-after-heading"
        className="border-y border-[#232C5B]/60 bg-[#000000] py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6">
          <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
            <span className="text-sm font-semibold tracking-wide text-[#F7F8FC] sm:text-base">
              {lang === 'ar'
                ? 'قبل وبعد – ابتسامات تتجدد للأفضل'
                : 'Before & After — Smiles Renewed'}
            </span>

            <h2
              id="before-after-heading"
              className="mt-3 text-3xl font-bold leading-[1.25] tracking-tight text-[#7184D6] sm:text-4xl lg:text-[2.6rem]"
            >
              {lang === 'ar' ? (
                <>
                  نغيّر الحياة،
                  <br />
                  ابتسامة تِلو الأخرى
                </>
              ) : (
                <>
                  Changing Lives,
                  <br />
                  One Smile at a Time
                </>
              )}
            </h2>
          </div>

          <div
            dir={isRtl ? 'rtl' : 'ltr'}
            className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5"
          >
            {featuredCases.map((item, idx) => (
              <ComparisonTile
                key={item.id}
                item={item}
                phaseOffsetMs={idx * 650}
                lang={lang}
              />
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => navigateTo('cases', '#before-after')}
              className="inline-flex cursor-pointer items-center gap-2.5 rounded-lg bg-[#7184D6] px-7 py-3 text-sm font-semibold text-[#08090D] transition-all duration-200 hover:bg-[#8A9BE2] active:scale-[0.98]"
            >
              <span>{lang === 'ar' ? 'جميع الحالات' : 'View All Cases'}</span>
              <ForwardArrow className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    );
  }

  /* ===== صفحة الحالات الكاملة (/cases) ===== */
  return (
    <section
      id="before-after"
      aria-labelledby="before-after-heading"
      className="bg-[#000000] pt-24 pb-14 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6">
        <div className="mx-auto mb-8 max-w-2xl text-center sm:mb-10">
          <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#232C5B] bg-[#0B0E1A] text-[#7184D6] shadow-[0_8px_24px_-8px_rgba(113,132,214,0.45)]">
            <FaTooth className="h-5 w-5" aria-hidden="true" />
          </div>

          <h2
            id="before-after-heading"
            className="text-2xl font-bold leading-snug tracking-tight text-[#F7F8FC] sm:text-3xl"
          >
            {lang === 'ar' ? (
              <>
                شاهد كيف تصنع <br /> الخبرة في طب الأسنان فرقاً يغيّر حياتك
              </>
            ) : (
              'See How Dental Expertise Makes a Life-Changing Difference'
            )}
          </h2>
        </div>

        <CaseBlocks blocks={blocks} lang={lang} isRtl={isRtl} />
      </div>
    </section>
  );
}

export default BeforeAfter;