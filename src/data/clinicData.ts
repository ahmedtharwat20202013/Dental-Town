import type { ServiceId } from './imageManifest';
export type { ServiceId };

export interface LocalizedText {
  ar: string;
  en: string;
}

export type ServiceCategoryId =
  | 'all'
  | 'cosmetic-implants'
  | 'treatment-surgery'
  | 'pediatric-ortho';

export type ServiceIconName =
  | 'ScanSearch'
  | 'Sparkles'
  | 'Baby'
  | 'Bone'
  | 'Sun'
  | 'Smile'
  | 'ShieldCheck'
  | 'Crown'
  | 'Stethoscope'
  | 'HeartHandshake';

export interface ServiceItem {
  id: ServiceId;
  category: Exclude<ServiceCategoryId, 'all'>;
  title: LocalizedText;
  shortDesc: LocalizedText;
  duration: LocalizedText;
  highlight: LocalizedText;
  iconName: ServiceIconName;
  imageKey: ServiceId;
}

export interface ServiceCategory {
  id: ServiceCategoryId;
  label: LocalizedText;
}

export interface BookingSlot {
  value: string;
  label: LocalizedText;
}

export interface DoctorCredential {
  id: string;
  title: LocalizedText;
  detail: LocalizedText;
}

export interface ClinicStat {
  id: string;
  value: LocalizedText;
  label: LocalizedText;
}

export interface PatientReview {
  id: string;
  author: LocalizedText;
  rating: number;
  date: LocalizedText;
  treatment: LocalizedText;
  text: LocalizedText;
  verified: boolean;
}

export interface FaqItem {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}

export interface NavLinkItem {
  id: string;
  href: string;
  label: LocalizedText;
}

export const CLINIC_INFO = {
  clinicName: {
    ar: 'عيادة دنتال تاون - د. أيمن السيد',
    en: 'Dental Town — Dr. Ayman Elsayed',
  },
  shortName: {
    ar: 'د. أيمن السيد',
    en: 'Dr. Ayman Elsayed',
  },
  doctorTitle: {
    ar: 'د. أيمن السيد',
    en: 'Dr. Ayman Elsayed',
  },
  specialty: {
    ar: 'زراعة وتجميل وجراحة الفم والأسنان',
    en: 'Dental Implantology, Cosmetic & Oral Surgery',
  },
  heroBadge: {
    ar: 'رعاية طبية رقمية متكاملة للأسنان',
    en: 'Advanced Digital & Cosmetic Dental Care',
  },
  heroHeadline: {
    ar: 'ابتسامة صحية واثقة بأحدث تقنيات طب الأسنان',
    en: 'Precision Dental Care Crafted for a Confident, Natural Smile',
  },
  heroSubheadline: {
    ar: 'نجمع بين الخبرة الإكلينيكية الدقيقة وأحدث أجهزة التشخيص وزراعة وتجميل الأسنان في بيئة طبية هادئة ومعقمة بالكامل في العاشر من رمضان – سما مول.',
    en: 'Combining clinical precision, digital implantology, and gentle cosmetic dentistry inside a calm, hospital-grade sterilized clinic in 10th of Ramadan — Sama Mall.',
  },
  doctorBio: {
    ar: 'د. أيمن السيد طبيب وجراح فم وأسنان متخصص في زراعة الأسنان الفورية، وتجميل الابتسامة الرقمي، وجراحات الفم الدقيقة. يعتمد في علاجه على التشخيص الشامل وخطط العلاج المخصصة لكل مريض لضمان نتائج طبيعية تدوم طويلًا بأقل قدر من الألم.',
    en: 'Dr. Ayman Elsayed specializes in digital dental implantology, aesthetic smile design, and minimally invasive oral surgery. His practice centers on thorough diagnostics and tailored treatment plans that deliver natural, long-lasting results with maximum patient comfort.',
  },
  clinicPhilosophy: {
    ar: 'نؤمن بأن زيارة طبيب الأسنان يجب أن تكون تجربة مطمئنة وشفافة؛ نبدأ بالاستماع الجيد وشرح خطة العلاج بوضوح، ونطبق بروتوكولات تعقيم صارمة في كل خطوة.',
    en: 'We believe every dental visit should feel calm and transparent—starting with attentive listening, clear treatment explanations, and strict autoclave sterilization at every step.',
  },
  address: {
    ar: 'العاشر من رمضان – الأردنية – سما مول، أمام البنك العربي الأفريقي',
    en: '10th of Ramadan — El-Ordonia — Sama Mall, in front of Arab African International Bank',
  },
  shortLocation: {
    ar: 'العاشر من رمضان – سما مول',
    en: '10th of Ramadan — Sama Mall',
  },
  mobileDisplay: '01101114848',
  mobileHref: 'tel:+201101114848',
  landlineDisplay: '01551099285',
  landlineHref: 'tel:+201551099285',
  thirdPhoneDisplay: '01064360364',
  thirdPhoneHref: 'tel:+201064360364',
  phones: [
    { display: '01101114848', href: 'tel:+201101114848' },
    { display: '01551099285', href: 'tel:+201551099285' },
    { display: '01064360364', href: 'tel:+201064360364' },
  ],
  whatsappNumber: '201551099285',
  whatsappUrl: 'https://api.whatsapp.com/send?phone=201551099285',
  bookingSystemUrl: 'https://my.drcreative.net/embed/book/DTOWN01',
  bookingEmbedUrl: 'https://my.drcreative.net/embed/book/DTOWN01',
  facebookUrl: 'https://www.facebook.com/dentaltown10th',
  facebookKidsUrl: 'https://www.facebook.com/profile.php?id=61564783023755',
  instagramUrl: 'https://www.instagram.com/dentaltowncenter10th?fqnt=dTZnaHAzMmY3Mmli',
  tiktokUrl: 'https://www.tiktok.com/@dentaltowncenter',
  googleMapsUrl: 'https://maps.app.goo.gl/CM3u1zfYUTxnodcM8',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=%D9%85%D8%B1%D9%83%D8%B2+%D8%AF%D9%8A%D9%86%D8%AA%D8%A7%D9%84+%D8%AA%D8%A7%D9%88%D9%86+%D9%84%D9%84%D8%A7%D8%B3%D9%86%D8%A7%D9%86+-+%D8%A7%D9%84%D8%B9%D8%A7%D8%B4%D8%B1+%D9%85%D9%86+%D8%B1%D9%85%D8%B6%D8%A7%D9%86+%D8%B3%D9%85%D8%A7+%D9%85%D9%88%D9%84&hl=ar&z=16&output=embed',
  googleReviewsUrl: 'https://maps.app.goo.gl/CM3u1zfYUTxnodcM8',
  workingHours: {
    ar: 'السبت إلى الخميس: من 3:00 عصرًا حتى 10:00 مساءً، والجمعة لاستقبال حالات الطوارئ فقط',
    en: 'Sat – Thu: 3:00 PM – 10:00 PM · Friday: Emergencies Only',
  },
  workingHoursShort: {
    ar: 'السبت – الخميس | 3:00 م – 10:00 م',
    en: 'Sat – Thu | 3:00 PM – 10:00 PM',
  },
  closedDayLabel: {
    ar: 'الجمعة: لاستقبال حالات الطوارئ فقط',
    en: 'Friday: Emergencies Only',
  },
  /** JS Date.getDay() index for Friday */
  closedDayIndex: 5,
  rating: '5.0',
  reviewCount: {
    ar: 'تقييم المرضى على جوجل',
    en: 'Verified Google Reviews',
  },
} as const;

