import { useApp } from '../context/AppContext';
import { CLINIC_IMAGES } from '../data/imageManifest';
import { DoctorWordmark } from './DoctorWordmark';

export function AboutPage() {
  const { lang, navigateTo } = useApp();

  const doctorBio = {
    ar: {
      name: 'دكتور أيمن السيد',
      title: 'طبيب أسنان – خبرة واهتمام بابتسامتك',
      paragraphs: [
        'يؤمن د. أيمن السيد بأن العناية بالأسنان لا تقتصر على العلاج فقط، بل تبدأ بالاهتمام براحة المريض وفهم احتياجاته وتقديم الرعاية المناسبة له.',
        'يحرص على توفير تجربة علاجية تجمع بين الدقة الطبية والاهتمام بأدق التفاصيل، مع التركيز على راحة المريض ومساعدته في الوصول إلى ابتسامة صحية وجميلة، في بيئة طبية مريحة واحترافية.',
        'ابتسامتك تستحق عناية خاصة.',
      ],
    },
    en: {
      name: 'Dr. Ayman Elsayed',
      title: 'Dentist – Dedicated to Your Smile',
      paragraphs: [
        'Dr. Ayman Elsayed believes that dental care goes beyond treatment. It begins with understanding each patient\'s needs, ensuring their comfort, and providing personalized care.',
        'He is committed to delivering a professional dental experience built on clinical precision, attention to detail, and a patient-centered approach, helping every patient achieve a healthier and more confident smile in a welcoming and comfortable environment.',
        'Your smile deserves exceptional care.',
      ],
    },
  };

  const missionVision = {
    ar: {
      vision: {
        heading: 'رؤيتنا',
        text: 'نحو ابتسامة صحية تدوم بثقة. نسعى إلى أن نكون وجهة موثوقة في طب الأسنان، من خلال تقديم رعاية طبية تهتم بصحة الفم والأسنان، وتضع راحة المريض واحتياجاته في مقدمة أولوياتها.',
      },
      mission: {
        heading: 'رسالتنا',
        text: 'رعاية متكاملة تبدأ بالاهتمام بك. نلتزم بتقديم تجربة علاجية قائمة على الدقة والاهتمام بالتفاصيل، وفهم احتياجات كل مريض، مع الحرص على توفير بيئة مريحة ورعاية طبية تليق بثقته.',
      },
    },
    en: {
      vision: {
        heading: 'Our Vision',
        text: 'Creating healthier smiles that last. Our vision is to become a trusted destination for dental care by providing quality treatment that prioritizes oral health, patient comfort, and individual needs.',
      },
      mission: {
        heading: 'Our Mission',
        text: 'Comprehensive care that begins with you. We are committed to delivering a thoughtful dental experience built on clinical precision, attention to detail, and an understanding of every patient\'s needs, while maintaining a welcoming and comfortable environment.',
      },
    },
  };

  const bio = doctorBio[lang];
  const mv = missionVision[lang];

  return (
    <div className="bg-transparent text-[#F7F8FC]">
      {/* Hero Section */}
      <section className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 pt-0 pb-0 sm:pb-0 lg:pb-0">
        <div className="relative w-full overflow-hidden rounded-[1.25rem] bg-[#08090D] sm:h-[390px] sm:rounded-[1.75rem] md:h-[470px] lg:h-[550px] lg:rounded-[2rem]">
          <img
            src={CLINIC_IMAGES.banners[0]}
            alt={lang === 'ar' ? 'عيادة دنتال تاون - د. أيمن السيد' : 'Dental Town — Dr. Ayman Elsayed'}
            className="block h-auto w-full brightness-[0.82] contrast-[1.06] saturate-[0.78] sm:h-full sm:object-cover"
            style={{ objectPosition: 'center 0%' }}
          />

          {/* Subtle dark vignette to blend the banner into the dark site theme */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#000000]/55 via-transparent to-[#000000]/25"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[#000000]/20"
          />

          {/* Bottom cutout notch - LTR: left, RTL: right */}
          <div
            className={`absolute bottom-0 ${lang === 'ar' ? 'right-0 rounded-tl-[1.25rem] sm:rounded-tl-[2rem]' : 'left-0 rounded-tr-[1.25rem] sm:rounded-tr-[2rem]'} bg-[#000000] px-5 pt-3.5 pb-2.5 sm:pb-4 sm:px-6 sm:pt-5 lg:pb-5 lg:px-8 lg:pt-6`}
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

            <h1 className={`text-3xl font-extrabold leading-none text-[#7184D6] sm:text-4xl lg:text-[2.85rem] ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
              {lang === 'ar' ? 'من نحن' : 'About Us'}
            </h1>
          </div>
        </div>
      </section>

      {/* Doctor Bio Section */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
        <div className="grid items-center gap-8 sm:grid-cols-2">
          {/* Image - ALWAYS on the right (order-2) */}
          <div
            className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.5rem] border border-[#232C5B] bg-gradient-to-b from-[#101426] via-[#101426]/60 to-[#000000] order-2"
          >
            <img
              src={CLINIC_IMAGES.doctorPortrait}
              alt={lang === 'ar' ? 'د. أيمن السيد' : 'Dr. Ayman Elsayed'}
              className="block h-full w-full object-contain object-bottom pt-4"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#000000]/60 via-transparent to-transparent"
            />
          </div>

          {/* Text content - ALWAYS on the left (order-1) */}
          <div
            className={`flex flex-col justify-center gap-6 ${lang === 'ar' ? 'text-right' : 'text-left'} order-1`}
          >
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#7184D6]">
              {lang === 'ar' ? 'تعرف على الطبيب' : 'Meet the Doctor'}
            </p>
            <h2 className={`font-semibold leading-[1.15] tracking-tight text-[#F7F8FC] ${lang === 'ar' ? 'w-full' : 'text-3xl sm:text-4xl lg:text-5xl'}`}>
              {lang === 'ar' ? (
                <>
                  <span className="sr-only">دكتور أيمن السيد</span>
                  <span className="mx-auto inline-flex w-fit max-w-full flex-col items-center lg:mx-0 lg:items-start">
                    <span className="relative z-10 text-[2.15rem] font-bold leading-none tracking-wide text-[#7184D6] sm:text-[2.75rem] lg:text-[3.15rem] xl:text-[3.45rem]">
                      دكتور
                    </span>
                    <DoctorWordmark
                      lang={lang}
                      src={CLINIC_IMAGES.doctorCalligraphy}
                      imgClassName="mt-2 h-auto w-[290px] max-w-full object-contain sm:mt-2.5 sm:w-[380px] lg:w-[440px] xl:w-[480px]"
                      textClassName="mt-2 block text-[2.4rem] font-extrabold leading-[1.1] tracking-tight text-[#F7F8FC] sm:mt-2.5 sm:text-[3.2rem] lg:text-[3.75rem]"
                    />
                  </span>
                </>
              ) : (
                <>
                  <span className="block whitespace-nowrap text-3xl font-extrabold leading-[1.1] sm:text-4xl lg:text-5xl">
                    Dr. Ayman Elsayed
                  </span>
                </>
              )}
            </h2>
            <p className="text-base font-medium text-[#F7F8FC]/80 sm:text-lg">
              {bio.title}
            </p>
            <div className="space-y-5 text-[#F7F8FC]/70 leading-[1.85] sm:text-lg">
              {bio.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-32 border-t border-white/10">
        <div className="grid gap-8 sm:grid-cols-2 items-center">
          {/* Single Image - Both RTL & LTR: left (order-1) */}
          <div
            className="relative w-full overflow-hidden rounded-[1.5rem] bg-[#101426] order-1"
          >
            <img
              src="/images/room.jpeg"
              alt={`${mv.vision.heading} & ${mv.mission.heading}`}
              className="block w-full h-auto"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#000000]/60 via-transparent to-transparent"
            />
          </div>

          {/* Stacked Text Content - Both RTL & LTR: right (order-2) */}
          <div
            className={`flex flex-col justify-center gap-8 ${lang === 'ar' ? 'text-right' : 'text-left'} order-2`}
          >
            {/* Vision */}
            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#7184D6]">
                {lang === 'ar' ? 'رؤية' : 'Vision'}
              </p>
              <h3 className="text-2xl font-extrabold leading-[1.2] text-[#F7F8FC] sm:text-3xl">{mv.vision.heading}</h3>
              <p className="text-[#F7F8FC]/70 leading-[1.85] sm:text-lg">{mv.vision.text}</p>
            </div>

            {/* Divider */}
            <div className="w-24 h-px bg-gradient-to-r from-transparent via-[#7184D6]/60 to-transparent" />

            {/* Mission */}
            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#7184D6]">
                {lang === 'ar' ? 'رسالة' : 'Mission'}
              </p>
              <h3 className="text-2xl font-extrabold leading-[1.2] text-[#F7F8FC] sm:text-3xl">{mv.mission.heading}</h3>
              <p className="text-[#F7F8FC]/70 leading-[1.85] sm:text-lg">{mv.mission.text}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Medical Team Split Showcase */}
      <section className="mx-auto w-full max-w-[1520px] px-4 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-24 border-t border-white/10">
        <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-12">
          {/* Team Photo Card — Full original photo, zero cropping, no background gap */}
          <div className="overflow-hidden rounded-[1.75rem] lg:col-span-8">
            <img
              src="/images/teem.jpeg"
              alt={
                lang === 'ar'
                  ? 'الفريق الطبي لعيادة دنتال تاون - د. أيمن السيد'
                  : 'Dental Town — Dr. Ayman Elsayed Medical Team'
              }
              loading="lazy"
              className="block h-auto w-full"
            />
          </div>

          {/* Subtle Gradient Brand Welcome Card */}
          <div
            className={`flex flex-col justify-center self-stretch rounded-[1.75rem] bg-gradient-to-br from-[#5263AB] via-[#46569A] to-[#394783] p-7 sm:p-9 lg:col-span-4 lg:p-9 ${
              lang === 'ar' ? 'text-right' : 'text-left'
            }`}
          >
            <p className="text-sm font-medium text-[#DCE2FA]/90 sm:text-base">
              {lang === 'ar' ? 'مرحبًا بكم في مركزنا' : 'Welcome to Our Center'}
            </p>

            <h3 className="mt-3 text-2xl font-extrabold leading-[1.3] text-[#F7F8FC] sm:text-3xl lg:text-[2rem]">
              {lang === 'ar' ? (
                <>
                  نهتم بابتسامتك كما
                  <br />
                  لو كانت ابتسامتنا
                </>
              ) : (
                <>
                  We Care for Your Smile
                  <br />
                  As If It Were Our Own
                </>
              )}
            </h3>

            <p className="mt-4 text-base leading-[1.8] text-[#F7F8FC]/90 sm:text-lg">
              {lang === 'ar'
                ? 'فريقنا الطبي يتطلع دائمًا لخدمتك ورعاية ابتسامتك. نحن ندرك تمامًا العلاقة الوثيقة بين صحة الفم وصحتك العامة وثقتك بنفسك ومظهرك، لذلك نحرص على خلق بيئة ودية ومريحة لتشعر بالاطمئنان في كل زيارة.'
                : 'Our medical team is dedicated to caring for your smile. We understand the close connection between oral health, overall wellbeing, and confidence—so we create a warm, reassuring environment at every visit.'}
            </p>

            <div className="mt-7">
              <button
                type="button"
                onClick={() => navigateTo('home', '#contact')}
                className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-white/45 px-7 py-3 text-sm font-semibold text-[#F7F8FC] transition-colors duration-200 hover:border-white hover:bg-white hover:text-[#08090D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-base"
              >
                {lang === 'ar' ? 'تواصل معنا' : 'Contact Us'}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}