import { useEffect, useState } from 'react';
import {
  CalendarCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { FaqItem } from '../data/clinicData';
import { Faq } from './Faq';

const ANESTHESIA_IMAGES = [
  {
    id: 'anesthesia-5',
    src: '/images/5.jpg',
    gridClass: 'lg:col-span-3',
    objectPosition: 'object-[center_25%]',
    alt: {
      ar: 'عملية أسنان تحت التخدير الكلي - صورة 1',
      en: 'Dental procedure under general anesthesia — Photo 1',
    },
  },
  {
    id: 'anesthesia-1',
    src: '/images/1.jpg',
    gridClass: 'lg:col-span-6',
    objectPosition: 'object-center',
    alt: {
      ar: 'عملية أسنان تحت التخدير الكلي - صورة 2',
      en: 'Dental procedure under general anesthesia — Photo 2',
    },
  },
  {
    id: 'anesthesia-3',
    src: '/images/3.jpg',
    gridClass: 'lg:col-span-3',
    objectPosition: 'object-[center_22%]',
    alt: {
      ar: 'عملية أسنان تحت التخدير الكلي - صورة 3',
      en: 'Dental procedure under general anesthesia — Photo 3',
    },
  },
  {
    id: 'anesthesia-2',
    src: '/images/2.jpg',
    gridClass: 'lg:col-span-5',
    objectPosition: 'object-[center_28%]',
    alt: {
      ar: 'عملية أسنان تحت التخدير الكلي - صورة 4',
      en: 'Dental procedure under general anesthesia — Photo 4',
    },
  },
  {
    id: 'anesthesia-4',
    src: '/images/4.jpg',
    gridClass: 'lg:col-span-3',
    objectPosition: 'object-[center_25%]',
    alt: {
      ar: 'عملية أسنان تحت التخدير الكلي - صورة 5',
      en: 'Dental procedure under general anesthesia — Photo 5',
    },
  },
  {
    id: 'anesthesia-6',
    src: '/images/6.webp',
    gridClass: 'lg:col-span-4',
    objectPosition: 'object-center',
    alt: {
      ar: 'عملية أسنان تحت التخدير الكلي - صورة 6',
      en: 'Dental procedure under general anesthesia — Photo 6',
    },
  },
] as const;

const ANESTHESIA_FAQS: readonly FaqItem[] = [
  {
    id: 'when-needed',
    question: {
      ar: 'متى نلجأ لعلاج الأسنان تحت التخدير الكلي؟',
      en: 'When is dental treatment under general anesthesia recommended?',
    },
    answer: {
      ar: 'يُعد التخدير الكلي خيارًا مناسبًا في حالات الأطفال صغار السن الذين يحتاجون لعلاج عدة أسنان في وقت واحد، أو المرضى الذين يعانون من خوف شديد من طبيب الأسنان، أو ذوي الاحتياجات الخاصة، وكذلك في الإجراءات الجراحية أو العلاجية المتعددة التي يصعب إنجازها بالتخدير الموضعي.',
      en: 'General anesthesia is ideal for young children needing treatment on multiple teeth at once, patients with severe dental anxiety, patients with special needs, and complex or multi-step surgical and restorative procedures that are difficult to complete under local anesthesia.',
    },
  },
  {
    id: 'safety',
    question: {
      ar: 'هل التخدير الكلي لعلاج الأسنان آمن للأطفال والكبار؟',
      en: 'Is general anesthesia for dental treatment safe for children and adults?',
    },
    answer: {
      ar: 'نعم، يُعد إجراءً آمنًا طبيًا عند تنفيذه وفق البروتوكولات المعتمدة، وتحت إشراف طبيب تخدير متخصص، وبعد إجراء التقييم الطبي والفحوصات اللازمة للتأكد من ملاءمة الحالة، مع مراقبة العلامات الحيوية بشكل مستمر طوال الجلسة.',
      en: 'Yes. It is medically safe when performed under approved clinical protocols by a specialist anesthesiologist, following thorough pre-procedure medical evaluation and required lab tests, with continuous monitoring of vital signs throughout the session.',
    },
  },
  {
    id: 'supervision',
    question: {
      ar: 'من يشرف على التخدير أثناء الجلسة؟',
      en: 'Who supervises the anesthesia during the procedure?',
    },
    answer: {
      ar: 'يتولى طبيب تخدير متخصص مسؤولية التخدير ومراقبة التنفس ونبض القلب ومستوى الأكسجين طوال فترة الإجراء وحتى الإفاقة الكاملة، بينما يتفرغ فريق طب الأسنان بالكامل لإنجاز العلاج بأعلى دقة.',
      en: 'A dedicated specialist anesthesiologist manages anesthesia and continuously monitors breathing, heart rate, and oxygen levels from induction through full recovery, allowing the dental team to focus completely on delivering precise treatment.',
    },
  },
  {
    id: 'one-visit',
    question: {
      ar: 'هل يتم علاج جميع الأسنان في جلسة واحدة؟',
      en: 'Can all dental treatments be completed in a single visit?',
    },
    answer: {
      ar: 'نعم، من أهم مميزات التخدير الكلي إمكانية إنهاء معظم أو جميع العلاجات المطلوبة (مثل الحشوات، علاج العصب، التركيبات، أو الخلع) في جلسة واحدة، مما يوفّر على المريض أو الطفل عناء الزيارات المتكررة.',
      en: 'Yes. One of the main advantages of general anesthesia is completing most or all required treatments—such as fillings, root canals, crowns, or extractions—in a single session, sparing the patient or child multiple clinic visits.',
    },
  },
  {
    id: 'pain-free',
    question: {
      ar: 'هل يشعر المريض أو الطفل بأي ألم أثناء العلاج؟',
      en: 'Will the patient or child feel any pain during treatment?',
    },
    answer: {
      ar: 'لا يشعر المريض بأي ألم أو توتر أثناء الجلسة لأنه يكون في حالة نوم عميق طوال فترة العلاج، كما يستيقظ دون أي ذكريات مزعجة مرتبطة بكرسي الأسنان.',
      en: 'No. The patient is in a deep, comfortable sleep throughout the entire procedure, experiencing zero pain or anxiety and waking up without any distressing memories of the dental chair.',
    },
  },
  {
    id: 'preparation',
    question: {
      ar: 'ما التحضيرات والفحوصات المطلوبة قبل موعد الجلسة؟',
      en: 'What preparations and tests are required before the session?',
    },
    answer: {
      ar: 'قبل الجلسة يتم تقييم التاريخ المرضي والأدوية المستخدمة، وطلب الفحوصات المعملية اللازمة حسب كل حالة، مع الالتزام الدقيق بتعليمات الصيام عن الطعام والشراب قبل الموعد وفق توجيهات طبيب التخدير.',
      en: 'Before the session, we review medical history and current medications, request any necessary lab tests based on the case, and provide strict fasting instructions for food and liquids as directed by the anesthesiologist.',
    },
  },
  {
    id: 'duration-discharge',
    question: {
      ar: 'كم تستغرق الجلسة ومتى يمكن العودة للمنزل؟',
      en: 'How long does the session take, and when can the patient go home?',
    },
    answer: {
      ar: 'تختلف المدة حسب عدد الأسنان ونوع الإجراءات المطلوبة، وغالبًا ما تتراوح بين ساعة إلى ثلاث ساعات، يعقبها بقاء المريض في غرفة الإفاقة للمتابعة حتى يستعيد وعيه واستقراره بالكامل، وعادةً ما يعود إلى المنزل في نفس اليوم.',
      en: 'Duration depends on the number of teeth and procedures needed, typically ranging from 1 to 3 hours, followed by observation in the recovery room until fully awake and stable—most patients return home the same day.',
    },
  },
  {
    id: 'recovery',
    question: {
      ar: 'ما الأعراض المتوقعة بعد الإفاقة؟ وهل يحتاج المريض لراحة؟',
      en: 'What symptoms are expected after waking up, and is rest needed?',
    },
    answer: {
      ar: 'من الطبيعي الشعور ببعض النعاس أو الدوخة الخفيفة أو ألم بسيط في اللثة خلال الساعات الأولى بعد الإفاقة. يُنصح بالراحة في المنزل بقية اليوم وتناول سوائل وأطعمة لينة وفق تعليمات الطبيب، وغالبيّة المرضى يعودون لنشاطهم الطبيعي في اليوم التالي.',
      en: 'Mild drowsiness, slight dizziness, or minor gum tenderness is normal during the first few hours after recovery. Resting at home for the remainder of the day with fluids and soft foods is advised, and most patients resume normal activities the next day.',
    },
  },
];

const BENEFITS = [
  {
    id: 'hospital',
    title: {
      ar: 'مستشفى مجهز بالكامل',
      en: 'Fully Equipped Hospital',
    },
    desc: {
      ar: 'تُجرى جميع الحالات داخل غرفة عمليات معتمدة ومجهزة بأحدث أجهزة المراقبة الحيوية والتعقيم.',
      en: 'Every procedure takes place inside a certified operating room with continuous vital-sign monitoring.',
    },
  },
  {
    id: 'consultant',
    title: {
      ar: 'استشاري تخدير متخصص',
      en: 'Dedicated Anesthesia Consultant',
    },
    desc: {
      ar: 'تقييم طبي دقيق قبل الجلسة ومتابعة متواصلة طوال الإجراء وحتى تمام الإفاقة الآمنة.',
      en: 'Thorough pre-procedure evaluation and continuous monitoring from induction to safe recovery.',
    },
  },
  {
    id: 'one-visit',
    title: {
      ar: 'جلسة واحدة بدون ألم',
      en: 'Complete Care in One Visit',
    },
    desc: {
      ar: 'إنجاز الحشوات وعلاج الجذور والخلع والتركيبات في جلسة واحدة مريحة دون زيارات متكررة.',
      en: 'Restorations, root canals, extractions, and crowns completed comfortably in a single session.',
    },
  },
  {
    id: 'ideal-for',
    title: {
      ar: 'مثالي للأطفال وحالات القلق',
      en: 'Ideal for Kids & Dental Anxiety',
    },
    desc: {
      ar: 'حل آمن ومطمئن للأطفال الصغار وحالات الخوف الشديد من طبيب الأسنان أو ذوي الاحتياجات الخاصة.',
      en: 'A reassuring, gentle solution for young children, severe dental anxiety, or special-care needs.',
    },
  },
] as const;

export function GeneralAnesthesiaPage() {
  const { lang, selectServiceAndBook } = useApp();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activeImage = activeIndex === null ? null : ANESTHESIA_IMAGES[activeIndex];

  const moveLightbox = (direction: -1 | 1) => {
    setActiveIndex((current) => {
      if (current === null) return null;
      return (current + direction + ANESTHESIA_IMAGES.length) % ANESTHESIA_IMAGES.length;
    });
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
    <div className="bg-[#000000] text-[#F7F8FC]">
      {/* Hero Banner (Matches AboutPage Cutout Notch Style) */}
      <section className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 pt-0 pb-0">
        <div className="relative w-full overflow-hidden rounded-[1.25rem] bg-[#08090D] sm:h-[340px] sm:rounded-[1.75rem] md:h-[420px] lg:h-[480px] lg:rounded-[2rem]">
          <img
            src="/images/2.jpg"
            alt={lang === 'ar' ? 'التخدير الكلي - عيادة دنتال تاون' : 'General Anesthesia — Dental Town'}
            className="block h-auto w-full brightness-[0.86] contrast-[1.04] sm:h-full sm:object-cover sm:object-[center_26%]"
          />

          {/* Subtle dark vignette to blend the banner into the dark site theme */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#000000]/55 via-transparent to-[#000000]/20"
          />

          {/* Bottom cutout notch - LTR: left, RTL: right */}
          <div
            className={`absolute bottom-0 ${
              lang === 'ar'
                ? 'right-0 rounded-tl-[1.25rem] sm:rounded-tl-[2rem]'
                : 'left-0 rounded-tr-[1.25rem] sm:rounded-tr-[2rem]'
            } bg-[#000000] px-5 pt-3.5 pb-2.5 sm:pb-4 sm:px-6 sm:pt-5 lg:pb-5 lg:px-8 lg:pt-6`}
          >
            {/* Smooth concave corner above the notch */}
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className={`pointer-events-none absolute -top-5 ${lang === 'ar' ? 'right-0' : 'left-0'} h-5 w-5 fill-[#000000] ${lang === 'ar' ? '' : '-rotate-90'}`}
            >
              <path d="M0 0v24h24C10.745 24 0 13.255 0 0Z" />
            </svg>
            {/* Smooth concave corner to the side of the notch */}
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className={`pointer-events-none absolute bottom-0 ${lang === 'ar' ? '-left-5 rotate-90' : '-right-5'} h-5 w-5 fill-[#000000]`}
            >
              <path d="M0 0v24h24C10.745 24 0 13.255 0 0Z" />
            </svg>

            <h1
              className={`text-3xl font-extrabold leading-none text-[#7184D6] sm:text-4xl lg:text-[2.85rem] ${
                lang === 'ar' ? 'text-right' : 'text-left'
              }`}
            >
              {lang === 'ar' ? 'التخدير الكلي' : 'General Anesthesia'}
            </h1>
          </div>
        </div>
      </section>

      {/* Intro & Booking CTA */}
      <section className="mx-auto max-w-7xl px-4 pt-14 pb-6 sm:px-6 sm:pt-16 lg:px-8">
        <div className="max-w-3xl text-start">
          <h2 className="text-2xl font-extrabold leading-[1.25] tracking-tight text-[#F7F8FC] sm:text-3xl lg:text-4xl">
            {lang === 'ar'
              ? 'عايز تنام وتصحى تلاقي أسنانك خلصت؟'
              : 'Want to Sleep Through Your Visit and Wake Up With Your Teeth Done?'}
          </h2>

          <p className="mt-4 text-base leading-[1.85] text-[#A1A7BB] sm:text-lg">
            {lang === 'ar'
              ? 'نوفر في عيادة دنتال تاون - د. أيمن السيد خدمة علاج الأسنان تحت التخدير الكلي للأطفال والبالغين داخل مستشفى مجهز بالكامل، بإشراف مباشر من استشاري التخدير، لإنجاز خطة العلاج كاملة في جلسة واحدة بدون ألم أو خوف.'
              : 'At Dental Town — Dr. Ayman Elsayed, we provide dental treatment under general anesthesia for children and adults inside a fully equipped hospital, supervised by an anesthesia consultant, to complete your entire treatment plan in one pain-free visit.'}
          </p>

          <div className="mt-7">
            <button
              type="button"
              onClick={() => selectServiceAndBook('general-anesthesia')}
              className="inline-flex h-12 cursor-pointer items-center gap-2.5 rounded-xl bg-[#7184D6] px-7 text-sm font-bold text-[#08090D] transition-colors duration-200 hover:bg-[#AAB6E8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7184D6] sm:text-base"
            >
              <CalendarCheck className="h-4.5 w-4.5" aria-hidden="true" />
              <span>
                {lang === 'ar'
                  ? 'احجز استشارة التخدير الكلي'
                  : 'Book General Anesthesia Consultation'}
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Key Medical Pillars */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-white/[0.08] bg-[#0B0E1A] p-6"
            >
              <CheckCircle2 className="h-5 w-5 text-[#7184D6]" aria-hidden="true" />
              <h2 className="mt-4 text-base font-bold text-[#F7F8FC]">
                {item.title[lang]}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#A1A7BB]">
                {item.desc[lang]}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Full Gallery of Anesthesia Procedures */}
      <section className="border-t border-white/[0.06] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-start">
            <h2 className="text-2xl font-extrabold text-[#F7F8FC] sm:text-3xl">
              {lang === 'ar'
                ? 'من داخل غرفة العمليات'
                : 'Inside the Operating Suite'}
            </h2>
            <p className="mt-2 text-sm text-[#A1A7BB] sm:text-base">
              {lang === 'ar'
                ? 'لقطات حقيقية لفريقنا الطبي أثناء جلسات علاج الأسنان تحت التخدير الكلي.'
                : 'Real moments from our clinical team during general anesthesia dental sessions.'}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-12">
            {ANESTHESIA_IMAGES.map((image, index) => (
              <button
                key={image.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={
                  lang === 'ar'
                    ? `عرض صورة ${index + 1} بالحجم الكامل`
                    : `View photo ${index + 1} full size`
                }
                className={`group relative block aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-2xl border border-white/[0.08] bg-[#08090D] text-start transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-[#7184D6]/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7184D6] lg:aspect-auto lg:h-[380px] ${image.gridClass}`}
              >
                <img
                  src={image.src}
                  alt={image.alt[lang]}
                  loading="lazy"
                  decoding="async"
                  className={`h-full w-full object-cover ${image.objectPosition} transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.03]`}
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* General Anesthesia FAQ */}
      <div className="border-t border-white/[0.06]">
        <Faq
          id="anesthesia-faq"
          items={ANESTHESIA_FAQS}
          title={{
            ar: 'أسئلة شائعة حول التخدير الكلي',
            en: 'General Anesthesia FAQs',
          }}
          subtitle={{
            ar: 'كل ما تحتاج معرفته حول أمان التخدير الكلي، التحضيرات، ومرحلة الإفاقة.',
            en: 'Everything you need to know about general anesthesia safety, preparation, and recovery.',
          }}
        />
      </div>

      {/* Lightbox */}
      {activeImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeImage.alt[lang]}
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

          <img
            src={activeImage.src}
            alt={activeImage.alt[lang]}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] max-w-[90vw] rounded-2xl border border-white/15 object-contain shadow-2xl"
          />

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
    </div>
  );
}

export default GeneralAnesthesiaPage;