export const NAV_LINKS: readonly NavLinkItem[] = [
  { id: 'hero', href: '#hero', label: { ar: 'الرئيسية', en: 'Home' } },
  { id: 'about', href: '/about', label: { ar: 'من نحن', en: 'About Us' } },
  { id: 'services', href: '/services', label: { ar: 'الخدمات', en: 'Services' } },
  { id: 'general-anesthesia', href: '/anesthesia', label: { ar: 'التخدير الكلي', en: 'Anesthesia' } },
  { id: 'before-after', href: '#before-after', label: { ar: 'حالات', en: 'Cases' } },
  { id: 'reviews', href: '#reviews', label: { ar: 'التقييمات', en: 'Reviews' } },
  { id: 'faq', href: '#faq', label: { ar: 'الأسئلة الشائعة', en: 'FAQ' } },
  { id: 'booking', href: '#booking', label: { ar: 'احجز الآن', en: 'Book Now' } },
];

export const SERVICE_CATEGORIES: readonly ServiceCategory[] = [
  { id: 'all', label: { ar: 'الكل', en: 'All Services' } },
  { id: 'cosmetic-implants', label: { ar: 'تجميل وزراعة', en: 'Cosmetic & Implants' } },
  { id: 'treatment-surgery', label: { ar: 'علاج وجراحة', en: 'Restorative & Surgery' } },
  { id: 'pediatric-ortho', label: { ar: 'أطفال وتقويم', en: 'Kids & Ortho' } },
];

