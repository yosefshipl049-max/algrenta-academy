import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpLeft,
  Trophy,
  Users,
  Dumbbell,
  Award,
  ShieldCheck,
  Crown,
  CalendarDays,
  CheckCircle2,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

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

const sports = [
  {
    number: "01",
    name: "كرة القدم",
    english: "FOOTBALL",
    image:
      "https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=700&q=85",
  },
  {
    number: "02",
    name: "السباحة",
    english: "SWIMMING",
    image:
      "https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&w=700&q=85",
  },
  {
    number: "03",
    name: "البادل",
    english: "PADEL",
    image:
      "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?auto=format&fit=crop&w=700&q=85",
  },
  {
    number: "04",
    name: "كرة السلة",
    english: "BASKETBALL",
    image:
      "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=700&q=85",
  },
];

const teamHighlights = [
  {
    number: "01",
    title: "الخبرة والتوجيه",
    description:
      "نهتم بتوفير التوجيه الرياضي المناسب لمساعدة اللاعبين على تطوير مستواهم.",
    icon: Award,
  },
  {
    number: "02",
    title: "التدريب المنظم",
    description: "نعتمد على التدريب المنظم ومتابعة تطور المهارات خطوة بخطوة.",
    icon: Dumbbell,
  },
  {
    number: "03",
    title: "بيئة آمنة ومحفزة",
    description:
      "نسعى لخلق بيئة رياضية تشجع على الالتزام والثقة والعمل الجماعي.",
    icon: ShieldCheck,
  },
];

const subscriptionHighlights = [
  {
    number: "01",
    title: "الباقة الأساسية",
    description: "بداية مناسبة لاكتشاف موهبتك وتطوير مهاراتك الرياضية.",
    icon: Dumbbell,
  },
  {
    number: "02",
    title: "الباقة المتقدمة",
    description: "تدريب أكثر انتظامًا وفرص أكبر لتطوير مستواك.",
    icon: Trophy,
  },
  {
    number: "03",
    title: "الباقة الاحترافية",
    description: "تجربة تدريب متكاملة للاعبين الطموحين.",
    icon: Crown,
  },
];

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0 },
};

