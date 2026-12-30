import { useApp } from '../context/AppContext';
import { BeforeAfter } from './BeforeAfter';
import { BookingSection } from './BookingSection';

export function CasesPage() {
  const { lang } = useApp();

  return (
    <div className="bg-[#000000]">
      {/* Hero Banner (Matches AboutPage Cutout Notch Style) */}
      <section className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 pt-0 pb-0">
        <div className="relative w-full overflow-hidden rounded-[1.25rem] bg-[#08090D] sm:h-[390px] sm:rounded-[1.75rem] md:h-[470px] lg:h-[550px] lg:rounded-[2rem]">
          <img
            src="/images/eeacc96c44.jpeg"
            alt={lang === 'ar' ? 'حالات عيادة دنتال تاون - د. أيمن السيد' : 'Cases — Dental Town — Dr. Ayman Elsayed'}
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
              {lang === 'ar' ? 'حالات' : 'Cases'}
            </h1>
          </div>
        </div>
      </section>

      <BeforeAfter standalone />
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

export default CasesPage;