export const SERVICES: readonly ServiceItem[] = [
  {
    id: 'maxillofacial-surgery',
    category: 'treatment-surgery',
    title: {
      ar: 'جراحة الوجه والفكين',
      en: 'Maxillofacial Surgery',
    },
    shortDesc: {
      ar: 'تشخيص دقيق وتدخل جراحي آمن لعلاج مشاكل الفكين والأسنان بأحدث التقنيات الطبية.',
      en: 'Accurate diagnosis and safe surgical intervention to treat jaw and dental conditions using the latest medical techniques.',
    },
    duration: { ar: '45 – 60 دقيقة', en: '45–60 min' },
    highlight: { ar: 'تدخل جراحي دقيق وآمن', en: 'Safe, precise surgical care' },
    iconName: 'Stethoscope',
    imageKey: 'maxillofacial-surgery',
  },
  {
    id: 'fixed-removable-prosthetics',
    category: 'cosmetic-implants',
    title: {
      ar: 'التركيبات الثابتة والمتحركة',
      en: 'Fixed & Removable Prosthetics',
    },
    shortDesc: {
      ar: 'استعادة وظيفة وشكل الأسنان بمواد عالية الجودة وتصميم دقيق يناسبك.',
      en: 'Restoring tooth function and aesthetics with high-quality materials and a tailored, precise fit.',
    },
    duration: { ar: '45 دقيقة', en: '45 min' },
    highlight: { ar: 'مواد عالية الجودة وتصميم دقيق', en: 'High-quality custom prosthetics' },
    iconName: 'Crown',
    imageKey: 'fixed-removable-prosthetics',
  },
  {
    id: 'pediatric-dentistry',
    category: 'pediatric-ortho',
    title: {
      ar: 'طب أسنان الأطفال',
      en: 'Pediatric Dentistry',
    },
    shortDesc: {
      ar: 'عناية خاصة بابتسامة طفلك في بيئة آمنة ومريحة تهتم بالصحة النفسية قبل العلاج.',
      en: 'Specialized care for your child’s smile in a safe, comforting environment that prioritizes emotional comfort before treatment.',
    },
    duration: { ar: '30 دقيقة', en: '30 min' },
    highlight: { ar: 'بيئة آمنة ومريحة للطفل', en: 'Calm, child-friendly environment' },
    iconName: 'Baby',
    imageKey: 'pediatric-dentistry',
  },
  {
    id: 'dental-implants',
    category: 'cosmetic-implants',
    title: {
      ar: 'زراعة الأسنان',
      en: 'Dental Implants',
    },
    shortDesc: {
      ar: 'حل دائم لتعويض الأسنان المفقودة بأعلى نسب نجاح وشكل طبيعي يدوم.',
      en: 'A permanent solution for missing teeth with top success rates and a natural look that lasts.',
    },
    duration: { ar: '60 دقيقة', en: '60 min' },
    highlight: { ar: 'أعلى نسب نجاح وشكل طبيعي', en: 'High success rate & natural look' },
    iconName: 'ShieldCheck',
    imageKey: 'dental-implants',
  },
  {
    id: 'conservative-dentistry',
    category: 'treatment-surgery',
    title: {
      ar: 'العلاج التحفظي',
      en: 'Conservative Dentistry',
    },
    shortDesc: {
      ar: 'علاج التسوس بأقل تدخل ممكن مع الحفاظ على نسيج السن وفق أعلى معايير الدقة.',
      en: 'Treating decay with minimal intervention while preserving natural tooth structure to the highest standards of precision.',
    },
    duration: { ar: '45 دقيقة', en: '45 min' },
    highlight: { ar: 'الحفاظ على نسيج السن الطبيعي', en: 'Minimally invasive tooth preservation' },
    iconName: 'HeartHandshake',
    imageKey: 'conservative-dentistry',
  },
  {
    id: 'orthodontics',
    category: 'pediatric-ortho',
    title: {
      ar: 'تقويم الأسنان',
      en: 'Orthodontics',
    },
    shortDesc: {
      ar: 'تصحيح انتظام الأسنان والفكين لابتسامة صحية ومتناسقة بأحدث أنواع التقويم.',
      en: 'Aligning teeth and jaws for a healthy, balanced smile using the latest orthodontic systems.',
    },
    duration: { ar: '45 دقيقة', en: '45 min' },
    highlight: { ar: 'أحدث أنواع التقويم', en: 'Modern orthodontic systems' },
    iconName: 'Smile',
    imageKey: 'orthodontics',
  },
  {
    id: 'teeth-cleaning',
    category: 'treatment-surgery',
    title: {
      ar: 'تنظيف الأسنان',
      en: 'Teeth Cleaning',
    },
    shortDesc: {
      ar: 'علاج احترافي بدون ألم للحفاظ على الأسنان الطبيعية ومنحها عمرًا أطول.',
      en: 'Professional, painless cleaning to protect natural teeth and extend their lifelong health.',
    },
    duration: { ar: '30 دقيقة', en: '30 min' },
    highlight: { ar: 'علاج احترافي بدون ألم', en: 'Gentle, painless prophylaxis' },
    iconName: 'Sparkles',
    imageKey: 'teeth-cleaning',
  },
  {
    id: 'cosmetic-dentistry',
    category: 'cosmetic-implants',
    title: {
      ar: 'تجميل الأسنان',
      en: 'Cosmetic Dentistry',
    },
    shortDesc: {
      ar: 'ابتسامة أجمل بثقة أكبر باستخدام تقنيات التجميل الحديثة وخطط علاج مخصصة.',
      en: 'A more confident, radiant smile crafted with modern aesthetic techniques and personalized treatment plans.',
    },
    duration: { ar: '45 – 60 دقيقة', en: '45–60 min' },
    highlight: { ar: 'خطط تجميل مخصصة', en: 'Tailored aesthetic smile plans' },
    iconName: 'Sparkles',
    imageKey: 'cosmetic-dentistry',
  },
  {
    id: 'full-jaw-implants',
    category: 'cosmetic-implants',
    title: {
      ar: 'زراعة الفك',
      en: 'Full Jaw Implants',
    },
    shortDesc: {
      ar: '4 زرعات فقط تغنيك عن 8 أو 10 زرعات تقليدية، بتقنية ألمانية (زرعات «ميدنتكا» الحاصلة على أفضل تصميم عالمي) وثبات مضاعف بتقنية الزرع المائل (45 درجة) لاستغلال مساحة العظم القصوى.',
      en: 'Just 4 implants instead of 8–10 traditional implants, powered by German Medentika implants and tilted 45° placement for maximum bone support and stability.',
    },
    duration: { ar: '60 – 90 دقيقة', en: '60–90 min' },
    highlight: { ar: 'زرعات ميدنتكا الألمانية المائلة 45°', en: 'German Medentika 45° All-on-4' },
    iconName: 'Bone',
    imageKey: 'full-jaw-implants',
  },
  {
    id: 'kids-dental-care',
    category: 'pediatric-ortho',
    title: {
      ar: 'أسنان الأطفال',
      en: 'Kids Dental Care',
    },
    shortDesc: {
      ar: 'ضمان ظهور الأسنان الدائمة بانتظام، المساعدة على الكلام والنطق السليم، وتسهيل مضغ الطعام والهضم.',
      en: 'Guiding proper permanent tooth eruption, supporting clear speech development, and ensuring healthy chewing and digestion.',
    },
    duration: { ar: '30 دقيقة', en: '30 min' },
    highlight: { ar: 'نمو سليم ونطق ومضغ صحي', en: 'Healthy eruption, speech & chewing' },
    iconName: 'Baby',
    imageKey: 'kids-dental-care',
  },
  {
    id: 'veneers',
    category: 'cosmetic-implants',
    title: {
      ar: 'فينير',
      en: 'Veneers',
    },
    shortDesc: {
      ar: 'ابتسامة أجمل وأكثر تناسقًا (يخفي التصبغات والتشققات)، تصحيح العيوب البسيطة (الفراغات والاعوجاج الخفيف)، وثقة أكبر بالنفس أثناء التحدث والضحك.',
      en: 'A brighter, harmonious smile that conceals stains and chips, corrects minor gaps and misalignment, and boosts everyday confidence.',
    },
    duration: { ar: '60 دقيقة', en: '60 min' },
    highlight: { ar: 'إخفاء التصبغات والفراغات', en: 'Natural shade & seamless symmetry' },
    iconName: 'Sun',
    imageKey: 'veneers',
  },
  {
    id: 'xray-diagnostics',
    category: 'treatment-surgery',
    title: {
      ar: 'الأشعة والتشخيص',
      en: 'X-Ray & Diagnostics',
    },
    shortDesc: {
      ar: 'كشف مبكر للمشكلات (توضيح التسوس والالتهابات الخفية)، تشخيص دقيق لحالة الأسنان والعظام، ومتابعة فعالة لتطور الحالة ونجاح الخطة العلاجية.',
      en: 'Early detection of hidden decay and inflammation, accurate tooth and bone assessment, and effective progress tracking throughout treatment.',
    },
    duration: { ar: '30 دقيقة', en: '30 min' },
    highlight: { ar: 'كشف مبكر وتشخيص رقمي دقيق', en: 'Early detection & digital imaging' },
    iconName: 'ScanSearch',
    imageKey: 'xray-diagnostics',
  },
];