export default function HomePage() {
  const [activeValue, setActiveValue] = useState(0);
  const [activeFeature, setActiveFeature] = useState(0);

  const selectedValue = values[activeValue];
  const selectedFeature = features[activeFeature];

  return (
    <div dir="rtl" className="flex flex-col gap-6 sm:gap-8 lg:gap-10">
      <Hero />

      {/* ABOUT ALQURTA */}
<section className="relative overflow-hidden bg-brand-gray py-20 text-brand-dark sm:py-24 lg:py-32">
  {/* Decorative Background */}
  <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full border border-brand-primary/10" />
  <div className="pointer-events-none absolute -right-20 top-32 h-56 w-56 rounded-full border border-brand-primary/10" />

  <div
    dir="ltr"
    className="relative mx-auto grid w-full max-w-[1500px] items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 xl:gap-24 xl:px-10"
  >
    {/* Image Side */}
    <motion.div
      dir="rtl"
      initial={{ opacity: 0, x: 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, ease: "easeOut" }}
      className="relative"
    >
      {/* Decorative Frame */}
      <div className="absolute -bottom-4 -left-4 h-full w-full border border-brand-primary/30 sm:-bottom-6 sm:-left-6" />

      <div className="group relative h-[380px] overflow-hidden bg-brand-dark shadow-2xl sm:h-[500px] lg:h-[580px]">
        <img
          src={heroImage}
          alt="أكاديمية القريتا الرياضية"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-brand-dark/10 to-transparent" />

        <div className="absolute inset-0 bg-brand-primary/5 transition duration-700 group-hover:bg-transparent" />

        {/* Image Content */}
        <div className="absolute bottom-0 right-0 w-full p-7 sm:p-10 lg:p-12">
          <span className="inline-flex items-center gap-3 font-display text-[10px] font-bold tracking-[0.25em] text-brand-gray/70 sm:text-xs">
            <span className="h-[2px] w-8 bg-brand-primary" />
            ALQURTA SPORTS ACADEMY
          </span>

          <h3 className="mt-5 text-3xl font-black leading-[1.5] text-white sm:text-4xl lg:text-5xl">
            شغف بالرياضة،
            <br />
            <span className="text-brand-gray/80">
              وطموح بلا حدود.
            </span>
          </h3>
        </div>

        {/* Side Accent */}
        <div className="absolute right-0 top-0 h-28 w-1.5 bg-brand-primary sm:h-36" />

        <div className="absolute left-6 top-6 h-12 w-12 border-l border-t border-white/40 sm:left-8 sm:top-8 sm:h-16 sm:w-16" />
      </div>

      {/* Bottom Decorative Element */}
      <div className="absolute -bottom-8 right-8 flex items-center gap-2 sm:right-12">
        <span className="h-1.5 w-10 bg-brand-primary" />
        <span className="h-1.5 w-3 bg-brand-primary/40" />
        <span className="h-1.5 w-3 bg-brand-primary/20" />
      </div>
    </motion.div>

    {/* Text Side */}
    <motion.div
      dir="rtl"
      initial={{ opacity: 0, x: -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, ease: "easeOut" }}
      className="relative pt-5 lg:pt-0"
    >
      {/* Section Label */}
      <span className="inline-flex items-center gap-3 text-[11px] font-black tracking-[0.2em] text-brand-primary sm:text-xs">
        <span className="h-[2px] w-10 bg-brand-primary" />
        ABOUT OUR ACADEMY
      </span>

      {/* Heading */}
      <h2 className="mt-7 text-4xl font-black leading-[1.4] sm:text-5xl lg:text-6xl">
        نبذة عن
        <br />
        <span className="relative inline-block text-brand-primary">
          أكاديمية القريتا.
          <span className="absolute -bottom-2 right-0 h-1 w-1/3 bg-brand-primary/30" />
        </span>
      </h2>

      {/* Description */}
      <p className="mt-8 text-base leading-9 text-brand-dark/75 sm:text-lg sm:leading-10">
        أكاديمية القريتا هي أكاديمية رياضية تهدف إلى تقديم تجربة
        تجمع بين التدريب والمتعة وتطوير المهارات. نؤمن أن الرياضة
        ليست مجرد ممارسة، بل رحلة لبناء الشخصية وتعزيز الثقة
        والانضباط وروح الفريق.
      </p>

      <p className="mt-5 text-sm leading-8 text-brand-dark/55 sm:text-base sm:leading-9">
        من خلال مجموعة متنوعة من الألعاب الرياضية، نسعى إلى توفير
        بيئة تساعد اللاعبين على اكتشاف مواهبهم، وتنمية قدراتهم،
        والاستمرار في تحقيق أهدافهم.
      </p>

      {/* Values */}
      <div className="mt-10 grid grid-cols-3 gap-3 border-y border-brand-dark/10 py-6 sm:gap-5">
        {values.map((value, index) => (
          <button
            key={value.number}
            type="button"
            onClick={() => setActiveValue(index)}
            aria-pressed={activeValue === index}
            className={`group relative overflow-hidden border border-brand-dark/10 px-2 py-5 text-right transition-all duration-300 sm:px-4 ${
              activeValue === index
                ? "border-brand-primary/40 bg-brand-primary/[0.06]"
                : "bg-transparent hover:border-brand-primary/30 hover:bg-brand-primary/[0.03]"
            }`}
          >
            <span
              className={`font-display text-xs font-bold tracking-widest transition-colors ${
                activeValue === index
                  ? "text-brand-primary"
                  : "text-brand-dark/40"
              }`}
            >
              {value.number}
            </span>

            <h3
              className={`mt-3 text-sm font-black leading-7 transition-colors sm:text-lg ${
                activeValue === index
                  ? "text-brand-primary"
                  : "text-brand-dark/65 group-hover:text-brand-primary"
              }`}
            >
              {value.title}
            </h3>

            <span
              className={`absolute bottom-0 right-0 h-[3px] transition-all duration-300 ${
                activeValue === index
                  ? "w-full bg-brand-primary"
                  : "w-0 bg-brand-primary group-hover:w-full"
              }`}
            />
          </button>
        ))}
      </div>

      {/* Selected Value Description */}
      <AnimatePresence mode="wait">
        <motion.p
          key={selectedValue.number}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
          className="mt-6 min-h-14 border-r-2 border-brand-primary/40 pr-4 text-sm leading-8 text-brand-dark/60 sm:text-base"
        >
          {selectedValue.description}
        </motion.p>
      </AnimatePresence>

      {/* CTA */}
      <Link
        to="/about"
        className="group mt-8 inline-flex items-center gap-5 bg-brand-primary px-7 py-4 text-sm font-bold text-brand-gray shadow-lg shadow-brand-primary/10 transition-all duration-300 hover:-translate-y-1 hover:bg-brand-dark hover:shadow-xl sm:px-9 sm:py-5"
      >
        اكتشف المزيد عن الأكاديمية

        <span className="flex h-8 w-8 items-center justify-center border border-white/30 transition-all duration-300 group-hover:border-white group-hover:bg-white/10">
          <ArrowLeft
            size={18}
            className="transition-transform duration-300 group-hover:-translate-x-1"
          />
        </span>
      </Link>
    </motion.div>
  </div>
</section>

      {/* TEAM INTRODUCTION */}
      <section className="relative overflow-hidden bg-brand-dark py-20 text-brand-gray sm:py-24 lg:py-28">
        <div className="mx-auto w-full max-w-[1500px] px-3 min-[576px]:px-4 md:px-[18px] min-[993px]:px-5">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <motion.div
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span className="inline-flex items-center gap-3 text-xs font-black tracking-[0.2em] text-brand-gray/65">
                <span className="h-[2px] w-9 bg-brand-primary" />
                OUR COACHES & TEAM
              </span>

              <h2 className="mt-7 text-4xl font-black leading-[1.4] sm:text-6xl">
                وراء كل لاعب
                <br />
                <span className="text-brand-primary">فريق يصنع الفرق.</span>
              </h2>

              <p className="mt-7 max-w-xl text-base leading-9 text-brand-gray/65 sm:text-lg sm:leading-10">
                نؤمن أن نجاح اللاعب لا يعتمد على الموهبة فقط، بل يحتاج إلى توجيه
                وتدريب ومتابعة مستمرة. لذلك نهتم ببناء بيئة تدريبية تساعد كل
                لاعب على التعلم، وتطوير قدراته، والوصول إلى أفضل مستوى ممكن.
              </p>

              <Link
                to="/team"
                className="group mt-9 inline-flex items-center gap-4 border-b-2 border-brand-primary pb-3 text-sm font-black transition-all hover:gap-7"
              >
                تعرّف على المدربين والفريق
                <ArrowLeft
                  size={19}
                  className="text-brand-primary transition group-hover:-translate-x-2"
                />
              </Link>
            </motion.div>

            <div className="grid gap-4 sm:grid-cols-3">
              {teamHighlights.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.number}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.6,
                      delay: index * 0.12,
                    }}
                    className="group border border-brand-gray/15 p-6 transition duration-300 hover:border-brand-primary hover:bg-brand-primary/10 sm:p-7"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display text-4xl font-black text-brand-primary/70">
                        {item.number}
                      </span>

                      <Icon
                        size={27}
                        strokeWidth={1.6}
                        className="text-brand-primary"
                      />
                    </div>

                    <h3 className="mt-8 text-lg font-black sm:text-xl">
                      {item.title}
                    </h3>

                    <p className="mt-4 text-sm leading-8 text-brand-gray/60">
                      {item.description}
                    </p>

                    <div className="mt-6 h-[2px] w-8 bg-brand-primary transition-all duration-500 group-hover:w-full" />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SUBSCRIPTIONS INTRODUCTION */}
      <section className="relative overflow-hidden bg-brand-gray py-20 text-brand-dark sm:py-24 lg:py-28">
        <div className="mx-auto grid w-full max-w-[1500px] gap-12 px-3 min-[576px]:px-4 md:px-[18px] min-[993px]:px-5 lg:grid-cols-2 lg:items-center lg:gap-16">
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-flex items-center gap-3 text-xs font-black tracking-[0.2em] text-brand-primary">
              <span className="h-[2px] w-9 bg-brand-primary" />
              MEMBERSHIP PLANS
            </span>

            <h2 className="mt-6 text-4xl font-black leading-[1.4] sm:text-6xl">
              اشتراكك هو
              <br />
              <span className="text-brand-primary">بداية رحلتك.</span>
            </h2>

            <p className="mt-7 max-w-xl text-base leading-9 text-brand-dark/65 sm:text-lg sm:leading-10">
              في أكاديمية القريتا، وفرنا باقات اشتراك متنوعة لتناسب احتياجات
              اللاعبين وأهدافهم الرياضية. سواء كنت في بداية مشوارك أو تسعى
              لتطوير مستواك، هتلاقي الباقة المناسبة ليك وتبدأ رحلتك مع التدريب
              والتطور خطوة بخطوة.
            </p>

            <p className="mt-4 text-sm leading-8 text-brand-dark/55 sm:text-base">
              اختار من بين الباقات المتاحة، وتعرّف على تفاصيل كل اشتراك والمميزات
              التي يقدمها قبل التسجيل.
            </p>

            <Link
              to="/subscriptions"
              className="group mt-9 inline-flex items-center gap-4 bg-brand-primary px-7 py-4 text-sm font-bold text-brand-gray transition hover:bg-brand-dark"
            >
              استكشف باقات الاشتراك
              <ArrowLeft
                size={19}
                className="transition group-hover:-translate-x-2"
              />
            </Link>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2">
            {subscriptionHighlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.12,
                  }}
                  className={`group flex min-h-[230px] flex-col justify-between p-7 transition duration-300 hover:-translate-y-1 ${
                    index === 1
                      ? "bg-brand-primary text-brand-gray"
                      : "bg-brand-dark text-brand-gray"
                  } ${index === 2 ? "sm:col-span-2 sm:min-h-[190px] sm:flex-row sm:items-center" : ""}`}
                >
                  <div className="flex items-center justify-between">
                    <Icon size={30} className="text-brand-gray" />
                    <span className="font-display text-4xl font-black text-brand-gray/30">
                      {item.number}
                    </span>
                  </div>

                  <div className="mt-8">
                    <h3 className="text-xl font-black">{item.title}</h3>

                    <p className="mt-3 text-sm leading-7 text-brand-gray/70">
                      {item.description}
                    </p>
                  </div>

                  {index === 2 && (
                    <div className="mt-5 hidden h-14 w-14 shrink-0 items-center justify-center border border-brand-gray/30 sm:flex">
                      <ArrowUpLeft size={24} />
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="mx-auto mt-12 flex max-w-[1500px] flex-wrap items-center gap-6 border-t border-brand-dark/10 px-3 pt-7 min-[576px]:px-4 md:px-[18px] min-[993px]:px-5">
          <div className="flex items-center gap-3 text-sm text-brand-dark/60">
            <CalendarDays size={19} className="text-brand-primary" />
            باقات بمدد تدريبية متنوعة
          </div>

          <div className="flex items-center gap-3 text-sm text-brand-dark/60">
            <CheckCircle2 size={19} className="text-brand-primary" />
            اختيارات تناسب أهدافك
          </div>

          <div className="flex items-center gap-3 text-sm text-brand-dark/60">
            <Users size={19} className="text-brand-primary" />
            تجربة تدريبية منظمة
          </div>
        </div>
      </section>

      {/* SPORTS INTRODUCTION */}
      <section className="relative overflow-hidden bg-brand-dark py-20 text-brand-gray sm:py-24">
        <div className="mx-auto w-full max-w-[1500px] px-3 min-[576px]:px-4 md:px-[18px] min-[993px]:px-5">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-center">
            <motion.div
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span className="inline-flex items-center gap-3 text-xs font-black tracking-[0.2em] text-brand-gray/70">
                <span className="h-[2px] w-9 bg-brand-primary" />
                OUR SPORTS
              </span>

              <h2 className="mt-6 text-4xl leading-tight font-black sm:text-5xl">
                عالم من الرياضة
                <br />
                <span className="text-brand-primary">والشغف والطموح.</span>
              </h2>

              <p className="mt-7 max-w-xl text-base leading-9 text-brand-gray/65 sm:text-lg">
                في أكاديمية القريتا، بنوفر تجربة رياضية متنوعة تجمع بين المتعة
                والتطور. من كرة القدم والسباحة إلى البادل وكرة السلة، بنهتم
                بتنمية المهارات، وتعزيز الثقة، وتشجيع كل لاعب على اكتشاف قدراته
                والوصول لأفضل مستوى.
              </p>

              <Link
                to="/sports"
                className="group mt-9 inline-flex items-center gap-4 border-b-2 border-brand-primary pb-3 text-sm font-black transition-all hover:gap-7"
              >
                اكتشف جميع الألعاب
                <ArrowLeft
                  size={19}
                  className="text-brand-primary transition group-hover:-translate-x-2"
                />
              </Link>
            </motion.div>

            <div className="grid grid-cols-2 gap-3 sm:gap-5">
              {sports.map((sport, index) => (
                <motion.div
                  key={sport.number}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.12,
                  }}
                  className="group relative min-h-[190px] overflow-hidden sm:min-h-[240px]"
                >
                  <img
                    src={sport.image}
                    alt={sport.name}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/25 to-transparent" />

                  <div className="absolute top-4 right-4">
                    <span className="font-display text-sm font-bold text-brand-gray/70">
                      {sport.number}
                    </span>
                  </div>

                  <div className="absolute right-4 bottom-5 left-4 sm:right-6 sm:bottom-6">
                    <span className="text-[9px] font-bold tracking-[0.2em] text-brand-gray/60 sm:text-xs">
                      {sport.english}
                    </span>

                    <h3 className="mt-2 text-lg font-black text-brand-gray sm:text-2xl">
                      {sport.name}
                    </h3>

                    <div className="mt-3 h-[2px] w-8 bg-brand-primary transition-all duration-500 group-hover:w-16" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHY ALQURTA */}
      <section className="bg-brand-gray py-20 sm:py-24">
        <div className="mx-auto w-full max-w-[1500px] px-3 min-[576px]:px-4 md:px-[18px] min-[993px]:px-5">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
            <div>
              <span className="text-xs font-bold tracking-[0.2em] text-brand-primary">
                WHY ALQURTA
              </span>

              <h2 className="mt-3 text-3xl font-black text-brand-dark sm:text-4xl">
                لماذا تختار القريتا؟
              </h2>
            </div>

            <Link
              to="/about"
              className="group flex items-center gap-2 text-sm font-bold text-brand-primary"
            >
              المزيد عنا
              <ArrowLeft
                size={18}
                className="transition group-hover:-translate-x-1"
              />
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              const isActive = activeFeature === index;

              return (
                <motion.button
                  key={feature.number}
                  type="button"
                  onClick={() => setActiveFeature(index)}
                  whileHover={{ y: -6 }}
                  whileTap={{ scale: 0.98 }}
                  aria-pressed={isActive}
                  className={`group relative overflow-hidden border p-6 text-right transition-all duration-300 sm:p-8 ${
                    isActive
                      ? "border-brand-primary bg-brand-primary text-brand-gray"
                      : "border-brand-dark/10 bg-brand-gray text-brand-dark hover:border-brand-primary"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-display text-4xl font-bold transition ${
                        isActive
                          ? "text-brand-gray/40"
                          : "text-brand-primary/30 group-hover:text-brand-primary"
                      }`}
                    >
                      {feature.number}
                    </span>

                    <Icon
                      size={30}
                      strokeWidth={1.7}
                      className={
                        isActive ? "text-brand-gray" : "text-brand-primary"
                      }
                    />
                  </div>

                  <h3 className="mt-8 text-xl font-extrabold">
                    {feature.title}
                  </h3>

                  <p
                    className={`mt-3 text-sm leading-8 ${
                      isActive ? "text-brand-gray/80" : "text-brand-dark/60"
                    }`}
                  >
                    {feature.description}
                  </p>

                  <div className="mt-8 flex items-center justify-between border-t border-current/15 pt-5">
                    <span className="text-xs font-bold">
                      {isActive ? "تم الاختيار" : "اكتشف المزيد"}
                    </span>

                    <ArrowUpLeft
                      size={20}
                      className="transition group-hover:-translate-y-1"
                    />
                  </div>

                  <motion.div
                    initial={false}
                    animate={{ scaleX: isActive ? 1 : 0 }}
                    className="absolute bottom-0 right-0 left-0 h-1 origin-right bg-brand-gray"
                  />
                </motion.button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedFeature.number}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="mt-6 flex flex-col justify-between gap-5 border border-brand-dark/10 bg-brand-dark p-6 text-brand-gray sm:flex-row sm:items-center sm:p-8"
            >
              <div>
                <span className="text-xs font-bold text-brand-gray/50">
                  FEATURE {selectedFeature.number}
                </span>

                <h3 className="mt-2 text-2xl font-black">
                  {selectedFeature.title}
                </h3>

                <p className="mt-2 text-sm leading-7 text-brand-gray/65">
                  {selectedFeature.description}
                </p>
              </div>

              <div className="flex h-14 w-14 shrink-0 items-center justify-center border border-brand-gray/20">
                {(() => {
                  const Icon = selectedFeature.icon;
                  return <Icon size={27} />;
                })()}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-brand-primary py-16 text-brand-gray sm:py-20">
        <div className="pointer-events-none absolute -left-20 -top-28 h-72 w-72 rounded-full border border-brand-gray/10" />
        <div className="pointer-events-none absolute -left-10 -top-16 h-52 w-52 rounded-full border border-brand-gray/10" />

        <div className="relative mx-auto flex w-full max-w-[1500px] flex-wrap items-center justify-between gap-8 px-3 min-[576px]:px-4 md:px-[18px] min-[993px]:px-5">
          <div>
            <span className="text-xs font-bold tracking-[0.2em] text-brand-gray/60">
              YOUR JOURNEY STARTS HERE
            </span>

            <h2 className="mt-4 text-3xl font-black sm:text-4xl">
              مستعد تبدأ رحلتك؟
            </h2>

            <p className="mt-3 text-sm leading-7 text-brand-gray/80 sm:text-base">
              خطوتك الأولى نحو تجربة رياضية جديدة تبدأ هنا.
            </p>
          </div>

          <Link
            to="/register"
            className="group flex items-center gap-3 bg-brand-dark px-7 py-4 text-sm font-bold text-brand-gray transition hover:bg-brand-gray hover:text-brand-dark"
          >
            سجّل الآن
            <ArrowLeft
              size={18}
              className="transition group-hover:-translate-x-1"
            />
          </Link>
        </div>
      </section>
    </div>
  );
}
