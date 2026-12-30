export type ServiceId =
  | 'maxillofacial-surgery'
  | 'fixed-removable-prosthetics'
  | 'pediatric-dentistry'
  | 'dental-implants'
  | 'conservative-dentistry'
  | 'orthodontics'
  | 'teeth-cleaning'
  | 'cosmetic-dentistry'
  | 'full-jaw-implants'
  | 'kids-dental-care'
  | 'veneers'
  | 'xray-diagnostics';

export const CLINIC_IMAGES = {
  logo: '/images/LOGO Dental 1.png',
  logoLockup: '/images/logo-lockup.png',
  signature: '/images/Signature.png',
  doctorWordmark: '',
  doctorCalligraphy: '/images/name-wordmark.png',
  hero: '/images/room.jpeg',
  doctorCutout: '/images/drayman.png',
  doctorPortrait: '/images/drayman.png',
  aboutDoctor: '/images/dray.jpg',
  smileBefore: '/images/cases/1before.png',
  smileAfter: '/images/cases/1after.png',
  cases: {
    implantBefore: '/images/cases/1before.png',
    implantAfter: '/images/cases/1after.png',
    cosmeticBefore: '/images/cases/2before.jpeg',
    cosmeticAfter: '/images/cases/2after.jpeg',
    orthoBefore: '/images/cases/1before.png',
    orthoAfter: '/images/cases/1after.png',
  },
  banners: [
    '/images/room.jpeg',
    '/images/room.jpeg',
    '/images/room.jpeg',
  ],
  services: {
    maxillofacialSurgery: '/images/original/01-maxillofacial-surgery.webp',
    fixedRemovableProsthetics: '/images/original/02-fixed-removable-prosthetics.webp',
    pediatricDentistry: '/images/original/03-pediatric-dentistry.webp',
    dentalImplants: '/images/original/04-dental-implants.webp',
    conservativeDentistry: '/images/original/05-conservative-dentistry.webp',
    orthodontics: '/images/original/06-orthodontics.webp',
    teethCleaning: '/images/original/07-teeth-cleaning.webp',
    cosmeticDentistry: '/images/original/08-cosmetic-dentistry.webp',
    fullJawImplants: '/images/original/09-full-jaw-implants.webp',
    kidsDentalCare: '/images/original/10-kids-dental-care.webp',
    veneers: '/images/original/11-veneers.webp',
    xrayDiagnostics: '/images/original/12-xray-diagnostics.webp',
  },
} as const;

export const SERVICE_IMAGE_MAP: Record<ServiceId, string> = {
  'maxillofacial-surgery': CLINIC_IMAGES.services.maxillofacialSurgery,
  'fixed-removable-prosthetics': CLINIC_IMAGES.services.fixedRemovableProsthetics,
  'pediatric-dentistry': CLINIC_IMAGES.services.pediatricDentistry,
  'dental-implants': CLINIC_IMAGES.services.dentalImplants,
  'conservative-dentistry': CLINIC_IMAGES.services.conservativeDentistry,
  orthodontics: CLINIC_IMAGES.services.orthodontics,
  'teeth-cleaning': CLINIC_IMAGES.services.teethCleaning,
  'cosmetic-dentistry': CLINIC_IMAGES.services.cosmeticDentistry,
  'full-jaw-implants': CLINIC_IMAGES.services.fullJawImplants,
  'kids-dental-care': CLINIC_IMAGES.services.kidsDentalCare,
  veneers: CLINIC_IMAGES.services.veneers,
  'xray-diagnostics': CLINIC_IMAGES.services.xrayDiagnostics,
};

export function getServiceImage(serviceId: string): string {
  return SERVICE_IMAGE_MAP[serviceId as ServiceId] ?? CLINIC_IMAGES.hero;
}

export const IMAGE_MANIFEST = {
  ...CLINIC_IMAGES,
  serviceById: SERVICE_IMAGE_MAP,
} as const;