export const BOOKING_SLOTS: readonly BookingSlot[] = [
  { value: '15:00', label: { ar: '3:00 م', en: '3:00 PM' } },
  { value: '15:30', label: { ar: '3:30 م', en: '3:30 PM' } },
  { value: '16:00', label: { ar: '4:00 م', en: '4:00 PM' } },
  { value: '16:30', label: { ar: '4:30 م', en: '4:30 PM' } },
  { value: '17:00', label: { ar: '5:00 م', en: '5:00 PM' } },
  { value: '17:30', label: { ar: '5:30 م', en: '5:30 PM' } },
  { value: '18:00', label: { ar: '6:00 م', en: '6:00 PM' } },
  { value: '18:30', label: { ar: '6:30 م', en: '6:30 PM' } },
  { value: '19:00', label: { ar: '7:00 م', en: '7:00 PM' } },
  { value: '19:30', label: { ar: '7:30 م', en: '7:30 PM' } },
  { value: '20:00', label: { ar: '8:00 م', en: '8:00 PM' } },
  { value: '20:30', label: { ar: '8:30 م', en: '8:30 PM' } },
  { value: '21:00', label: { ar: '9:00 م', en: '9:00 PM' } },
  { value: '21:30', label: { ar: '9:30 م', en: '9:30 PM' } },
];

export const DOCTOR_CREDENTIALS: readonly DoctorCredential[] = [
  {
    id: 'implantology',
    title: {
      ar: 'خبرة متقدمة في زراعة الأسنان',
      en: 'Advanced Dental Implantology',
    },
    detail: {
      ar: 'تخطيط رقمي دقيق للزراعة الفورية والتقليدية وتطعيم عظام الفك.',
      en: 'Digital planning for immediate and conventional implants plus jaw grafting.',
    },
  },
  {
    id: 'cosmetic-smile',
    title: {
      ar: 'تجميل الابتسامة والتركيبات الثابتة',
      en: 'Aesthetic Smile Design & Prosthetics',
    },
    detail: {
      ar: 'عدسات إيماكس وزيركون عالية الدقة تحافظ على البنية الطبيعية للأسنان.',
      en: 'Conservative E-max veneers and zirconia crowns preserving natural tooth structure.',
    },
  },
  {
    id: 'sterilization',
    title: {
      ar: 'معايير تعقيم طبية صارمة',
      en: 'Hospital-Grade Sterilization',
    },
    detail: {
      ar: 'أجهزة أوتوكلاف حديثة وأدوات مغلفة ومعقمة بالكامل لكل مريض على حدة.',
      en: 'Class-B autoclave cycles and individually sealed sterile instruments for every patient.',
    },
  },
  {
    id: 'painless-care',
    title: {
      ar: 'رعاية لطيفة بأقل قدر من الألم',
      en: 'Gentle, Pain-Minimized Care',
    },
    detail: {
      ar: 'بروتوكولات تخدير مريحة وأجهزة علاج جذور حديثة لتجربة خالية من القلق.',
      en: 'Comfortable local anesthesia protocols and rotary endodontics for stress-free visits.',
    },
  },
];

export const CLINIC_STATS: readonly ClinicStat[] = [
  {
    id: 'patients',
    value: { ar: '+3,500', en: '3,500+' },
    label: { ar: 'مريض سعيد بابتسامته', en: 'Happy Patients' },
  },
  {
    id: 'certificates',
    value: { ar: '7', en: '7' },
    label: { ar: 'شهادات معتمدة', en: 'Accredited Certificates' },
  },
  {
    id: 'sterilization',
    value: { ar: '100%', en: '100%' },
    label: { ar: 'التزام بمعايير التعقيم', en: 'Sterilization Standard' },
  },
  {
    id: 'rating',
    value: { ar: '5.0', en: '5.0' },
    label: { ar: 'تقييم المرضى على جوجل', en: 'Google Rating' },
  },
];

