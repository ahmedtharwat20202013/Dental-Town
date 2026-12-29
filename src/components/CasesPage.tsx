import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BeforeAfter } from './BeforeAfter';

export function CasesPage() {
  const { lang, isRtl, navigateTo } = useApp();
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;

  return (
    <div className="bg-[#000000]">
      <section className="border-b border-[#232C5B]/60 bg-[#08090D] py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1 text-xs font-bold text-[#7184D6] transition-colors hover:bg-[#46569A]/20 hover:text-[#AAB6E8]"
          >
            <BackArrow className="h-4 w-4" aria-hidden="true" />
            <span>{lang === 'ar' ? 'العودة للرئيسية' : 'Back to Home'}</span>
          </button>

          <div className="mt-6 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#7184D6]">
              {lang === 'ar' ? 'نتائج حقيقية موثّقة' : 'Real Clinical Results'}
            </p>
            <h1 className="mt-3 text-3xl font-extrabold leading-tight text-[#F7F8FC] sm:text-4xl lg:text-5xl">
              {lang === 'ar' ? 'حالات' : 'Cases'}
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#A1A7BB] sm:text-base">
              {lang === 'ar'
                ? 'اسحب المؤشر يمينًا ويسارًا على أي حالة لمشاهدة الفرق الحقيقي قبل وبعد العلاج في عيادة دنتال تاون - د. أيمن السيد.'
                : 'Drag the slider left or right on any case to compare the real before and after results at Dental Town — Dr. Ayman Elsayed.'}
            </p>
          </div>
        </div>
      </section>

      <BeforeAfter standalone />
    </div>
  );
}

export default CasesPage;
