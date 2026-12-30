import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  Facebook,
  Instagram,
  MapPin,
  Phone,
} from 'lucide-react';
import { FaTiktok, FaWhatsapp } from 'react-icons/fa';
import { useApp } from '../context/AppContext';
import { CLINIC_INFO } from '../data/clinicData';
import { CLINIC_IMAGES } from '../data/imageManifest';
import { DoctorWordmark } from './DoctorWordmark';

export function Hero() {
  const { lang, isRtl } = useApp();
  const DirectionalArrow = isRtl ? ArrowLeft : ArrowRight;

  const socialItems = [
    {
      id: 'phone',
      href: CLINIC_INFO.mobileHref,
      label: lang === 'ar' ? 'اتصل بالعيادة' : 'Call the clinic',
      icon: Phone,
      external: false,
    },
    {
      id: 'whatsapp',
      href: CLINIC_INFO.whatsappUrl,
      label: lang === 'ar' ? 'واتساب العيادة' : 'WhatsApp Clinic',
      icon: FaWhatsapp,
      external: true,
    },
    {
      id: 'facebook',
      href: CLINIC_INFO.facebookUrl,
      label: lang === 'ar' ? 'فيسبوك' : 'Facebook',
      icon: Facebook,
      external: true,
    },
    {
      id: 'instagram',
      href: CLINIC_INFO.instagramUrl,
      label: lang === 'ar' ? 'إنستجرام' : 'Instagram',
      icon: Instagram,
      external: true,
    },
    {
      id: 'tiktok',
      href: CLINIC_INFO.tiktokUrl,
      label: lang === 'ar' ? 'تيك توك' : 'TikTok',
      icon: FaTiktok,
      external: true,
    },
    {
      id: 'maps',
      href: CLINIC_INFO.googleMapsUrl,
      label: lang === 'ar' ? 'خرائط جوجل' : 'Google Maps',
      icon: MapPin,
      external: true,
    },
  ];

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[calc(100svh-4rem)] flex-col justify-between overflow-hidden bg-transparent"
    >
      {/* Full-Bleed Luxury Dental Clinic Interior Background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <img
          src={CLINIC_IMAGES.hero}
          alt=""
          fetchPriority="high"
          className="h-full w-full scale-[1.02] object-cover object-center opacity-[0.44] saturate-[0.82]"
        />

        {/* Forest-Sage Color Harmony Wash unifying clinic lighting with #000000 palette */}
        <div className="absolute inset-0 bg-[#000000]/42 mix-blend-multiply" />

        {/* Mobile Vertical Readability Scrim: Clear Clinic behind Doctor Top -> Rich Dark behind Text */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#000000]/35 via-[#000000]/78 to-[#000000]/96 lg:hidden" />

        {/* Desktop Directional Editorial Scrim: High-Contrast Dark behind Copy -> Open Clinic behind Doctor */}
        <div
          className={`hidden lg:block absolute inset-0 ${
            isRtl
              ? 'bg-gradient-to-l from-[#000000]/94 via-[#000000]/65 to-transparent'
              : 'bg-gradient-to-r from-[#000000]/94 via-[#000000]/65 to-transparent'
          }`}
        />

        {/* Soft Top & Bottom Edge Grounding into Navbar & Bottom Rail */}
        <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#000000]/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#000000]/25 to-transparent" />
      </div>

      {/* Editorial Asymmetric Grid */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-5 pt-0 pb-10 sm:px-6 sm:pt-0 lg:items-end lg:px-8 lg:pt-0 lg:pb-0">
        <div className="grid w-full grid-cols-1 items-end gap-0 lg:grid-cols-12 lg:gap-10">
          {/* Editorial Typography Column — Full-Scale Editorial Presence Filling Upper Space */}
          <div className="order-2 relative z-20 -mt-10 flex flex-col items-center text-center sm:-mt-12 lg:order-1 lg:col-span-6 lg:mt-0 lg:items-start lg:self-center lg:py-10 lg:text-start">
            {/* Minimal Practice Line */}
            <div className="reveal-up reveal-d1 flex items-center justify-center gap-3 text-sm font-medium tracking-wide text-[#7184D6] sm:text-base lg:text-lg lg:justify-start">
              <span className="h-px w-8 bg-[#7184D6]/60 sm:w-10" aria-hidden="true" />
              <span>
                {lang === 'ar'
                  ? 'طب وزراعة وتجميل الأسنان'
                  : 'Implant & Aesthetic Dentistry'}
              </span>
              <span className="h-px w-8 bg-[#7184D6]/60 sm:w-10 lg:hidden" aria-hidden="true" />
            </div>

            {/* Bespoke Calligraphy Wordmark in AR + Monochrome Editorial Headline in EN */}
            <h1
              id="hero-heading"
              className={`reveal-up reveal-d2 mt-5 font-semibold leading-[1.15] tracking-tight text-[#F7F8FC] ${
                lang === 'ar'
                  ? 'w-full'
                  : 'text-[2.3rem] sm:text-[3.15rem] lg:text-[3.65rem] xl:text-[4.1rem]'
              }`}
            >
              {lang === 'ar' ? (
                <>
                  <span className="sr-only">دكتور أيمن السيد</span>
                  <span className="mx-auto inline-flex w-fit max-w-full flex-col items-center lg:mx-0 lg:items-start">
                    <span
                      aria-hidden="true"
                      className="relative z-10 mb-0.5 block self-center text-center text-[2.15rem] font-bold leading-none tracking-[0.12em] text-[#7184D6] drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)] sm:mb-2 sm:text-[2.75rem] lg:mb-4 lg:self-start lg:text-start lg:text-[3.15rem] xl:text-[3.45rem]"
                    >
                      دكتور
                    </span>
                    <DoctorWordmark
                      lang={lang}
                      src={CLINIC_IMAGES.doctorCalligraphy}
                      fallbackName="دكتور أيمن السيد"
                      fetchPriority="high"
                      imgClassName="h-auto w-[290px] max-w-full object-contain sm:w-[380px] lg:w-[450px] xl:w-[500px]"
                      textClassName="block text-[2.6rem] font-extrabold leading-[1.1] tracking-tight text-[#F7F8FC] sm:text-[3.4rem] lg:text-[4rem] xl:text-[4.4rem]"
                    />
                  </span>
                  <span className="mt-5 block text-[1.55rem] font-light text-[#A1A7BB]/90 sm:mt-6 sm:text-[2.1rem] lg:text-[2.35rem]">
                    عناية دقيقة بالأسنان، وابتسامة تشبهك.
                  </span>
                </>
              ) : (
                <>
                  <span className="sr-only">Dr. Ayman Elsayed</span>
                  <span className="block">
                    <img
                      src={CLINIC_IMAGES.signature}
                      alt="Dr. Ayman Elsayed"
                      fetchPriority="high"
                      className="h-auto w-[290px] max-w-full object-contain object-left sm:w-[380px] lg:w-[450px] xl:w-[500px]"
                    />
                  </span>
                  <span className="mt-3 block text-[1.55rem] font-light text-[#A1A7BB]/85 sm:text-[2.05rem] lg:text-[2.35rem]">
                    Precision dental care, naturally crafted.
                  </span>
                </>
              )}
            </h1>

            {/* Calm, Human Practice Statement */}
            <p className="reveal-up reveal-d3 mt-6 max-w-xl text-base font-normal leading-[1.85] text-[#A1A7BB]/85 sm:text-lg lg:text-xl">
              {lang === 'ar'
                ? 'في عيادتنا نبدأ بالتشخيص الهادئ والاستماع لكل تفصيلة، لنقدم خطة علاج واضحة في زراعة الأسنان، التجميل، التقويم، والتركيبات الثابتة بأعلى درجات الراحة والتعقيم.'
                : 'Every visit begins with attentive diagnostics and a clear treatment plan across dental implants, aesthetics, orthodontics, and fixed prosthetics—focused on comfort and lasting results.'}
            </p>

            {/* Upgraded Primary CTA with Dual Counter-Rotating Green Lines + Quiet Phone Link */}
            <div className="reveal-up reveal-d4 mt-10 flex w-full flex-col items-stretch gap-4 sm:w-auto sm:flex-row sm:items-center sm:gap-8">
              <a
                href="#booking"
                className="cta-orbit-btn group w-full cursor-pointer transition-transform duration-200 active:scale-[0.98] sm:w-auto"
              >
                <span className="cta-orbit-inner flex h-11 w-full items-center justify-center gap-3 rounded-xl bg-[#101426] px-10 text-base font-semibold text-[#F7F8FC] transition-colors duration-250 ease-out group-hover:bg-[#7184D6] group-hover:text-[#000000] sm:w-auto sm:text-base">
                  <CalendarCheck
                    className="h-5 w-5 shrink-0 text-[#7184D6] transition-colors duration-250 group-hover:text-[#000000]"
                    aria-hidden="true"
                  />
                  <span>
                    {lang === 'ar' ? 'احجز موعدك الآن' : 'Book Your Appointment'}
                  </span>
                  <DirectionalArrow
                    className="h-5 w-5 shrink-0 text-[#7184D6] transition-[transform,color] duration-250 group-hover:translate-x-0.5 group-hover:text-[#000000] rtl:group-hover:-translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </a>

              <a
                href={CLINIC_INFO.mobileHref}
                className="group inline-flex h-11 items-center justify-center gap-2.5 border-b border-[#F7F8FC]/20 px-1 text-base font-medium text-[#F7F8FC] transition-colors duration-200 hover:border-[#7184D6] hover:text-[#7184D6] sm:justify-start sm:text-base"
              >
                <Phone className="h-5 w-5 text-[#7184D6]" aria-hidden="true" />
                <span dir="ltr" className="tabular-nums-data tracking-wide">
                  {CLINIC_INFO.mobileDisplay}
                </span>
              </a>
            </div>

            {/* Quiet Architectural Metadata Row */}
            <div className="reveal-up reveal-d5 mt-12 grid w-full max-w-xl grid-cols-1 gap-5 border-t border-[#F7F8FC]/10 pt-6 text-center sm:grid-cols-3 sm:gap-6 lg:mt-14 lg:text-start">
              <div className="flex items-center justify-center gap-2 sm:justify-start">
                <strong className="text-3xl font-extrabold leading-none text-accent">5</strong>
                <p className="text-xs font-bold leading-tight text-[#A1A7BB]">
                  {lang === 'ar' ? 'سنوات خبرة' : 'Years Experience'}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium tracking-wider text-[#7184D6] sm:text-sm">
                  {lang === 'ar' ? 'العنوان' : 'LOCATION'}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#A1A7BB] sm:text-base">
                  {CLINIC_INFO.address[lang]}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium tracking-wider text-[#7184D6] sm:text-sm">
                  {lang === 'ar' ? 'مواعيد العيادة' : 'CLINIC HOURS'}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#A1A7BB] sm:text-base">
                  {CLINIC_INFO.workingHoursShort[lang]}
                </p>
              </div>
            </div>
          </div>

          {/* Seamless Blended Original Doctor Portrait Over Visible Dental Clinic Backdrop */}
          {/* Seamless Blended Original Doctor Portrait Over Visible Dental Clinic Backdrop */}
          <div className="reveal-up reveal-d2 order-1 relative lg:order-2 lg:col-span-6">
            <div className="relative mx-auto w-full max-w-[660px] sm:max-w-[740px] lg:max-w-none">
              {/* Layer 1: Wide Deep Indigo Studio Halo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-x-20 -top-16 -bottom-4 z-0"
                style={{
                  background:
                    'radial-gradient(ellipse 68% 68% at 50% 45%, rgba(48, 60, 128, 0.56) 0%, rgba(34, 42, 92, 0.30) 42%, transparent 76%)',
                  filter: 'blur(68px)',
                }}
              />

              {/* Layer 2: Soft Luminous Periwinkle Core behind Neck & Shoulders */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-x-8 top-4 bottom-6 z-0"
                style={{
                  background:
                    'radial-gradient(ellipse 46% 48% at 50% 44%, rgba(125, 145, 230, 0.32) 0%, rgba(88, 108, 198, 0.16) 44%, transparent 72%)',
                  filter: 'blur(48px)',
                }}
              />

              {/* Doctor Portrait — Balanced Framing */}
              <div className="hero-portrait-mask relative z-10 flex h-[390px] w-full items-end justify-center overflow-hidden sm:h-[470px] lg:h-[calc(100svh-7rem)] lg:min-h-[630px] lg:max-h-[790px]">
                <img
                  src={CLINIC_IMAGES.doctorCutout}
                  alt={
                    lang === 'ar'
                      ? 'د. أيمن السيد - عيادة دنتال تاون'
                      : 'Dr. Ayman Elsayed — Dental Town Clinic'
                  }
                  fetchPriority="high"
                  className="hero-portrait-grade h-full w-auto max-w-full object-contain object-bottom"
                />
              
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Centered Icon Footer Rail */}
      <div
        id="hero-social-rail"
        className="reveal-up reveal-d5 relative z-20 border-t border-[#F7F8FC]/10 bg-[#101426]/95 py-3 backdrop-blur-md sm:py-4"
      >
        <nav
          aria-label={lang === 'ar' ? 'روابط التواصل السريع' : 'Quick contact links'}
          className="mx-auto flex max-w-7xl items-center justify-center gap-3 px-5 sm:gap-4 sm:px-6 lg:px-8"
        >
          {socialItems.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.id}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                aria-label={item.label}
                title={item.label}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#A1A7BB]/15 bg-[#101426]/75 text-[#A1A7BB] shadow-[0_8px_24px_-12px_rgba(0,0,0,0.8)] transition-[transform,border-color,color,background-color] duration-200 hover:-translate-y-0.5 hover:border-[#7184D6]/70 hover:bg-[#7184D6] hover:text-[#000000] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#7184D6] sm:h-12 sm:w-12"
              >
                <Icon className="h-5 w-5 sm:h-5.5 sm:w-5.5" aria-hidden="true" />
              </a>
            );
          })}
        </nav>
      </div>
    </section>
  );
}

export default Hero;