export const REVIEWS: readonly PatientReview[] = [
  {
    id: 'mahmoud-ayman',
    author: { ar: 'محمود أيمن', en: 'Mahmoud Ayman' },
    rating: 5,
    date: { ar: 'تقييم موثق على جوجل', en: 'Verified Google Review' },
    treatment: { ar: 'علاج الأسنان والمتابعة', en: 'Dental Treatment & Care' },
    text: {
      ar: 'ما شاء الله دكتور ممتاز جدًا وأسلوبه راقي وبيشرح كل حاجة بهدوء، والعيادة نظيفة ومعقمة جدًا. تجربة مريحة جدًا وأنصح به بشدة.',
      en: 'An outstanding doctor with a calm, reassuring manner who explains every step clearly. The clinic is spotless and well-sterilized—highly recommended.',
    },
    verified: true,
  },
  {
    id: 'ahmed-ibrahim',
    author: { ar: 'أحمد إبراهيم', en: 'Ahmed Ibrahim' },
    rating: 5,
    date: { ar: 'تقييم موثق على جوجل', en: 'Verified Google Review' },
    treatment: { ar: 'حشو عصب وتركيبات', en: 'Root Canal & Prosthetics' },
    text: {
      ar: 'من أفضل دكاترة الأسنان اللي تعاملت معاهم، إيده خفيفة جدًا ومفيش أي ألم أثناء الشغل والنتيجة ممتازة ومواعيده مظبوطة.',
      en: 'One of the best dentists I have ever visited. Very gentle touch with zero pain during the procedure, great final results, and punctual appointments.',
    },
    verified: true,
  },
  {
    id: 'sara-el-sayed',
    author: { ar: 'سارة السيد', en: 'Sara El-Sayed' },
    rating: 5,
    date: { ar: 'منذ شهرين', en: '2 months ago' },
    treatment: { ar: 'تبييض وتجميل الأسنان', en: 'Whitening & Cosmetics' },
    text: {
      ar: 'عملت تبييض وتجميل للأسنان الأمامية والنتيجة طبيعية جدًا ومشرقة بدون أي حساسية. شكرًا د. أيمن على الاهتمام بالتفاصيل.',
      en: 'Had laser whitening and front-tooth cosmetic work done—the result looks completely natural and bright with no sensitivity. Thank you Dr. Ayman for the attention to detail.',
    },
    verified: true,
  },
  {
    id: 'khaled-mansour',
    author: { ar: 'خالد منصور', en: 'Khaled Mansour' },
    rating: 5,
    date: { ar: 'منذ 3 أشهر', en: '3 months ago' },
    treatment: { ar: 'زراعة الأسنان', en: 'Dental Implants' },
    text: {
      ar: 'كنت قلقان جدًا من زراعة الأسنان، لكن د. أيمن طمّني وشرح كل خطوة، والعملية تمت بسلاسة تامة والنتيجة ممتازة بفضل الله.',
      en: 'I was quite anxious about getting a dental implant, but Dr. Ayman walked me through every step calmly. The procedure went smoothly and the outcome is excellent.',
    },
    verified: true,
  },
  {
    id: 'mariam-ahmed', author: { ar: 'مريم أحمد', en: 'Mariam Ahmed' }, rating: 5,
    date: { ar: 'تقييم من المرضى', en: 'Patient review' }, treatment: { ar: 'تجربة عيادة', en: 'Clinic Experience' },
    text: { ar: 'تجربة ممتازة، اهتمام كبير بالتفاصيل وشرح خطوات العلاج بطريقة واضحة ومريحة.', en: 'Excellent experience, great attention to detail, and clear, reassuring explanations of each treatment step.' }, verified: false,
  },
  {
    id: 'ahmed-mahmoud', author: { ar: 'أحمد محمود', en: 'Ahmed Mahmoud' }, rating: 5,
    date: { ar: 'تقييم من المرضى', en: 'Patient review' }, treatment: { ar: 'تجربة عيادة', en: 'Clinic Experience' },
    text: { ar: 'دكتور محترم ومتعاون جدًا، والاهتمام براحة المريض واضح من أول زيارة.', en: 'A respectful and highly cooperative doctor, with clear attention to patient comfort from the first visit.' }, verified: false,
  },
  {
    id: 'sara-mohamed', author: { ar: 'سارة محمد', en: 'Sara Mohamed' }, rating: 5,
    date: { ar: 'تقييم من المرضى', en: 'Patient review' }, treatment: { ar: 'تنظيم ورعاية', en: 'Organization & Care' },
    text: { ar: 'تجربة مميزة وتنظيم ممتاز، والشرح كان واضحًا لكل تفاصيل العلاج.', en: 'A wonderful experience with excellent organization and clear explanations for every detail of the treatment.' }, verified: false,
  },
  {
    id: 'omar-khaled', author: { ar: 'عمر خالد', en: 'Omar Khaled' }, rating: 5,
    date: { ar: 'تقييم من المرضى', en: 'Patient review' }, treatment: { ar: 'تجربة علاجية', en: 'Treatment Experience' },
    text: { ar: 'أسلوب راقٍ واهتمام بالتفاصيل، وتجربة العيادة كانت مريحة.', en: 'A professional manner and great attention to detail, with a comfortable overall clinic experience.' }, verified: false,
  },
  {
    id: 'norhan-ali', author: { ar: 'نورهان علي', en: 'Norhan Ali' }, rating: 5,
    date: { ar: 'تقييم من المرضى', en: 'Patient review' }, treatment: { ar: 'النظافة والتنظيم', en: 'Cleanliness & Organization' },
    text: { ar: 'اهتمام كبير بالنظافة والتنظيم والتعامل الراقي.', en: 'Strong attention to cleanliness, organization, and courteous service.' }, verified: false,
  },
  {
    id: 'youssef-ibrahim', author: { ar: 'يوسف إبراهيم', en: 'Youssef Ibrahim' }, rating: 5,
    date: { ar: 'تقييم من المرضى', en: 'Patient review' }, treatment: { ar: 'الخطة العلاجية', en: 'Treatment Plan' },
    text: { ar: 'شرح واضح للحالة وخطة العلاج، مع اهتمام بالإجابة عن كل الاستفسارات.', en: 'A clear explanation of the condition and treatment plan, with care taken to answer every question.' }, verified: false,
  },
  {
    id: 'mennatallah-hassan', author: { ar: 'منة الله حسن', en: 'Mennatallah Hassan' }, rating: 5,
    date: { ar: 'تقييم من المرضى', en: 'Patient review' }, treatment: { ar: 'تجربة عيادة', en: 'Clinic Experience' },
    text: { ar: 'تجربة لطيفة وتعامل محترم واهتمام براحة المريض.', en: 'A pleasant experience, respectful interaction, and attentive patient comfort.' }, verified: false,
  },
  {
    id: 'mostafa-samir', author: { ar: 'مصطفى سمير', en: 'Mostafa Samir' }, rating: 5,
    date: { ar: 'تقييم من المرضى', en: 'Patient review' }, treatment: { ar: 'الرعاية الطبية', en: 'Medical Care' },
    text: { ar: 'مستوى احترافي واهتمام واضح بأدق التفاصيل.', en: 'A highly professional level of care with clear attention to the smallest details.' }, verified: false,
  },
  {
    id: 'aya-mohamed', author: { ar: 'آية محمد', en: 'Aya Mohamed' }, rating: 5,
    date: { ar: 'تقييم من المرضى', en: 'Patient review' }, treatment: { ar: 'تجربة عيادة', en: 'Clinic Experience' },
    text: { ar: 'من التجارب المميزة، أسلوب التعامل هادئ ومريح جدًا.', en: 'One of the most remarkable experiences, with a calm and very reassuring manner.' }, verified: false,
  },
  {
    id: 'karim-ahmed', author: { ar: 'كريم أحمد', en: 'Karim Ahmed' }, rating: 5,
    date: { ar: 'تقييم من المرضى', en: 'Patient review' }, treatment: { ar: 'التشخيص والعلاج', en: 'Diagnosis & Treatment' },
    text: { ar: 'تنظيم ممتاز وشرح مبسط لكل خطوة قبل بدء العلاج.', en: 'Excellent organization and simple explanations for each step before treatment begins.' }, verified: false,
  },
  {
    id: 'basant-mahmoud', author: { ar: 'بسنت محمود', en: 'Basant Mahmoud' }, rating: 5,
    date: { ar: 'تقييم من المرضى', en: 'Patient review' }, treatment: { ar: 'الرعاية والمتابعة', en: 'Care & Follow-up' },
    text: { ar: 'اهتمام وذوق في التعامل، وتجربة مريحة من البداية للنهاية.', en: 'Thoughtful and courteous service, with a comfortable experience from start to finish.' }, verified: false,
  },
  {
    id: 'mohamed-adel', author: { ar: 'محمد عادل', en: 'Mohamed Adel' }, rating: 5,
    date: { ar: 'تقييم من المرضى', en: 'Patient review' }, treatment: { ar: 'الاستشارة والعلاج', en: 'Consultation & Treatment' },
    text: { ar: 'دكتور متعاون وبيشرح كل التفاصيل بطريقة سهلة ومفهومة.', en: 'A cooperative doctor who explains every detail in an easy, understandable way.' }, verified: false,
  },
  {
    id: 'rana-mostafa', author: { ar: 'رنا مصطفى', en: 'Rana Mostafa' }, rating: 5,
    date: { ar: 'تقييم من المرضى', en: 'Patient review' }, treatment: { ar: 'الرعاية الطبية', en: 'Medical Care' },
    text: { ar: 'اهتمام كبير بالمريض وحرص على تقديم رعاية طبية جيدة.', en: 'Strong patient attention and genuine care in providing good medical service.' }, verified: false,
  },
  {
    id: 'abdelrahman-hassan', author: { ar: 'عبد الرحمن حسن', en: 'Abdelrahman Hassan' }, rating: 5,
    date: { ar: 'تقييم من المرضى', en: 'Patient review' }, treatment: { ar: 'تنظيم واستفسارات', en: 'Organization & Questions' },
    text: { ar: 'تجربة منظمة وتعامل احترافي واهتمام بالاستفسارات.', en: 'A well-organized experience, professional interaction, and attentive answers to questions.' }, verified: false,
  },
  {
    id: 'dina-ashraf', author: { ar: 'دينا أشرف', en: 'Dina Ashraf' }, rating: 5,
    date: { ar: 'تقييم من المرضى', en: 'Patient review' }, treatment: { ar: 'تجربة عيادة', en: 'Clinic Experience' },
    text: { ar: 'أسلوب راقٍ واهتمام بالتفاصيل، والعيادة مريحة ومنظمة.', en: 'A polished manner and attention to detail, in a comfortable and organized clinic.' }, verified: false,
  },
  {
    id: 'mahmoud-tarek', author: { ar: 'محمود طارق', en: 'Mahmoud Tarek' }, rating: 5,
    date: { ar: 'تقييم من المرضى', en: 'Patient review' }, treatment: { ar: 'المتابعة والعلاج', en: 'Care & Treatment' },
    text: { ar: 'شرح دقيق للحالة واهتمام براحة المريض طوال الزيارة.', en: 'A precise explanation of the condition and consistent attention to patient comfort throughout the visit.' }, verified: false,
  },
  {
    id: 'malak-ahmed', author: { ar: 'ملك أحمد', en: 'Malak Ahmed' }, rating: 5,
    date: { ar: 'تقييم من المرضى', en: 'Patient review' }, treatment: { ar: 'النظافة والرعاية', en: 'Cleanliness & Care' },
    text: { ar: 'تجربة مميزة وتعامل لطيف واهتمام واضح بالنظافة.', en: 'A wonderful experience, kind interaction, and clear attention to cleanliness.' }, verified: false,
  },
  {
    id: 'islam-mohamed', author: { ar: 'إسلام محمد', en: 'Islam Mohamed' }, rating: 5,
    date: { ar: 'تقييم من المرضى', en: 'Patient review' }, treatment: { ar: 'الخيارات العلاجية', en: 'Treatment Options' },
    text: { ar: 'احترافية في التعامل ووضوح في شرح خيارات العلاج.', en: 'Professional interaction and clear explanations of treatment options.' }, verified: false,
  },
  {
    id: 'farah-khaled', author: { ar: 'فرح خالد', en: 'Farah Khaled' }, rating: 5,
    date: { ar: 'تقييم من المرضى', en: 'Patient review' }, treatment: { ar: 'الاستفسارات والعلاج', en: 'Questions & Treatment' },
    text: { ar: 'تجربة مريحة واهتمام كبير بالتفاصيل والاستفسارات.', en: 'A comfortable experience with careful attention to details and questions.' }, verified: false,
  },
  {
    id: 'ziad-mahmoud', author: { ar: 'زياد محمود', en: 'Ziad Mahmoud' }, rating: 5,
    date: { ar: 'تقييم من المرضى', en: 'Patient review' }, treatment: { ar: 'مراحل العلاج', en: 'Treatment Stages' },
    text: { ar: 'تعامل محترم وتنظيم جيد وشرح واضح لكل مراحل العلاج.', en: 'Respectful interaction, good organization, and clear explanations for every treatment stage.' }, verified: false,
  },
];

