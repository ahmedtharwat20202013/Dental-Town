import {
  ArrowLeft,
  ArrowRight,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BookingSection } from './BookingSection';
import {
  CLINIC_INFO,
  SERVICES,
} from '../data/clinicData';
import { getServiceImage } from '../data/imageManifest';

export function ServicesPage() {
  const { lang, isRtl, selectServiceAndBook } = useApp();

  const DirectionalArrow = isRtl ? ArrowLeft : ArrowRight;

  return (
    <div className="bg-[#000000]">
      {/* Hero Banner (Matches AboutPage Cutout Notch Style) */}
      <section className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 pt-0 pb-0">
        <div className="relative w-full overflow-hidden rounded-[1.25rem] bg-[#08090D] sm:h-[390px] sm:rounded-[1.75rem] md:h-[470px] lg:h-[550px] lg:rounded-[2rem]">
          <img
            src="/images/eeacc96c44.jpeg"
            alt={lang === 'ar' ? 'خدمات عيادة دنتال تاون - د. أيمن السيد' : 'Services — Dental Town — Dr. Ayman Elsayed'}
            className="block h-auto w-full brightness-[0.86] contrast-[1.04] sm:h-full sm:object-cover sm:object-[center_30%]"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#000000]/55 via-transparent to-[#000000]/20"
          />

          <div
            className={`absolute bottom-0 ${
              lang === 'ar'
                ? 'right-0 rounded-tl-[1.25rem] sm:rounded-tl-[2rem]'
                : 'left-0 rounded-tr-[1.25rem] sm:rounded-tr-[2rem]'
            } min-w-[136px] bg-[#000000] px-6 pt-3.5 pb-2.5 text-center sm:min-w-[170px] sm:pb-4 sm:px-7 sm:pt-5 lg:pb-5 lg:px-8 lg:pt-6`}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className={`pointer-events-none absolute -top-5 ${lang === 'ar' ? 'right-0' : 'left-0'} h-5 w-5 fill-[#000000] ${lang === 'ar' ? '' : '-rotate-90'}`}
            >
              <path d="M0 0v24h24C10.745 24 0 13.255 0 0Z" />
            </svg>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className={`pointer-events-none absolute bottom-0 ${lang === 'ar' ? '-left-5 rotate-90' : '-right-5'} h-5 w-5 fill-[#000000]`}
            >
              <path d="M0 0v24h24C10.745 24 0 13.255 0 0Z" />
            </svg>

            <h1 className="text-3xl font-extrabold leading-none text-[#7184D6] sm:text-4xl lg:text-[2.85rem]">
              {lang === 'ar' ? 'الخدمات' : 'Services'}
            </h1>
          </div>
        </div>
      </section>

      {/* Full Services Grid */}
      <section className="py-10 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {SERVICES.map((service) => {
              const imageSrc = getServiceImage(service.imageKey);

              return (
                <article
                  key={service.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => selectServiceAndBook(service.id)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      selectServiceAndBook(service.id);
                    }
                  }}
                  aria-label={`${service.title[lang]} — ${lang === 'ar' ? 'احجز هذه الخدمة' : 'Book this service'}`}
                  className="group relative flex aspect-[4/3] flex-col justify-between overflow-hidden rounded-2xl border border-[#232C5B] bg-[#101426] p-5 transition-[border-color,box-shadow] duration-300 hover:border-[#7184D6]/70 hover:shadow-[0_22px_44px_-16px_rgba(0,0,0,0.65)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7184D6] sm:aspect-[4/5] sm:rounded-3xl sm:p-8"
                >
                  <img
                    src={imageSrc}
                    alt={`${service.title[lang]} — ${CLINIC_INFO.clinicName[lang]}`}
                    draggable={false}
                    loading="lazy"
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.05]"
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#000000]/88 via-[#101426]/45 to-[#000000]/94 transition-opacity duration-500 group-hover:opacity-95"
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[#232C5B]/0 transition-colors duration-500 group-hover:bg-[#232C5B]/45"
                  />

                  <div className="relative z-10 text-center">
                    <h2 className="text-lg font-extrabold leading-tight text-[#F7F8FC] transition-colors duration-200 group-hover:text-[#7184D6] sm:text-2xl">
                      {service.title[lang]}
                    </h2>
                  </div>

                  <div className="relative z-10 mt-auto pt-4 text-center sm:pt-8">
                    <p className="mx-auto max-w-[19rem] text-xs font-medium leading-[1.7] text-[#F7F8FC]/90 sm:text-sm sm:leading-[1.75]">
                      {service.shortDesc[lang]}
                    </p>

                    <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#7184D6] opacity-85 transition-opacity duration-200 group-hover:opacity-100 sm:mt-4">
                      <span>
                        {lang === 'ar' ? 'احجز هذه الخدمة' : 'Book This Service'}
                      </span>
                      <DirectionalArrow
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </article>
              );
            })}
          </div>

        </div>
      </section>

      <BookingSection
        showDoctorCard
        heading={{
          ar: 'احجز استشارتك أونلاين',
          en: 'Book Your Consultation Online',
        }}
      />
    </div>
  );
}

export default ServicesPage;
