import { useState } from 'react';
import { CLINIC_IMAGES } from '../data/imageManifest';

interface DoctorWordmarkProps {
  lang: 'ar' | 'en';
  imgClassName: string;
  textClassName: string;
  fetchPriority?: 'high' | 'low' | 'auto';
  src?: string;
  fallbackName?: string;
}

export function DoctorWordmark({
  lang,
  imgClassName,
  textClassName,
  fetchPriority,
  src: srcOverride,
  fallbackName,
}: DoctorWordmarkProps) {
  const [failed, setFailed] = useState(false);
  const src = srcOverride ?? CLINIC_IMAGES.doctorWordmark;
  const fallbackText =
    fallbackName ?? (lang === 'ar' ? 'أيمن السيد' : 'Ayman Elsayed');

  if (!src || failed) {
    return <span className={textClassName}>{fallbackText}</span>;
  }

  return (
    <img
      src={src}
      alt={fallbackText}
      fetchPriority={fetchPriority}
      className={imgClassName}
      onError={() => setFailed(true)}
    />
  );
}
