
import { motion } from "motion/react";
import {
  ArrowLeft,
  ArrowUpLeft,
  Target,
  Trophy,
  Users,
  Zap,
} from "lucide-react";

import heroImage from "../../assets/images/hero.png";

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0 },
};

const principles = [
  {
    number: "01",
    title: "الشغف",
    english: "PASSION",
    description:
      "نؤمن أن الشغف هو البداية الحقيقية لكل إنجاز رياضي، وهو الدافع للاستمرار والتطور.",
    icon: Zap,
  },
  {
    number: "02",
    title: "الانضباط",
    english: "DISCIPLINE",
    description:
      "نبني بيئة تعتمد على الالتزام والعمل المستمر واحترام قواعد الرياضة.",
    icon: Target,
  },
  {
    number: "03",
    title: "روح الفريق",
    english: "TEAM SPIRIT",
    description:
      "نؤمن أن النجاح الحقيقي لا يتحقق بشكل فردي فقط، بل بالتعاون والعمل الجماعي.",
    icon: Users,
  },
];

export default function AboutPage() {
  return (
    <main className="overflow-hidden bg-white text-[#17191D]">
      {/* HERO */}
      <section className="relative flex min-h-[780px] items-center overflow-hidden bg-[#17191D] px-5 pb-20 pt-36 text-white lg:min-h-[850px] lg:px-12">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="ALGRENTA Academy"
            className="h-full w-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-[#17191D]/40 via-[#17191D]/85 to-[#17191D]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#17191D] via-transparent to-[#17191D]/40" />
        </div>

        <div className="absolute -left-20 top-40 h-[500px] w-[500px] rounded-full border border-white/[0.06]" />
        <div className="absolute -left-5 top-56 h-[350px] w-[350px] rounded-full border border-white/[0.06]" />

        <div className="relative mx-auto grid w-full max-w-[1450px] items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.15 },
              },
            }}
          >
            <motion.div variants={fadeUp} transition={{ duration: 0.7 }}>
              <span className="flex items-center gap-3 text-xs font-bold tracking-[0.35em] text-[#F4512A]">
                <span className="h-[2px] w-12 bg-[#F4512A]" />
                ABOUT ALGRENTA
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              transition={{ duration: 0.8 }}
              className="mt-9 text-5xl font-black leading-[1.3] sm:text-7xl lg:text-[92px]"
            >
              نصنع
              <br />
              <span className="text-[#F4512A]">الأبطال.</span>
              <br />
              ونصنع المستقبل
            </motion.h1>

            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.8 }}
              className="mt-8 max-w-xl text-base leading-9 text-white/55 sm:text-lg"
            >
              الرياضة ليست مجرد منافسة، بل رحلة من الطموح والتحدي
              والانضباط. في ألجرينتا، نؤمن أن كل بداية تحمل فرصة
              لصناعة إنجاز جديد.
            </motion.p>

            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.8 }}
              className="mt-10 flex flex-wrap items-center gap-6"
            >
              <a
                href="/algrenta-academy/sports"
                className="group flex items-center gap-5 bg-[#F4512A] px-8 py-5 font-bold transition hover:bg-white hover:text-[#17191D]"
              >
                اكتشف الأكاديمية
                <ArrowLeft
                  size={19}
                  className="transition group-hover:-translate-x-2"
                />
              </a>

              <span className="text-xs tracking-[0.2em] text-white/35">
                MORE THAN ACADEMY
              </span>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94, x: -30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="relative mx-auto hidden w-full max-w-[490px] lg:block"
          >
            <div className="absolute -right-5 -top-5 h-full w-full border border-[#F4512A]/50" />

            <div className="relative aspect-[4/5] overflow-hidden bg-[#292C31]">
              <img
                src={heroImage}
                alt="ألجرينتا أكاديمي"
                className="h-full w-full object-cover grayscale transition duration-700 hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

              <div className="absolute bottom-8 right-8">
                <span className="text-xs font-bold tracking-[0.3em] text-[#F4512A]">
                  ALGRENTA
                </span>
                <p className="mt-2 text-3xl font-black text-white">
                  THE NEXT LEVEL
                </p>
              </div>

              <div className="absolute left-7 top-7 border border-white/30 px-4 py-3 text-xs tracking-widest text-white">
                EST. / ACADEMY
              </div>
            </div>

            <span className="absolute -left-12 bottom-16 -rotate-90 text-xs tracking-[0.4em] text-white/40">
              PERFORMANCE • PASSION • FUTURE
            </span>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 flex w-full items-center justify-between border-t border-white/10 px-6 py-5 text-[10px] tracking-[0.25em] text-white/35 lg:px-12">
          <span>ALGRENTA SPORTS ACADEMY</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </section>

      {/* STORY */}
      <section className="px-5 py-24 lg:px-12 lg:py-36">
        <div className="mx-auto grid max-w-[1450px] items-center gap-16 lg:grid-cols-2">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[5/4] overflow-hidden bg-[#17191D]">
              <img
                src={heroImage}
                alt="رحلة ألجرينتا الرياضية"
                className="h-full w-full object-cover transition duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <span className="absolute bottom-7 right-7 text-sm font-bold tracking-widest text-white">
                OUR STORY / 001
              </span>
            </div>

            <div className="absolute -bottom-7 -left-5 hidden h-36 w-36 bg-[#F4512A] p-5 text-white sm:block">
              <Trophy size={35} />
              <p className="mt-3 text-sm font-black">DREAM BIG</p>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.15 } },
            }}
          >
            <motion.span
              variants={fadeUp}
              className="text-xs font-black tracking-[0.3em] text-[#F4512A]"
            >
              WHO WE ARE
            </motion.span>

            <motion.h2
              variants={fadeUp}
              className="mt-6 text-4xl font-black leading-[1.4] sm:text-6xl"
            >
              بداية كل بطل
              <br />
              <span className="text-[#F4512A]">لها حكاية.</span>
            </motion.h2>

            <motion.div
              variants={fadeUp}
              className="my-8 h-1 w-20 bg-[#F4512A]"
            />

            <motion.p
              variants={fadeUp}
              className="text-lg leading-10 text-gray-500"
            >
              ألجرينتا أكاديمي هي مساحة رياضية تهدف إلى اكتشاف
              المواهب وتنمية القدرات، من خلال التدريب المنظم
              وتوفير بيئة تشجع على التعلم والتطور.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="mt-5 text-lg leading-10 text-gray-500"
            >
              نعمل على جعل التجربة الرياضية أكثر من مجرد تمرين؛
              نريدها رحلة يتعلم فيها اللاعب الالتزام والثقة
              بالنفس والعمل الجماعي.
            </motion.p>

            <motion.a
              variants={fadeUp}
              href="/algrenta-academy/contact"
              className="mt-9 inline-flex items-center gap-3 border-b-2 border-[#F4512A] pb-3 font-bold transition hover:gap-6"
            >
              تواصل معنا
              <ArrowUpLeft size={20} className="text-[#F4512A]" />
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* DARK PHILOSOPHY */}
      <section className="relative overflow-hidden bg-[#17191D] px-5 py-24 text-white lg:px-12 lg:py-32">
        <div className="absolute -left-48 top-0 h-[500px] w-[500px] rounded-full border border-white/[0.04]" />

        <div className="relative mx-auto max-w-[1450px]">
          <div className="mb-16 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <span className="text-xs font-bold tracking-[0.3em] text-[#F4512A]">
                OUR PHILOSOPHY
              </span>
              <h2 className="mt-5 text-4xl font-black sm:text-6xl">
                المبادئ التي
                <br />
                <span className="text-[#F4512A]">تقود رحلتنا.</span>
              </h2>
            </div>

            <p className="max-w-md leading-9 text-white/45">
              النجاح الرياضي لا يأتي صدفة، بل يبدأ بقيم واضحة
              وعمل مستمر وإيمان بقدرات كل لاعب.
            </p>
          </div>

          <div className="border-t border-white/15">
            {principles.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, x: 35 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.12 }}
                  className="group grid gap-6 border-b border-white/15 py-9 transition hover:bg-white/[0.03] sm:grid-cols-[100px_1fr_1fr_50px] sm:items-center"
                >
                  <span className="font-display text-5xl font-bold text-[#F4512A]/60">
                    {item.number}
                  </span>

                  <div>
                    <h3 className="text-3xl font-black transition group-hover:text-[#F4512A]">
                      {item.title}
                    </h3>
                    <span className="mt-2 block text-xs tracking-[0.25em] text-white/35">
                      {item.english}
                    </span>
                  </div>

                  <p className="max-w-md leading-8 text-white/45">
                    {item.description}
                  </p>

                  <Icon
                    size={28}
                    className="text-[#F4512A] transition group-hover:scale-125"
                  />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* BRAND STATEMENT */}
      <section className="px-5 py-28 lg:px-12 lg:py-40">
        <div className="mx-auto max-w-[1450px]">
          <div className="relative overflow-hidden bg-[#F4512A] px-7 py-16 text-white sm:px-16 sm:py-24">
            <span className="absolute -left-5 -top-20 font-display text-[300px] font-bold leading-none text-white/[0.09]">
              A
            </span>

            <div className="relative max-w-4xl">
              <span className="text-xs font-bold tracking-[0.35em]">
                THE ALGRENTA MINDSET
              </span>

              <h2 className="mt-8 text-4xl font-black leading-[1.5] sm:text-6xl lg:text-7xl">
                لا نبحث عن مجرد
                <br />
                مشاركة...
                <br />
                <span className="text-[#17191D]">
                  نصنع فرقًا.
                </span>
              </h2>

              <a
                href="/algrenta-academy/register"
                className="mt-10 inline-flex items-center gap-5 bg-[#17191D] px-8 py-5 font-bold transition hover:bg-white hover:text-[#17191D]"
              >
                ابدأ رحلتك الآن
                <ArrowLeft size={20} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
