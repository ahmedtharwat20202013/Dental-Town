import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function GeneralAnesthesia() {
  const { lang, isRtl, navigateTo } = useApp();
  const ForwardArrow = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section
      id="general-anesthesia"
      aria-labelledby="general-anesthesia-heading"
      className="border-t border-white/[0.06] bg-[#000000] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1520px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
          {/* Editorial Brand Card (matches AboutPage Team Card) */}
          <div
            className={`flex flex-col justify-center rounded-[1.75rem] border border-[#7184D6]/25 bg-gradient-to-br from-[#5263AB]/80 via-[#46569A]/75 to-[#394783]/80 p-8 backdrop-blur-sm sm:p-10 lg:col-span-5 lg:p-12 xl:p-14 ${
              lang === 'ar' ? 'text-right' : 'text-left'
            }`}
          >
            <p className="text-sm font-medium text-[#DCE2FA]/90">
              {lang === 'ar' ? 'عمليات التخدير الكلي' : 'General Anesthesia'}
            </p>

            <h2
              id="general-anesthesia-heading"
              className="mt-3 text-2xl font-extrabold leading-[1.3] text-[#F7F8FC] sm:text-3xl lg:text-[2.25rem]"
            >
              {lang === 'ar'
                ? 'عايز تنام وتصحى تلاقي أسنانك خلصت؟'
                : 'Want to Sleep Through Your Visit and Wake Up With Your Teeth Done?'}
            </h2>

            <p className="mt-5 text-sm leading-[1.85] text-[#F7F8FC]/85 sm:text-base">
              {lang === 'ar'
                ? 'مع التخدير الكلي ننجز كل علاجات أسنانك أو أسنان طفلك في جلسة واحدة هادئة بدون أي ألم أو توتر، داخل مستشفى مجهز بالكامل وتحت إشراف استشاري تخدير متخصص.'
                : 'With general anesthesia, we complete your or your child’s dental treatment in one calm, pain-free session inside a fully equipped hospital supervised by a dedicated anesthesia consultant.'}
            </p>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => navigateTo('anesthesia')}
                className="group inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-xl border border-white/45 px-7 py-3 text-sm font-semibold text-[#F7F8FC] transition-colors duration-200 hover:border-white hover:bg-white hover:text-[#08090D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>
                  {lang === 'ar'
                    ? 'اعرف أكتر عن التخدير الكلي'
                    : 'Learn More About General Anesthesia'}
                </span>
                <ForwardArrow
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>

          {/* Feature Photo Card — Full original photo, zero cropping */}
          <div className="overflow-hidden rounded-[1.75rem] bg-[#08090D] lg:col-span-7">
            <img
              src="/images/1.jpg"
              alt={
                lang === 'ar'
                  ? 'علاج الأسنان تحت التخدير الكلي في عيادة دنتال تاون'
                  : 'Dental treatment under general anesthesia at Dental Town'
              }
              loading="lazy"
              decoding="async"
              className="block h-full w-full object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default GeneralAnesthesia;