export const FAQS: readonly FaqItem[] = [
  {
    id: 'working-hours',
    question: {
      ar: 'ما هي مواعيد العمل في المركز؟ وهل تعملون يوم الجمعة؟',
      en: 'What are the clinic working hours? Are you open on Fridays?',
    },
    answer: {
      ar: 'نستقبلكم من السبت إلى الخميس من الساعة 3:00 عصرًا حتى 10:00 مساءً، ويُخصّص يوم الجمعة لاستقبال حالات الطوارئ فقط.',
      en: 'We welcome patients from Saturday to Thursday, 3:00 PM to 10:00 PM. Friday is reserved for emergency cases only.',
    },
  },
  {
    id: 'booking',
    question: {
      ar: 'كيف يمكنني حجز موعد؟ وهل أحتاج للحجز المسبق؟',
      en: 'How can I book an appointment, and is prior booking required?',
    },
    answer: {
      ar: 'نعم، يُفضّل الحجز المسبق لتقليل وقت الانتظار وضمان الالتزام بالمواعيد. يمكنك الحجز مباشرة عبر نظام الحجز الإلكتروني على الموقع، أو عبر الهاتف على 01101114848 / 01551099285 / 01064360364، أو من خلال واتساب.',
      en: 'Yes, advance booking is recommended to minimize waiting time and ensure punctual appointments. You can book directly through our online booking system, by phone at 01101114848 / 01551099285 / 01064360364, or via WhatsApp.',
    },
  },
  {
    id: 'consultation-fee',
    question: {
      ar: 'كم تبلغ قيمة الكشف؟ وهل أعرف تكلفة العلاج قبل البدء؟',
      en: 'What is the consultation fee? Will I know the treatment cost beforehand?',
    },
    answer: {
      ar: 'تبلغ قيمة الكشف 250 ج.م، وبعد الفحص والتشخيص يتم وضع خطة علاج واضحة وشرح التكلفة الإجمالية وعدد الجلسات بدقة قبل البدء في أي إجراء.',
      en: 'The consultation fee is 250 EGP. After examination and diagnosis, we present a clear treatment plan detailing the total cost and number of visits before starting any procedure.',
    },
  },
  {
    id: 'pain-management',
    question: {
      ar: 'هل علاج العصب أو زراعة الأسنان أو تنظيف الجير مؤلم؟',
      en: 'Are root canal treatment, dental implants, or scaling painful?',
    },
    answer: {
      ar: 'لا، نستخدم أحدث أجهزة وتقنيات طب الأسنان مع التخدير الموضعي الفعّال لضمان تجربة علاجية مريحة وبدون ألم قدر الإمكان.',
      en: 'No. We use modern dental equipment and effective local anesthesia protocols to ensure a comfortable, pain-free experience as much as possible.',
    },
  },
  {
    id: 'child-anxiety',
    question: {
      ar: 'طفلي يخاف من طبيب الأسنان، كيف تتعاملون معه؟',
      en: 'My child is afraid of the dentist—how do you handle that?',
    },
    answer: {
      ar: 'يضم المركز عيادة متخصصة لطب أسنان الأطفال (Dental Town Kids) مصممة ببيئة آمنة ومريحة تهتم بالجانب النفسي للطفل وبناء ثقته قبل البدء في العلاج.',
      en: 'Our center features a dedicated pediatric clinic (Dental Town Kids) designed with a safe, welcoming environment focused on children’s emotional comfort and building trust before treatment.',
    },
  },
  {
    id: 'baby-teeth',
    question: {
      ar: 'لماذا نهتم بعلاج الأسنان اللبنية رغم أنها ستسقط لاحقًا؟',
      en: 'Why treat baby teeth if they are going to fall out anyway?',
    },
    answer: {
      ar: 'الحفاظ على الأسنان اللبنية حتى موعد تبديلها الطبيعي يضمن ظهور الأسنان الدائمة بانتظام، ويساعد الطفل على النطق السليم والمضغ والهضم الجيد دون مشاكل في الفك مستقبلًا.',
      en: 'Preserving baby teeth until they naturally exfoliate guides permanent teeth into proper alignment, supports clear speech, healthy chewing, and digestion, and helps prevent future jaw issues.',
    },
  },
  {
    id: 'implants-difference',
    question: {
      ar: 'ما الذي يميز زراعة الأسنان وزراعة الفك في المركز؟',
      en: 'What makes dental and full-jaw implants special at your center?',
    },
    answer: {
      ar: 'نستخدم زرعات ألمانية عالية الجودة (ميدنتكا) وتقنية الزرع المائل بزاوية 45 درجة في زراعة الفك، مما يتيح تعويض الفك بـ 4 زرعات فقط بدلًا من 8 أو 10 زرعات تقليدية مع ثبات عالٍ ونتائج تدوم طويلًا.',
      en: 'We use high-quality German Medentika implants and 45-degree tilted placement for full-jaw restoration—allowing a full arch on just 4 implants instead of 8–10 traditional implants, with high stability and lasting results.',
    },
  },
  {
    id: 'xrays',
    question: {
      ar: 'هل أحتاج لعمل أشعة خارج المركز قبل الكشف؟',
      en: 'Do I need to get dental X-rays outside the center before my visit?',
    },
    answer: {
      ar: 'لا، يتوفر داخل المركز قسم للأشعة والتشخيص للكشف المبكر عن التسوس والالتهابات وتقييم حالة العظام والأسنان بدقة في نفس الزيارة.',
      en: 'No. We have an in-house X-ray and diagnostics unit for early detection of decay and inflammation and accurate bone and tooth evaluation during the same visit.',
    },
  },
  {
    id: 'veneers',
    question: {
      ar: 'متى أختار الفينير (Veneers) لتجميل أسناني؟',
      en: 'When should I choose veneers for smile enhancement?',
    },
    answer: {
      ar: 'الفينير خيار مثالي لإخفاء التصبغات والتشققات، وتصحيح الفراغات والاعوجاج البسيط، والحصول على ابتسامة متناسقة وطبيعية، ويحدد الطبيب مدى ملاءمته لحالتك بعد الفحص.',
      en: 'Veneers are ideal for concealing stains and chips, correcting minor gaps or slight misalignment, and achieving a natural, balanced smile. Your dentist confirms suitability after examination.',
    },
  },
  {
    id: 'sterilization',
    question: {
      ar: 'كيف يضمن المركز مستوى التعقيم ومكافحة العدوى؟',
      en: 'How does the center ensure sterilization and infection control?',
    },
    answer: {
      ar: 'نطبّق بروتوكولات صارمة للتعقيم ومكافحة العدوى في جميع العيادات الخمس المجهزة بالكامل، مع تعقيم الأدوات وفق المعايير الطبية لضمان سلامة كل مريض.',
      en: 'We follow strict sterilization and infection-control protocols across all five fully equipped clinics, sterilizing instruments to medical standards to safeguard every patient.',
    },
  },
];

