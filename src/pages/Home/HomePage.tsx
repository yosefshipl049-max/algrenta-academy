import { Link } from "react-router-dom";
import { ArrowLeft, Trophy, Users, Dumbbell } from "lucide-react";
import Hero from "../../components/home/Hero";

const features = [
  {
    number: "01",
    title: "تعدد الألعاب",
    description: "اكتشف مجموعة متنوعة من الرياضات والأنشطة.",
    icon: Trophy,
  },
  {
    number: "02",
    title: "تطوير المهارات",
    description: "برامج تدريبية تساعد على تطوير مستواك الرياضي.",
    icon: Dumbbell,
  },
  {
    number: "03",
    title: "روح الفريق",
    description: "تعلّم التعاون والانضباط والعمل الجماعي.",
    icon: Users,
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="bg-white px-6 py-24 lg:px-12">
        <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="font-bold text-brand-orange">
              ABOUT ALGRENTA
            </span>

            <h2 className="mt-5 text-4xl font-black leading-tight sm:text-5xl">
              الرياضة ليست مجرد لعبة.
              <span className="block text-brand-orange">
                إنها أسلوب حياة.
              </span>
            </h2>

            <p className="mt-6 max-w-xl leading-9 text-gray-500">
              في أكاديمية ألجرينتا، نؤمن أن لكل شخص موهبة تستحق الاكتشاف.
              هدفنا توفير بيئة رياضية تساعد اللاعبين على التعلم والتطور
              والاستمتاع بالرياضة.
            </p>

            <Link
              to="/about"
              className="mt-8 inline-flex items-center gap-3 font-bold text-brand-orange transition hover:gap-5"
            >
              اكتشف قصتنا
              <ArrowLeft size={18} />
            </Link>
          </div>

          <div className="relative min-h-[350px] overflow-hidden bg-brand-dark p-8 text-white sm:p-12">
            <div className="absolute -left-16 -top-16 h-64 w-64 rounded-full border-[35px] border-brand-orange/20" />

            <div className="relative z-10 flex h-full min-h-[270px] flex-col justify-end">
              <span className="text-sm font-bold tracking-widest text-brand-orange">
                YOUR JOURNEY STARTS HERE
              </span>
              <h3 className="mt-4 text-4xl font-black sm:text-5xl">
                كن جزءًا من
                <br />
                مجتمعنا الرياضي.
              </h3>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-brand-gray px-6 py-24 lg:px-12">
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
            <div>
              <span className="font-bold text-brand-orange">
                WHY ALGRENTA
              </span>
              <h2 className="mt-3 text-4xl font-black">
                لماذا تختار ألجرينتا؟
              </h2>
            </div>

            <Link
              to="/about"
              className="flex items-center gap-2 font-bold text-brand-orange"
            >
              المزيد عنا
              <ArrowLeft size={18} />
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.number}
                  className="group border border-gray-200 bg-white p-8 transition duration-300 hover:-translate-y-2 hover:border-brand-orange"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-4xl font-bold text-gray-200 transition group-hover:text-brand-orange">
                      {feature.number}
                    </span>
                    <Icon
                      size={30}
                      className="text-brand-orange"
                    />
                  </div>

                  <h3 className="mt-8 text-xl font-extrabold">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-8 text-gray-500">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-brand-orange px-6 py-16 text-white lg:px-12">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-8">
          <div>
            <h2 className="text-3xl font-black sm:text-4xl">
              مستعد تبدأ رحلتك؟
            </h2>
            <p className="mt-3 text-white/80">
              خطوتك الأولى نحو تجربة رياضية جديدة تبدأ هنا.
            </p>
          </div>

          <Link
            to="/register"
            className="flex items-center gap-3 bg-brand-dark px-7 py-4 font-bold transition hover:bg-white hover:text-brand-dark"
          >
            سجّل الآن
            <ArrowLeft size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}