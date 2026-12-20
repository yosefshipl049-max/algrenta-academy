
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpLeft,
  Trophy,
  Users,
  Dumbbell,
} from "lucide-react";
import { motion } from "motion/react";

import Hero from "../../components/home/Hero";
import heroImage from "../../assets/images/hero.png";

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

const values = [
  {
    number: "01",
    title: "نكتشف",
    description: "نساعد كل لاعب على اكتشاف قدراته ومواهبه.",
  },
  {
    number: "02",
    title: "نطوّر",
    description: "نؤمن بالتدريب المستمر والتعلم خطوة بخطوة.",
  },
  {
    number: "03",
    title: "نصنع الفرق",
    description: "نعزز الثقة والانضباط وروح المنافسة.",
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* ABOUT ALGRENTA */}
      <section className="relative overflow-hidden bg-[#F3F3F1] py-24 text-[#17191D] lg:py-32">
        <div className="mx-auto max-w-[1500px] px-5 lg:px-12">

          {/* Section Heading */}
          <div className="mb-16 grid gap-8 lg:grid-cols-2 lg:items-end lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span className="inline-flex items-center gap-3 text-xs font-black tracking-[0.25em] text-brand-orange">
                <span className="h-[2px] w-9 bg-brand-orange" />
                ABOUT ALGRENTA
              </span>

              <h2 className="mt-7 text-5xl font-black leading-[1.35] sm:text-7xl lg:text-[90px]">
                نؤمن
                <br />
                <span className="text-brand-orange">بالموهبة.</span>
                <br />
                ونصنع الفرصة.
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="lg:pb-5"
            >
              <span className="font-display text-sm font-bold tracking-[0.25em] text-black/30">
                THE BEGINNING OF SOMETHING GREAT
              </span>

              <p className="mt-6 max-w-lg text-base leading-10 text-black/60 sm:text-lg">
                كل لاعب لديه قصة، وكل موهبة تستحق أن تحصل على
                فرصتها. في أكاديمية ألجرينتا، نعمل على توفير
                بيئة رياضية تساعد اللاعبين على اكتشاف قدراتهم،
                وتطوير مهاراتهم، والاستمتاع برحلة مليئة بالتحدي
                والإنجاز.
              </p>

              <Link
                to="/about"
                className="group mt-8 inline-flex items-center gap-4 border-b-2 border-brand-orange pb-3 text-sm font-black transition-all hover:gap-7"
              >
                تعرف على ألجرينتا
                <ArrowLeft
                  size={19}
                  className="text-brand-orange transition group-hover:-translate-x-2"
                />
              </Link>
            </motion.div>
          </div>

          {/* Main Visual */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="grid min-h-[450px] overflow-hidden bg-[#202328] lg:min-h-[590px] lg:grid-cols-[1.5fr_0.5fr]">

              <div className="group relative min-h-[350px] overflow-hidden lg:min-h-[590px]">
                <img
                  src={heroImage}
                  alt="أكاديمية ألجرينتا الرياضية"
                  className="absolute inset-0 h-full w-full object-cover transition duration-1000 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                <div className="absolute bottom-8 right-7 sm:bottom-12 sm:right-12">
                  <span className="text-xs font-bold tracking-[0.25em] text-brand-orange">
                    MORE THAN A GAME
                  </span>

                  <h3 className="mt-4 text-4xl font-black leading-tight text-white sm:text-6xl">
                    شغف يتحول
                    <br />
                    إلى إنجاز.
                  </h3>
                </div>
              </div>

              <div className="relative flex flex-col justify-between bg-brand-orange p-8 text-white sm:p-12 lg:p-10">
                <span className="font-display text-sm font-bold tracking-[0.25em] text-white/60">
                  OUR PHILOSOPHY
                </span>

                <div className="py-10 lg:py-0">
                  <span className="font-display text-7xl font-bold leading-none text-white/20 sm:text-8xl">
                    A.
                  </span>

                  <h3 className="mt-5 text-3xl font-black leading-relaxed sm:text-4xl">
                    كل خطوة
                    <br />
                    تصنع لاعبًا
                    <br />
                    أفضل.
                  </h3>

                  <p className="mt-5 text-sm leading-8 text-white/80">
                    البداية الصحيحة تصنع رحلة مختلفة،
                    والتطور الحقيقي يبدأ بالإصرار.
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-white/25 pt-5">
                  <span className="text-xs font-bold tracking-widest">
                    ALGRENTA ACADEMY
                  </span>
                  <ArrowUpLeft size={24} />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Identity */}
          <div className="mt-20 grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <motion.div
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span className="text-xs font-black tracking-[0.25em] text-brand-orange">
                WHO WE ARE
              </span>

              <h3 className="mt-5 text-4xl font-black leading-[1.4] sm:text-5xl">
                مكان يجمع
                <br />
                <span className="text-brand-orange">الشغف والطموح.</span>
              </h3>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <p className="text-base leading-10 text-black/60 sm:text-lg">
                ألجرينتا أكاديمي مساحة رياضية تهتم باكتشاف
                المواهب وتنمية المهارات، من خلال التدريب المنظم
                وخلق بيئة تشجع اللاعبين على التعلم والتطور.
              </p>

              <p className="mt-5 text-base leading-10 text-black/60 sm:text-lg">
                نرى أن الرياضة فرصة لبناء شخصية اللاعب،
                وتعزيز ثقته بنفسه، وتعليمه قيمة الالتزام
                والعمل الجماعي، إلى جانب تطوير مستواه الرياضي.
              </p>
            </motion.div>
          </div>

          {/* Values */}
          <div className="mt-20 grid border-y border-black/15 md:grid-cols-3">
            {values.map((value, index) => (
              <motion.div
                key={value.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                className="group border-b border-black/15 py-9 md:border-b-0 md:border-l md:px-8 md:first:pr-0 md:last:border-l-0"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-5xl font-bold text-brand-orange/40 transition group-hover:text-brand-orange">
                    {value.number}
                  </span>

                  <ArrowUpLeft
                    size={22}
                    className="text-black/25 transition group-hover:-translate-y-1 group-hover:text-brand-orange"
                  />
                </div>

                <h4 className="mt-7 text-2xl font-black">
                  {value.title}
                </h4>

                <p className="mt-3 max-w-xs text-sm leading-8 text-black/50">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Bottom Statement */}
          <div className="mt-12 flex flex-wrap items-center justify-between gap-5">
            <span className="text-xs font-bold tracking-[0.2em] text-black/35">
              ALGRENTA SPORTS ACADEMY
            </span>

            <p className="font-display text-xl font-bold tracking-wider">
              <span className="text-brand-orange">DREAM.</span>{" "}
              TRAIN. ACHIEVE.
            </p>
          </div>
        </div>
      </section>

      {/* WHY ALGRENTA */}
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
                    <Icon size={30} className="text-brand-orange" />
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

      {/* CTA */}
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