export interface BeforeAfterCase {
  id: string;
  serviceId: ServiceId;
  tabLabel: LocalizedText;
  beforeImage: string;
  afterImage: string;
  beforeLabel: LocalizedText;
  afterLabel: LocalizedText;
  beforeAlt: LocalizedText;
  afterAlt: LocalizedText;
  caseTitle: LocalizedText;
  clinicalNote: LocalizedText;
  treatmentDuration: LocalizedText;
  procedures: {
    ar: readonly string[];
    en: readonly string[];
  };
  ctaLabel: LocalizedText;
}

export const BEFORE_AFTER_DATA = {
  badge: {
    ar: 'حالات حقيقية موثقة من العيادة',
    en: 'Real Clinical Cases',
  },
  title: {
    ar: 'نتائج قبل وبعد العلاج',
    en: 'Before & After Clinical Results',
  },
  subtitle: {
    ar: 'تصفّح حالاتنا الحقيقية واسحب المؤشر لمقارنة النتيجة قبل وبعد العلاج بدقة ووضوح.',
    en: 'Browse our real clinic cases and drag the slider to compare the transformation before and after treatment.',
  },
  cases: [
    {
      id: 'case-implants',
      serviceId: 'dental-implants',
      tabLabel: { ar: 'حالة زراعة الأسنان', en: 'Dental Implant Case' },
      beforeImage: '/images/cases/1before.png',
      afterImage: '/images/cases/1after.png',
      beforeLabel: { ar: 'قبل التركيب', en: 'Before Crown' },
      afterLabel: { ar: 'بعد الزراعة', en: 'After Implant' },
      beforeAlt: {
        ar: 'حالة زراعة الأسنان قبل تثبيت تاج الزيركون النهائي',
        en: 'Dental implant site with sculpted gum contour before final zirconia crown',
      },
      afterAlt: {
        ar: 'حالة زراعة الأسنان بعد تثبيت تاج الزيركون النهائي',
        en: 'Completed dental implant restoration with shade-matched zirconia crown',
      },
      caseTitle: {
        ar: 'تعويض ضرس مفقود بزراعة الأسنان وتاج زيركون',
        en: 'Single Molar Replacement with Dental Implant & Zirconia Crown',
      },
      clinicalNote: {
        ar: 'حالة زراعة أسنان حقيقية تم فيها تثبيت غرسة تيتانيوم عالية الدقة وتشكيل بروفايل اللثة بشكل مثالي ثم تركيب تاج زيركون مطابق تمامًا للون وشكل الأسنان المجاورة دون الحاجة لبرد أي أسنان سليمة.',
        en: 'A real clinic implant case restoring a missing molar using a precision titanium implant, sculpted soft-tissue emergence profile, and a shade-matched zirconia crown—preserving adjacent natural teeth untouched.',
      },
      treatmentDuration: {
        ar: 'زراعة + تركيب نهائي',
        en: 'Implant + Final Crown',
      },
      procedures: {
        ar: [
          'زراعة غرسة تيتانيوم بدون برد للأسنان المجاورة',
          'تشكيل صحي ودقيق للثة المحيطة بالزرعة',
          'تركيبة زيركون نهائية مطابقة للون الطبيعي',
        ],
        en: [
          'Precision titanium implant with zero adjacent tooth prep',
          'Healthy soft-tissue emergence profile sculpting',
          'Custom shade-matched final zirconia crown',
        ],
      },
      ctaLabel: {
        ar: 'احجز استشارة زراعة الأسنان',
        en: 'Book an Implant Consultation',
      },
    },
    {
      id: 'case-cosmetic',
      serviceId: 'cosmetic-dentistry',
      tabLabel: { ar: 'حالة تجميل الأسنان', en: 'Cosmetic Smile Case' },
      beforeImage: '/images/cases/2before.jpeg',
      afterImage: '/images/cases/2after.jpeg',
      beforeLabel: { ar: 'قبل التجميل', en: 'Before' },
      afterLabel: { ar: 'بعد التجميل', en: 'After' },
      beforeAlt: {
        ar: 'حالة تجميل الأسنان قبل العلاج',
        en: 'Cosmetic dentistry case before treatment',
      },
      afterAlt: {
        ar: 'حالة تجميل الأسنان بعد العلاج',
        en: 'Cosmetic dentistry case after treatment',
      },
      caseTitle: {
        ar: 'تجميل الابتسامة وتناسق الأسنان الأمامية',
        en: 'Anterior Smile Design & Aesthetic Restoration',
      },
      clinicalNote: {
        ar: 'تحسين تناسق ولون الأسنان الأمامية بخطة تجميلية محافظة تمنح ابتسامة مشرقة وطبيعية متناسقة مع ملامح الوجه.',
        en: 'Conservative cosmetic enhancement improving anterior tooth shade, symmetry, and edge harmony for a natural radiant smile.',
      },
      treatmentDuration: {
        ar: 'جلستان علاجيتان',
        en: '2 Clinic Visits',
      },
      procedures: {
        ar: [
          'تصميم رقمي لتناسق الابتسامة',
          'معالجة التصبغات وتفاوت الحواف',
          'نتيجة طبيعية عالية الثبات واللمعان',
        ],
        en: [
          'Digital smile harmony planning',
          'Shade and incisal edge refinement',
          'Natural, lasting lifelike finish',
        ],
      },
      ctaLabel: {
        ar: 'احجز استشارة تجميل الأسنان',
        en: 'Book a Cosmetic Consultation',
      },
    },
    {
      id: 'case-orthodontics',
      serviceId: 'orthodontics',
      tabLabel: { ar: 'حالة تقويم الأسنان', en: 'Orthodontics Case' },
      beforeImage: '/images/cases/1before.png',
      afterImage: '/images/cases/1after.png',
      beforeLabel: { ar: 'قبل التقويم', en: 'Before' },
      afterLabel: { ar: 'بعد التقويم', en: 'After' },
      beforeAlt: {
        ar: 'حالة تقويم الأسنان قبل العلاج',
        en: 'Orthodontic case before treatment',
      },
      afterAlt: {
        ar: 'حالة تقويم الأسنان بعد العلاج',
        en: 'Orthodontic case after treatment',
      },
      caseTitle: {
        ar: 'تقويم الأسنان وتصحيح اصطفاف وإطباق الفكين',
        en: 'Orthodontic Alignment & Bite Correction',
      },
      clinicalNote: {
        ar: 'حالة تقويم أسنان حقيقية تم فيها تصحيح تزاحم الأسنان واستعادة الإطباق الصحي المتناسق بابتسامة متوازنة وطبيعية.',
        en: 'A real clinic orthodontic case correcting dental crowding and bite harmony for a balanced, healthy smile.',
      },
      treatmentDuration: {
        ar: 'خطة تقويم متكاملة',
        en: 'Complete Ortho Plan',
      },
      procedures: {
        ar: [
          'تخطيط دقيق لحركة الأسنان والإطباق',
          'متابعة دورية منتظمة طوال فترة التقويم',
          'تثبيت نهائي للحفاظ على النتيجة',
        ],
        en: [
          'Precision orthodontic movement planning',
          'Regular follow-up adjustments',
          'Final retention to maintain alignment',
        ],
      },
      ctaLabel: {
        ar: 'احجز استشارة تقويم الأسنان',
        en: 'Book an Orthodontics Consultation',
      },
    },
  ] as readonly BeforeAfterCase[],
} as const;

export const VALID_SERVICE_IDS: ReadonlySet<string> = new Set(
  SERVICES.map((service) => service.id)
);
