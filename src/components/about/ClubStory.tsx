
import { motion } from "motion/react";
import { ArrowLeft, ArrowUpLeft, Target, Trophy, Users } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "../../assets/images/hero.png";

const highlights = [
  {
    number: "01",
    title: "اكتشاف المواهب",
    description: "نساعد اللاعبين على اكتشاف قدراتهم وتطوير إمكانياتهم الرياضية.",
    icon: Target,
  },
  {
    number: "02",
    title: "تطوير المهارات",
    description: "نهتم بالتعلم والتدريب المستمر لبناء مستوى رياضي أفضل.",
    icon: Trophy,
  },
  {
    number: "03",
    title: "روح الفريق",
    description: "نزرع قيم التعاون والالتزام والثقة داخل البيئة الرياضية.",
    icon: Users,
  },
];

export default function ClubStory() {
  return (
    <section className="relative overflow-hidden bg-[#F1F3F5] py-24 text-[#17191D] lg:py-36">
      <div className="pointer-events-none absolute -left-40 top-20 h-[500px] w-[500px] rounded-full border border-[#17191D]/[0.06]" />

      <div className="relative mx-auto max-w-[1450px] px-5 lg:px-12">
        {/* Section heading */}
        <div className="mb-16 flex flex-col justify-between gap-6 lg:mb-24 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3 text-xs font-black tracking-[0.3em] text-[#F4512A]">
              <span className="h-[2px] w-10 bg-[#F4512A]" />
              ABOUT ALGRENTA
            </div>

            <h2 className="mt-7 text-5xl font-black leading-[1.35] sm:text-7xl lg:text-[90px]">
              أكثر من
              <br />
              <span className="text-[#F4512A]">مجرد رياضة.</span>
            </h2>
          </div>

          <p className="max-w-md text-base leading-9 text-[#17191D]/60 lg:pb-3 lg:text-lg">
            كل لاعب لديه قصة وطموح وبداية مختلفة.
            في ألجرينتا، نؤمن أن التجربة الرياضية الحقيقية
            تبدأ من تطوير الإنسان قبل تحقيق الإنجاز.
          </p>
        </div>

        {/* Main visual story */}
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="relative min-h-[420px] overflow-hidden bg-[#17191D] sm:min-h-[560px]"
          >
            <img
              src={heroImage}
              alt="ألجرينتا أكاديمي"
              className="absolute inset-0 h-full w-full object-cover transition duration-1000 hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#17191D] via-[#17191D]/10 to-transparent" />

            <div className="absolute right-7 top-7 border border-white/40 px-4 py-3 text-xs font-bold tracking-[0.2em] text-white">
              ALGRENTA / 001
            </div>

            <div className="absolute bottom-8 right-7 left-7 sm:bottom-12 sm:right-12">
              <span className="text-xs font-bold tracking-[0.3em] text-[#F4512A]">
                OUR STORY
              </span>

              <h3 className="mt-4 max-w-xl text-4xl font-black leading-[1.4] text-white sm:text-6xl">
                لكل بطل
                <br />
                <span className="text-[#F4512A]">بداية تستحق.</span>
              </h3>

              <p className="mt-5 max-w-lg text-sm leading-8 text-white/65 sm:text-base">
                نمنح الطموح مساحة للنمو، ونشجع كل لاعب
                على اكتشاف إمكانياته والسعي نحو الأفضل.
              </p>
            </div>

            <div className="absolute bottom-0 right-0 h-1.5 w-1/3 bg-[#F4512A]" />
          </motion.div>

          {/* Story content */}
          <div className="flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span className="text-xs font-black tracking-[0.3em] text-[#F4512A]">
                WHO WE ARE
              </span>

              <h3 className="mt-6 text-3xl font-black leading-[1.5] sm:text-5xl">
                نصنع بيئة تساعد
                <br />
                <span className="text-[#F4512A]">الطموح على النمو.</span>
              </h3>

              <p className="mt-7 text-base leading-9 text-[#17191D]/60 sm:text-lg">
                ألجرينتا أكاديمي مساحة رياضية تهتم باكتشاف
                المواهب وتنمية المهارات، من خلال التدريب
                المنظم والتشجيع على التعلم والتطور.
              </p>

              <p className="mt-4 text-base leading-9 text-[#17191D]/60 sm:text-lg">
                نؤمن أن الرياضة تساهم في بناء شخصية اللاعب،
                وتساعده على اكتساب الانضباط والثقة بالنفس
                والعمل بروح الفريق.
              </p>
            </motion.div>

            {/* Highlights */}
            <div className="mt-10 border-t border-[#17191D]/15">
              {highlights.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.number}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="group grid grid-cols-[48px_1fr_35px] items-center gap-4 border-b border-[#17191D]/15 py-5"
                  >
                    <span className="font-display text-2xl font-bold text-[#F4512A]">
                      {item.number}
                    </span>

                    <div>
                      <h4 className="text-lg font-black transition group-hover:text-[#F4512A]">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-sm leading-7 text-[#17191D]/50">
                        {item.description}
                      </p>
                    </div>

                    <Icon
                      size={23}
                      className="text-[#F4512A] transition group-hover:-translate-y-1"
                    />
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-7">
              <Link
                to="/about"
                className="group inline-flex items-center gap-4 bg-[#17191D] px-7 py-5 text-sm font-bold text-white transition hover:bg-[#F4512A]"
              >
                اكتشف قصتنا
                <ArrowLeft
                  size={19}
                  className="transition group-hover:-translate-x-2"
                />
              </Link>

              <Link
                to="/sports"
                className="inline-flex items-center gap-2 text-sm font-bold transition hover:text-[#F4512A]"
              >
                استكشف الألعاب الرياضية
                <ArrowUpLeft size={18} />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom statement */}
        <div className="mt-24 flex flex-col justify-between gap-5 border-t border-[#17191D]/15 pt-7 sm:flex-row sm:items-center">
          <span className="text-xs font-bold tracking-[0.25em] text-[#17191D]/40">
            ALGRENTA SPORTS ACADEMY
          </span>

          <p className="text-lg font-black sm:text-xl">
            <span className="text-[#F4512A]">DREAM.</span> TRAIN. ACHIEVE.
          </p>
        </div>
      </div>
    </section>
  );
}
