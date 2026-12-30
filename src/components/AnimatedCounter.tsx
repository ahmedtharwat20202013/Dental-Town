import { useEffect, useRef, useState } from 'react';

interface AnimatedCounterProps {
  value: string;
  duration?: number;
  className?: string;
}

export function AnimatedCounter({
  value,
  duration = 1600,
  className = '',
}: AnimatedCounterProps) {
  const match = value.match(/([\+\%]*)([\d\.\,]+)([\+\%]*)/);
  const prefix = match?.[1] || '';
  const numericPart = match?.[2] || '0';
  const suffix = match?.[3] || '';

  const isFloat = numericPart.includes('.');
  const targetNumber = parseFloat(numericPart.replace(/,/g, ''));

  const [displayValue, setDisplayValue] = useState(0);
  const elementRef = useRef<HTMLSpanElement>(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setDisplayValue(targetNumber);
      return;
    }

    hasAnimatedRef.current = false;
    setDisplayValue(0);

    let startTimestamp: number | null = null;
    let animationFrame = 0;
    let safetyTimer = 0;

    const finish = () => {
      if (animationFrame) cancelAnimationFrame(animationFrame);
      if (safetyTimer) window.clearTimeout(safetyTimer);
      setDisplayValue(targetNumber);
    };

    const step = (timestamp: number) => {
      if (startTimestamp === null) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const current =
        progress >= 1 ? targetNumber : easeProgress * targetNumber;

      setDisplayValue(current);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(step);
      } else {
        finish();
      }
    };

    const startAnimation = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;
      setDisplayValue(0);
      animationFrame = requestAnimationFrame(step);
      // Guarantee completion even if rAF is throttled during fast scrolling
      safetyTimer = window.setTimeout(finish, duration + 150);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          startAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.05 }
    );

    if (elementRef.current) observer.observe(elementRef.current);

    return () => {
      if (animationFrame) cancelAnimationFrame(animationFrame);
      if (safetyTimer) window.clearTimeout(safetyTimer);
      observer.disconnect();
    };
  }, [targetNumber, duration]);

  const formatNumber = (num: number) => {
    if (isFloat) return num.toFixed(1);
    return Math.round(num).toLocaleString();
  };

  return (
    <span ref={elementRef} className={`tabular-nums ${className}`}>
      {prefix}
      {formatNumber(displayValue)}
      {suffix}
    </span>
  );
}
