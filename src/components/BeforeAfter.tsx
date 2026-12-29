import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent } from 'react';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { FaTooth } from 'react-icons/fa';
import { useApp } from '../context/AppContext';

const HOMEPAGE_FEATURED_IDS = [12, 24]; // الحالتين المعروضتين في الرئيسية

type CaseFilter = 'all' | 'face' | 'smile';

interface ResolvedCase {
  id: number;
  beforeSrc: string;
  afterSrc: string;
  aspectRatio: number;
  isPortrait: boolean;
}

type MosaicGroup = {
  portrait: ResolvedCase;
  landscapes: ResolvedCase[];
};

type CaseBlock =
  | { kind: 'mosaicRow'; groups: MosaicGroup[] }
  | { kind: 'tall'; items: ResolvedCase[] }
  | { kind: 'wide'; items: ResolvedCase[] };

const EMBEDDED_CASES: ResolvedCase[] = [
  // المجموعة 1
  {
    id: 1,
    beforeSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/U03A8167-2.webp',
    afterSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/U03A0412.webp',
    aspectRatio: 1000 / 1500,
    isPortrait: true,
  },
  {
    id: 2,
    beforeSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/U03A8184.webp',
    afterSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/U03A0421.webp',
    aspectRatio: 1500 / 1000,
    isPortrait: false,
  },
  {
    id: 3,
    beforeSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/U03A8198.webp',
    afterSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/U03A0435.webp',
    aspectRatio: 1500 / 1000,
    isPortrait: false,
  },

  // المجموعة 2
  {
    id: 4,
    beforeSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/U03A7486-1.webp',
    afterSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/U03A9141.webp',
    aspectRatio: 1000 / 1500,
    isPortrait: true,
  },
  {
    id: 5,
    beforeSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/U03A7495.webp',
    afterSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/U03A9147.webp',
    aspectRatio: 1500 / 1000,
    isPortrait: false,
  },
  {
    id: 6,
    beforeSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/U03A7511.webp',
    afterSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/U03A9162.webp',
    aspectRatio: 1500 / 1000,
    isPortrait: false,
  },

  // المجموعة 3
  {
    id: 7,
    beforeSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/U03A7280-1.webp',
    afterSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/U03A8039.webp',
    aspectRatio: 1000 / 1500,
    isPortrait: true,
  },
  {
    id: 8,
    beforeSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/U03A7287.webp',
    afterSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/U03A8057.webp',
    aspectRatio: 1500 / 1000,
    isPortrait: false,
  },
  {
    id: 9,
    beforeSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/U03A7297.webp',
    afterSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/U03A8117.webp',
    aspectRatio: 1500 / 1000,
    isPortrait: false,
  },

  // المجموعة 4
  {
    id: 10,
    beforeSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/U03A8208.webp',
    afterSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/U03A8574-1.webp',
    aspectRatio: 1000 / 1500,
    isPortrait: true,
  },
  {
    id: 11,
    beforeSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/U03A8213.webp',
    afterSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/U03A8581.webp',
    aspectRatio: 1500 / 1000,
    isPortrait: false,
  },
  {
    id: 12,
    beforeSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/U03A8227.webp',
    afterSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/U03A8600.webp',
    aspectRatio: 1500 / 1000,
    isPortrait: false,
  },

  // المجموعة 5
  {
    id: 13,
    beforeSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/U03A8834-e1761400027102.webp',
    afterSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/U03A9888-1-e1761399604814.webp',
    aspectRatio: 1000 / 1490,
    isPortrait: true,
  },
  {
    id: 14,
    beforeSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/U03A8842-e1761310451513.webp',
    afterSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/U03A9893.webp',
    aspectRatio: 1500 / 1000,
    isPortrait: false,
  },
  {
    id: 15,
    beforeSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/U03A8856.webp',
    afterSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/U03A9910.webp',
    aspectRatio: 1500 / 1000,
    isPortrait: false,
  },

  // المجموعة 6
  {
    id: 16,
    beforeSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/U03A0610-1.webp',
    afterSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/U03A3002.webp',
    aspectRatio: 1000 / 1500,
    isPortrait: true,
  },
  {
    id: 17,
    beforeSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/U03A3005.webp',
    afterSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/U03A0618.webp',
    aspectRatio: 1500 / 1000,
    isPortrait: false,
  },
  {
    id: 18,
    beforeSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/U03A0623.webp',
    afterSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/U03A3045.webp',
    aspectRatio: 1500 / 1000,
    isPortrait: false,
  },

  // المجموعة 7
  {
    id: 19,
    beforeSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/U03A8971-1.webp',
    afterSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/U03A9494.webp',
    aspectRatio: 1000 / 1500,
    isPortrait: true,
  },
  {
    id: 20,
    beforeSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/U03A8972-e1761399736820.webp',
    afterSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/U03A9503.webp',
    aspectRatio: 1500 / 1000,
    isPortrait: false,
  },
  {
    id: 21,
    beforeSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/U03A8981-e1761399696842.webp',
    afterSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/U03A9519.webp',
    aspectRatio: 1500 / 1000,
    isPortrait: false,
  },

  // المجموعة 8
  {
    id: 22,
    beforeSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/U03A4590-1.webp',
    afterSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/U03A5119.webp',
    aspectRatio: 1000 / 1500,
    isPortrait: true,
  },
  {
    id: 23,
    beforeSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/U03A4591.webp',
    afterSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/U03A5133.webp',
    aspectRatio: 1500 / 1000,
    isPortrait: false,
  },
  {
    id: 24,
    beforeSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/U03A4597.webp',
    afterSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/U03A5140.webp',
    aspectRatio: 1500 / 1000,
    isPortrait: false,
  },

  // شبكة الابتسامات العريضة (9 حالات)
  {
    id: 25,
    beforeSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/5.webp',
    afterSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/6.webp',
    aspectRatio: 1600 / 750,
    isPortrait: false,
  },
  {
    id: 26,
    beforeSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/7.webp',
    afterSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/8.webp',
    aspectRatio: 1600 / 750,
    isPortrait: false,
  },
  {
    id: 27,
    beforeSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/9-e1761399541260.webp',
    afterSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/10-e1761399558994.webp',
    aspectRatio: 1600 / 740,
    isPortrait: false,
  },
  {
    id: 28,
    beforeSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/3.webp',
    afterSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/4.webp',
    aspectRatio: 1600 / 750,
    isPortrait: false,
  },
  {
    id: 29,
    beforeSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/11.webp',
    afterSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/12.webp',
    aspectRatio: 1600 / 750,
    isPortrait: false,
  },
  {
    id: 30,
    beforeSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/17.webp',
    afterSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/18.webp',
    aspectRatio: 1600 / 750,
    isPortrait: false,
  },
  {
    id: 31,
    beforeSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/15.webp',
    afterSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/16.webp',
    aspectRatio: 1600 / 750,
    isPortrait: false,
  },
  {
    id: 32,
    beforeSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/13.webp',
    afterSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/14.webp',
    aspectRatio: 1600 / 750,
    isPortrait: false,
  },
  {
    id: 33,
    beforeSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/1.webp',
    afterSrc: 'https://drmohamedemad.com/wp-content/uploads/2025/10/2.webp',
    aspectRatio: 1600 / 750,
    isPortrait: false,
  },
];

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function buildBlocks(items: ResolvedCase[]): CaseBlock[] {
  const remaining = [...items];
  const blocks: CaseBlock[] = [];
  const pendingMosaics: MosaicGroup[] = [];

  const flushMosaics = () => {
    while (pendingMosaics.length > 0) {
      blocks.push({
        kind: 'mosaicRow',
        groups: pendingMosaics.splice(0, 2),
      });
    }
  };

  const takeFirst = (predicate: (c: ResolvedCase) => boolean): ResolvedCase | null => {
    const idx = remaining.findIndex(predicate);
    if (idx === -1) return null;
    return remaining.splice(idx, 1)[0];
  };

  while (remaining.length > 0) {
    const portraitFirst = remaining[0].isPortrait;
    const portrait = takeFirst((c) => c.isPortrait);

    if (portrait && (portraitFirst || remaining.some((c) => !c.isPortrait))) {
      const landscapes: ResolvedCase[] = [];
      for (let i = 0; i < 2; i += 1) {
        const l = takeFirst((c) => !c.isPortrait);
        if (l) landscapes.push(l);
      }
      if (landscapes.length > 0) {
        pendingMosaics.push({ portrait, landscapes });
        if (pendingMosaics.length === 2) {
          flushMosaics();
        }
        continue;
      }

      flushMosaics();
      const tall: ResolvedCase[] = [portrait];
      while (remaining.length > 0 && tall.length < 4) {
        const p = takeFirst((c) => c.isPortrait);
        if (!p) break;
        tall.push(p);
      }
      blocks.push({ kind: 'tall', items: tall });
      continue;
    }

    if (portrait) remaining.unshift(portrait);
    flushMosaics();

    const wide: ResolvedCase[] = [];
    while (remaining.length > 0 && wide.length < 3) {
      const l = takeFirst((c) => !c.isPortrait);
      if (!l) break;
      wide.push(l);
    }
    if (wide.length === 0) break;
    blocks.push({ kind: 'wide', items: wide });
  }

  flushMosaics();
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
      style={{ aspectRatio: String(item.aspectRatio) }}
      className="group relative w-full cursor-ew-resize touch-none select-none overflow-hidden rounded-2xl border border-[#232C5B]/70 bg-[#000000] shadow-[0_12px_28px_-14px_rgba(0,0,0,0.85)] transition-[border-color,box-shadow] duration-200 hover:border-[#7184D6]/70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7184D6]"
    >
      {/* Base Image: After */}
      <div className="pointer-events-none absolute inset-0 bg-[#000000]">
        <img
          src={item.afterSrc}
          alt={lang === 'ar' ? `النتيجة بعد العلاج - حالة ${item.id}` : `After result — Case ${item.id}`}
          draggable={false}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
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
          className="h-full w-full object-cover"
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
        if (block.kind === 'mosaicRow') {
          const isSingle = block.groups.length === 1;
          return (
            <div
              key={`mosaic-row-${block.groups.map((g) => g.portrait.id).join('-')}`}
              className={`grid grid-cols-1 gap-4 lg:gap-4 ${
                isSingle ? 'mx-auto w-full max-w-[520px]' : 'lg:grid-cols-2'
              }`}
            >
              {block.groups.map((group) => (
                <div
                  key={`mosaic-${group.portrait.id}`}
                  className="grid grid-cols-1 items-center gap-3 sm:grid-cols-2"
                >
                  {/* Portrait (on the right in RTL, left in LTR) */}
                  <div>
                    <ComparisonTile
                      item={group.portrait}
                      phaseOffsetMs={nextPhase()}
                      lang={lang}
                    />
                  </div>

                  {/* Two stacked landscapes beside the portrait */}
                  <div className="flex flex-col justify-center gap-3">
                    {group.landscapes.map((item) => (
                      <ComparisonTile
                        key={item.id}
                        item={item}
                        phaseOffsetMs={nextPhase()}
                        lang={lang}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          );
        }

        if (block.kind === 'tall') {
          return (
            <div
              key={`tall-${block.items[0].id}`}
              className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-4"
            >
              {block.items.map((item) => (
                <ComparisonTile key={item.id} item={item} phaseOffsetMs={nextPhase()} lang={lang} />
              ))}
            </div>
          );
        }

        return (
          <div
            key={`wide-${block.items[0].id}`}
            className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4"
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
  const [filter, setFilter] = useState<CaseFilter>('all');
  const ForwardArrow = isRtl ? ArrowLeft : ArrowRight;

  const featuredCases = useMemo(
    () =>
      HOMEPAGE_FEATURED_IDS.map((id) => EMBEDDED_CASES.find((c) => c.id === id)).filter(
        (c): c is ResolvedCase => Boolean(c)
      ),
    []
  );

  const hasFaces = EMBEDDED_CASES.some((c) => c.isPortrait);
  const hasSmiles = EMBEDDED_CASES.some((c) => !c.isPortrait);
  const showFilters = standalone && hasFaces && hasSmiles;

  const visibleCases = useMemo(() => {
    if (filter === 'face') return EMBEDDED_CASES.filter((c) => c.isPortrait);
    if (filter === 'smile') return EMBEDDED_CASES.filter((c) => !c.isPortrait);
    return EMBEDDED_CASES;
  }, [filter]);

  const blocks = useMemo(() => buildBlocks(visibleCases), [visibleCases]);

  const filterOptions: { id: CaseFilter; label: string }[] = [
    { id: 'all', label: lang === 'ar' ? 'الكل' : 'All' },
    { id: 'face', label: lang === 'ar' ? 'الوجه كامل' : 'Full Face' },
    { id: 'smile', label: lang === 'ar' ? 'الابتسامة' : 'Smile' },
  ];

  /* ===== الشكل الجديد للصفحة الرئيسية فقط (عمود نص + حالتين فوق بعض) ===== */
  if (!standalone) {
    return (
      <section
        id="before-after"
        aria-labelledby="before-after-heading"
        className="border-y border-[#232C5B]/60 bg-[#000000] py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1060px] px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* عمود النص والزر (يمين في العربي / شمال في الإنجليزي) */}
            <div className="flex flex-col items-start text-start lg:col-span-6">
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

              <p className="mt-5 max-w-lg text-sm leading-[1.9] text-[#A1A7BB] sm:text-base">
                {lang === 'ar'
                  ? 'اكتشف التحولات الحقيقية التي صنعت فارقًا واضحًا في ابتسامات مرضانا. يعرض معرض «قبل وبعد» دقة وخبرة د. أيمن السيد وفريقه في كل حالة، من اللمسات التجميلية البسيطة وحتى إعادة تأهيل الابتسامة بالكامل.'
                  : "Discover the real transformations behind our patients' confidence. Our Before & After gallery showcases Dr. Ayman Elsayed's precision and artistry in every case, from subtle aesthetic refinements to full smile makeovers."}
              </p>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => navigateTo('cases')}
                  className="inline-flex cursor-pointer items-center gap-2.5 rounded-lg bg-[#7184D6] px-7 py-3 text-sm font-semibold text-[#08090D] transition-all duration-200 hover:bg-[#8A9BE2] active:scale-[0.98]"
                >
                  <span>{lang === 'ar' ? 'عرض كل الحالات' : 'View All Cases'}</span>
                  <ForwardArrow className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* عمود السلايدرز (حالتين فوق بعض) */}
            <div className="flex flex-col gap-5 lg:col-span-6">
              {featuredCases.map((item, idx) => (
                <ComparisonTile
                  key={item.id}
                  item={item}
                  phaseOffsetMs={idx * 900}
                  lang={lang}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  /* ===== صفحة الحالات الكاملة (/cases) كما هي بدون تغيير ===== */
  return (
    <section
      id="before-after"
      aria-labelledby="before-after-heading"
      className="bg-[#000000] pt-24 pb-14 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20"
    >
      <div className="mx-auto max-w-[1060px] px-4 sm:px-6">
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

          {showFilters && (
            <div
              role="group"
              aria-label={lang === 'ar' ? 'تصفية الحالات' : 'Filter cases'}
              className="mt-5 inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-[#232C5B]/80 bg-[#0B0E1A] p-1"
            >
              {filterOptions.map((option) => {
                const isActive = filter === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setFilter(option.id)}
                    className={`cursor-pointer rounded-full px-4 py-1 text-xs font-medium transition-colors duration-200 sm:text-sm ${
                      isActive
                        ? 'bg-[#7184D6] text-[#08090D]'
                        : 'text-[#C6CEE6] hover:text-white'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <CaseBlocks blocks={blocks} lang={lang} isRtl={isRtl} />
      </div>
    </section>
  );
}

export default BeforeAfter;