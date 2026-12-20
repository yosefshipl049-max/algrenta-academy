
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowLeft,
  ArrowUpLeft,
  Target,
  Trophy,
  Users,
  Zap,
  Activity,
  ShieldCheck,
  Award,
  Check,
  Plus,
  Minus,
} from "lucide-react";
import { Link } from "react-router-dom";

import heroImage from "../../assets/images/hero.png";

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0 },
};

const principles = [
  {
    number: "01",
    title: "الشغف",
    description:
      "نؤمن أن الشغف هو البداية الحقيقية لكل إنجاز رياضي، وهو الدافع للاستمرار والتطور.",
    icon: Zap,
    detail:
      "نساعد اللاعب على اكتشاف ما يحبه، وتحويل حماسه إلى طاقة إيجابية تدفعه للتعلم والتقدم.",
  },
  {
    number: "02",
    title: "الانضباط",
    description:
      "نبني بيئة تعتمد على الالتزام والعمل المستمر واحترام قواعد الرياضة.",
    icon: Target,
    detail:
      "نؤمن أن الالتزام بالتدريب واحترام الوقت والقواعد من أهم خطوات بناء لاعب قادر على التطور.",
  },
  {
    number: "03",
    title: "روح الفريق",
    description:
      "نؤمن أن النجاح الحقيقي لا يتحقق بشكل فردي فقط، بل بالتعاون والعمل الجماعي.",
    icon: Users,
    detail:
      "نشجع التعاون والتواصل والاحترام المتبادل، لأن العمل الجماعي جزء أساسي من التجربة الرياضية.",
  },
];

const features = [
  {
    number: "01",
    title: "صناعة الأبطال",
    description:
      "نساعد كل لاعب على اكتشاف قدراته والوصول إلى أفضل مستوى.",
    icon: Trophy,
    detail:
      "نركز على اكتشاف إمكانيات اللاعبين وتوجيهها من خلال تجربة تدريبية تساعدهم على تحقيق تقدم مستمر.",
  },
  {
    number: "02",
    title: "بيئة احترافية",
    description:
      "نوفر بيئة رياضية قائمة على الالتزام والتطوير المستمر.",
    icon: ShieldCheck,
    detail:
      "نهتم بوجود بيئة منظمة تشجع على التعلم والالتزام والاحترام وتمنح اللاعبين مساحة للتطور.",
  },
  {
    number: "03",
    title: "تطوير مستمر",
    description:
      "نعمل على تنمية المهارات البدنية والفنية لكل لاعب.",
    icon: Activity,
    detail:
      "نؤمن أن التطور رحلة مستمرة، لذلك نهتم بتنمية المهارات ومساعدة اللاعب على تحسين مستواه.",
  },
];

const journey = [
  {
    number: "01",
    title: "اكتشف موهبتك",
    description: "ابدأ بالتعرف على قدراتك وما يمكنك تحقيقه.",
    detail: "كل رحلة رياضية تبدأ بخطوة، وهي أن تعرف إمكانياتك وتكتشف ما تحب تقديمه.",
  },
  {
    number: "02",
    title: "طوّر مهاراتك",
    description: "استمر في التعلم والتدريب واكتساب الخبرة.",
    detail: "بالتدريب المستمر والتركيز، تستطيع تنمية مهاراتك واكتساب خبرات جديدة.",
  },
  {
    number: "03",
    title: "اصنع إنجازك",
    description: "حوّل طموحك إلى أهداف تعمل على تحقيقها.",
    detail: "اجعل لكل مرحلة هدفاً واضحاً، واستمر في العمل حتى تصل إلى أفضل ما تستطيع.",
  },
];

function InteractiveCard({
  item,
  index,
  active,
  onClick,
}: {
  item: (typeof features)[number];
  index: number;
  active: boolean;
  onClick: () => void;
}) {
  const Icon = item.icon;

  return (
    <motion.button
      layout
      type="button"
      onClick={onClick}
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.1 }}
      whileHover={{ y: -7 }}
      whileTap={{ scale: 0.985 }}
      aria-expanded={active}
      className={`group relative flex w-full flex-col overflow-hidden border p-7 text-right transition-colors duration-500 sm:p-9 ${
        active
          ? "border-brand-primary bg-brand-dark text-brand-gray"
          : "border-brand-dark/10 bg-brand-gray text-brand-dark hover:border-brand-primary/50"
      }`}
    >
      <div className="flex w-full items-center justify-between">
        <span
          className={`text-6xl font-black transition-colors ${
            active ? "text-brand-primary" : "text-brand-primary/30"
          }`}
        >
          {item.number}
        </span>

        <div
          className={`flex h-14 w-14 items-center justify-center transition-colors duration-300 ${
            active
              ? "bg-brand-primary text-brand-gray"
              : "bg-brand-dark text-brand-gray group-hover:bg-brand-primary"
          }`}
        >
          <Icon size={27} />
        </div>
      </div>

      <div className="mt-10 flex w-full items-center justify-between gap-3">
        <h3 className="text-2xl font-black">{item.title}</h3>

        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center border transition ${
            active
              ? "rotate-45 border-brand-primary bg-brand-primary text-brand-gray"
              : "border-brand-dark/15 group-hover:border-brand-primary"
          }`}
        >
          {active ? <Minus size={17} /> : <Plus size={17} />}
        </span>
      </div>

      <p
        className={`mt-5 w-full text-sm leading-8 transition-colors ${
          active ? "text-brand-gray/60" : "text-brand-dark/55"
        }`}
      >
        {item.description}
      </p>

      <AnimatePresence initial={false}>
        {active && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="w-full overflow-hidden"
          >
            <div className="mt-6 border-t border-brand-gray/15 pt-5">
              <p className="text-sm leading-8 text-brand-gray/75">
                {item.detail}
              </p>
              <div className="mt-5 flex items-center gap-2 text-xs font-bold text-brand-primary">
                <Check size={16} />
                <span>اكتشف المزيد</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div
        className={`mt-8 h-[3px] w-full transition-colors ${
          active ? "bg-brand-primary" : "bg-brand-dark/10"
        }`}
      >
        <motion.div
          className="h-full bg-brand-primary"
          initial={false}
          animate={{ width: active ? "100%" : "0%" }}
          transition={{ duration: 0.45 }}
        />
      </div>
    </motion.button>
  );
}

export default function AboutPage() {
  const [activeFeature, setActiveFeature] = useState<number | null>(0);
  const [activePrinciple, setActivePrinciple] = useState<number | null>(0);
  const [activeJourney, setActiveJourney] = useState<number | null>(0);

  return (
    <main dir="rtl" className="overflow-hidden bg-brand-gray text-brand-dark">

      {/* HERO */}
      <section className="relative isolate min-h-[760px] overflow-hidden bg-brand-dark text-brand-gray lg:min-h-[850px]">
        <div className="absolute inset-0 -z-20">
          <img
            src={heroImage}
            alt="أكاديمية القريتا الرياضية"
            className="h-full w-full object-cover opacity-30"
          />
        </div>

        <div className="absolute inset-0 -z-10 bg-gradient-to-l from-brand-dark via-brand-dark/85 to-brand-dark/30" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-dark via-transparent to-transparent" />

        <div className="pointer-events-none absolute -left-40 top-20 -z-10 h-[520px] w-[520px] rounded-full border border-brand-gray/10" />
        <div className="pointer-events-none absolute -left-16 top-44 -z-10 h-[320px] w-[320px] rounded-full border border-brand-primary/35" />

        <div className="relative mx-auto flex min-h-[760px] w-full max-w-[1500px] items-center px-3 pb-32 pt-36 min-[576px]:px-4 md:px-[18px] min-[993px]:px-5 lg:min-h-[850px]">
          <div className="grid w-full items-center gap-14 lg:grid-cols-[1fr_0.7fr]">

            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.14 } },
              }}
              className="relative z-10"
            >
              <motion.div variants={reveal} className="mb-8 flex items-center gap-3">
                <span className="h-[2px] w-12 bg-brand-primary" />
                <span className="text-sm font-bold text-brand-gray/70">
                  أكاديمية القريتا الرياضية
                </span>
              </motion.div>

              <motion.div variants={reveal} className="max-w-full">
                <h1 className="flex flex-wrap items-baseline gap-x-4 text-[clamp(3.5rem,10vw,8rem)] font-black leading-[1.2] tracking-tight">
                  <span className="whitespace-nowrap">من نحن</span>
                  <span className="text-[0.65em] text-brand-primary">؟</span>
                </h1>

                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "clamp(120px, 25vw, 240px)" }}
                  transition={{ duration: 0.9, delay: 0.6 }}
                  className="mt-5 h-2 bg-brand-primary"
                />
              </motion.div>

              <motion.p
                variants={reveal}
                className="mt-9 max-w-xl text-base leading-9 text-brand-gray/65 sm:text-lg"
              >
                في أكاديمية القريتا نؤمن أن كل لاعب يمتلك موهبة تستحق
                أن تُكتشف، وأن كل حلم رياضي يستحق فرصة حقيقية للوصول
                إلى النجاح والتميز.
              </motion.p>

              <motion.div variants={reveal} className="mt-10 flex flex-wrap gap-5">
                <Link
                  to="/sports"
                  className="group inline-flex items-center gap-5 bg-brand-primary px-8 py-5 font-bold text-brand-gray transition hover:bg-brand-gray hover:text-brand-dark"
                >
                  اكتشف ألعابنا
                  <ArrowLeft size={19} className="transition group-hover:-translate-x-2" />
                </Link>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-3 border-b border-brand-gray/30 pb-3 font-bold text-brand-gray/80 transition hover:border-brand-primary hover:text-brand-primary"
                >
                  تواصل معنا
                  <ArrowUpLeft size={19} />
                </Link>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.94, x: -30 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.9 }}
              className="relative mx-auto hidden w-full max-w-[450px] lg:block"
            >
              <div className="absolute -right-5 -top-5 h-full w-full border border-brand-primary/70" />

              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={heroImage}
                  alt="أنشطة أكاديمية القريتا"
                  className="h-full w-full object-cover transition duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-transparent to-transparent" />

                <div className="absolute bottom-8 right-8">
                  <span className="text-sm font-bold text-brand-primary">
                    القريتا الرياضية
                  </span>
                  <h2 className="mt-3 text-4xl font-black">
                    طموح بلا حدود
                  </h2>
                </div>
              </div>

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-7 -left-7 flex h-24 w-24 flex-col items-center justify-center bg-brand-primary text-brand-gray"
              >
                <Trophy size={29} />
                <span className="mt-2 text-xs font-bold">نصنع التميز</span>
              </motion.div>
            </motion.div>
          </div>
        </div>

        <div className="absolute bottom-0 right-0 flex w-full flex-wrap justify-between gap-3 border-t border-brand-gray/10 px-3 py-5 text-xs text-brand-gray/40 min-[576px]:px-4 md:px-[18px] min-[993px]:px-5">
          <span>القريتا — أكاديمية رياضية</span>
          <span>الشغف • التطور • النجاح</span>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="px-3 py-24 min-[576px]:px-4 md:px-[18px] min-[993px]:px-5 lg:py-36">
        <div className="mx-auto w-full max-w-[1500px]">
          <div className="grid items-center gap-16 lg:grid-cols-2">

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={reveal}
              className="relative"
            >
              <div className="absolute -right-4 -top-4 h-full w-full border border-brand-primary/50" />
              <div className="relative overflow-hidden">
                <img
                  src={heroImage}
                  alt="أكاديمية القريتا"
                  className="aspect-[5/4] w-full object-cover transition duration-700 hover:scale-105"
                />
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="absolute -bottom-7 -left-3 flex items-center gap-4 bg-brand-dark p-5 text-brand-gray sm:-left-7 sm:p-7"
              >
                <div className="flex h-14 w-14 items-center justify-center bg-brand-primary">
                  <Award size={28} />
                </div>
                <div>
                  <p className="text-lg font-black">نؤمن بالمواهب</p>
                  <p className="mt-1 text-xs text-brand-gray/55">ونصنع فرص النجاح</p>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.13 } },
              }}
            >
              <motion.span variants={reveal} className="text-sm font-bold text-brand-primary">
                حكاية الأكاديمية
              </motion.span>

              <motion.h2
                variants={reveal}
                className="mt-6 text-4xl font-black leading-[1.5] sm:text-6xl"
              >
                أكثر من مجرد
                <br />
                <span className="text-brand-primary">مكان للتدريب.</span>
              </motion.h2>

              <motion.div variants={reveal} className="my-8 h-1 w-20 bg-brand-primary" />

              <motion.p variants={reveal} className="text-lg leading-10 text-brand-dark/65">
                أكاديمية القريتا هي مساحة رياضية تهدف إلى اكتشاف
                المواهب وتنمية القدرات، من خلال التدريب المنظم
                وتوفير بيئة تشجع على التعلم والتطور.
              </motion.p>

              <motion.p variants={reveal} className="mt-5 text-lg leading-10 text-brand-dark/65">
                نعمل على جعل التجربة الرياضية أكثر من مجرد تمرين؛
                نريدها رحلة يتعلم فيها اللاعب الالتزام والثقة
                بالنفس والعمل الجماعي.
              </motion.p>

              <motion.div variants={reveal} className="mt-9">
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-3 font-bold text-brand-primary transition hover:gap-6"
                >
                  تعرف علينا أكثر
                  <ArrowLeft size={20} />
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* STATEMENT */}
      <section className="relative overflow-hidden bg-brand-dark px-3 py-24 text-brand-gray min-[576px]:px-4 md:px-[18px] min-[993px]:px-5 lg:py-32">
        <div className="pointer-events-none absolute -left-32 -top-32 h-[450px] w-[450px] rounded-full border border-brand-gray/10" />
        <div className="pointer-events-none absolute -left-10 -top-10 h-[300px] w-[300px] rounded-full border border-brand-primary/30" />

        <div className="relative mx-auto grid w-full max-w-[1500px] items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={reveal}
          >
            <span className="text-sm font-bold text-brand-primary">فلسفتنا</span>

            <h2 className="mt-6 text-4xl font-black leading-[1.5] sm:text-6xl lg:text-7xl">
              لا نكتفي
              <br />
              <span className="text-brand-primary">بالتدريب.</span>
              <br />
              نبني المستقبل.
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="border-r-2 border-brand-primary py-4 pr-7 sm:pr-10"
          >
            <p className="text-lg leading-10 text-brand-gray/65">
              الرياضة بالنسبة لنا أكثر من مجرد ممارسة؛ إنها وسيلة
              لاكتساب الثقة والانضباط وروح الفريق. نريد لكل لاعب
              أن يجد مساحة تساعده على اكتشاف قدراته وتطويرها.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              {["الثقة", "الالتزام", "التعاون", "الطموح"].map((item) => (
                <motion.span
                  key={item}
                  whileHover={{ y: -4 }}
                  className="cursor-default border border-brand-gray/15 px-5 py-3 text-sm font-bold transition hover:border-brand-primary hover:bg-brand-primary"
                >
                  {item}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* FEATURES - INTERACTIVE */}
      <section className="px-3 py-24 min-[576px]:px-4 md:px-[18px] min-[993px]:px-5 lg:py-36">
        <div className="mx-auto w-full max-w-[1500px]">

          <div className="mb-14 flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
            <div>
              <span className="text-sm font-bold text-brand-primary">ما الذي يميزنا؟</span>
              <h2 className="mt-5 text-4xl font-black leading-[1.5] sm:text-6xl">
                نبني اللاعب
                <br />
                <span className="text-brand-primary">من كل الجوانب.</span>
              </h2>
            </div>

            <p className="max-w-md leading-9 text-brand-dark/55">
              اضغط على أي عنصر لاكتشاف المزيد عن مميزات أكاديمية القريتا.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {features.map((item, index) => (
              <InteractiveCard
                key={item.number}
                item={item}
                index={index}
                active={activeFeature === index}
                onClick={() =>
                  setActiveFeature(activeFeature === index ? null : index)
                }
              />
            ))}
          </div>
        </div>
      </section>

      {/* PRINCIPLES - INTERACTIVE */}
      <section className="bg-brand-primary px-3 py-24 text-brand-gray min-[576px]:px-4 md:px-[18px] min-[993px]:px-5 lg:py-32">
        <div className="mx-auto w-full max-w-[1500px]">

          <div className="mb-16 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <span className="text-sm font-bold text-brand-gray/70">قيمنا ومبادئنا</span>
              <h2 className="mt-5 text-4xl font-black leading-[1.5] sm:text-6xl">
                الأساس الذي
                <br />
                <span className="text-brand-dark">نبني عليه.</span>
              </h2>
            </div>

            <p className="max-w-md leading-9 text-brand-gray/75">
              اضغط على القيمة التي تريد معرفة المزيد عنها.
            </p>
          </div>

          <div className="grid gap-0 border-t border-brand-gray/25 md:grid-cols-3">
            {principles.map((item, index) => {
              const Icon = item.icon;
              const active = activePrinciple === index;

              return (
                <motion.button
                  key={item.number}
                  layout
                  type="button"
                  onClick={() =>
                    setActivePrinciple(active ? null : index)
                  }
                  whileHover={{ y: -5 }}
                  whileTap={{ scale: 0.98 }}
                  aria-expanded={active}
                  className={`group border-b border-brand-gray/25 px-5 py-10 text-right transition-colors duration-300 sm:px-8 ${
                    active ? "bg-brand-dark/15" : "hover:bg-brand-dark/10"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-5xl font-black text-brand-dark/35">
                      {item.number}
                    </span>
                    <Icon size={30} />
                  </div>

                  <div className="mt-10 flex items-center justify-between gap-3">
                    <h3 className="text-3xl font-black">{item.title}</h3>
                    <motion.span
                      animate={{ rotate: active ? 45 : 0 }}
                      className="flex h-9 w-9 items-center justify-center border border-brand-gray/40"
                    >
                      <Plus size={19} />
                    </motion.span>
                  </div>

                  <p className="mt-5 leading-9 text-brand-gray/80">
                    {item.description}
                  </p>

                  <AnimatePresence initial={false}>
                    {active && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35 }}
                        className="overflow-hidden"
                      >
                        <p className="mt-5 border-t border-brand-gray/25 pt-5 text-sm leading-8 text-brand-gray/80">
                          {item.detail}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="mt-9 h-[2px] w-10 bg-brand-gray transition-all duration-500 group-hover:w-full" />
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* JOURNEY - INTERACTIVE */}
      <section className="px-3 py-24 min-[576px]:px-4 md:px-[18px] min-[993px]:px-5 lg:py-36">
        <div className="mx-auto grid w-full max-w-[1500px] gap-14 lg:grid-cols-[0.8fr_1.2fr]">

          <div>
            <span className="text-sm font-bold text-brand-primary">رحلتك معنا</span>
            <h2 className="mt-6 text-4xl font-black leading-[1.5] sm:text-6xl">
              كل إنجاز
              <br />
              <span className="text-brand-primary">يبدأ بخطوة.</span>
            </h2>

            <p className="mt-7 max-w-md leading-9 text-brand-dark/55">
              ابدأ رحلتك الرياضية، اكتشف إمكانياتك، وامنح موهبتك
              الفرصة التي تستحقها.
            </p>

            <Link
              to="/register"
              className="mt-9 inline-flex items-center gap-4 bg-brand-dark px-7 py-5 font-bold text-brand-gray transition hover:bg-brand-primary"
            >
              ابدأ رحلتك
              <ArrowLeft size={19} />
            </Link>
          </div>

          <div className="relative">
            <div className="absolute right-[27px] top-8 h-[75%] w-px bg-brand-primary/25 sm:right-[34px]" />

            <div className="space-y-5">
              {journey.map((item, index) => {
                const active = activeJourney === index;

                return (
                  <motion.button
                    key={item.number}
                    layout
                    type="button"
                    onClick={() => setActiveJourney(active ? null : index)}
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.55, delay: index * 0.1 }}
                    whileHover={{ x: -5 }}
                    aria-expanded={active}
                    className={`relative flex w-full gap-6 border p-6 text-right transition-colors sm:gap-8 sm:p-8 ${
                      active
                        ? "border-brand-primary bg-brand-dark text-brand-gray"
                        : "border-brand-dark/10 bg-brand-gray hover:border-brand-primary"
                    }`}
                  >
                    <div
                      className={`relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-lg font-black transition sm:h-[70px] sm:w-[70px] ${
                        active
                          ? "bg-brand-primary text-brand-gray"
                          : "bg-brand-dark text-brand-gray"
                      }`}
                    >
                      {item.number}
                    </div>

                    <div className="min-w-0 flex-1 pt-1">
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="text-xl font-black sm:text-2xl">
                          {item.title}
                        </h3>

                        <motion.span
                          animate={{ rotate: active ? 45 : 0 }}
                          className={active ? "text-brand-primary" : "text-brand-dark/40"}
                        >
                          <Plus size={21} />
                        </motion.span>
                      </div>

                      <p
                        className={`mt-3 leading-8 ${
                          active ? "text-brand-gray/55" : "text-brand-dark/55"
                        }`}
                      >
                        {item.description}
                      </p>

                      <AnimatePresence initial={false}>
                        {active && (
                          <motion.p
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden text-sm leading-8 text-brand-gray/75"
                          >
                            <span className="mt-4 block border-t border-brand-gray/15 pt-4">
                              {item.detail}
                            </span>
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-3 pb-24 min-[576px]:px-4 md:px-[18px] min-[993px]:px-5 lg:pb-36">
        <div className="relative mx-auto max-w-[1500px] overflow-hidden bg-brand-dark px-7 py-16 text-brand-gray sm:px-14 sm:py-24">
          <div className="pointer-events-none absolute -left-24 -top-28 h-[400px] w-[400px] rounded-full border border-brand-primary/40" />
          <div className="pointer-events-none absolute -left-10 -top-14 h-[280px] w-[280px] rounded-full border border-brand-gray/10" />

          <div className="relative z-10 flex flex-col justify-between gap-12 lg:flex-row lg:items-center">
            <div className="max-w-3xl">
              <span className="text-sm font-bold text-brand-primary">
                خطوتك القادمة تبدأ هنا
              </span>

              <h2 className="mt-7 text-4xl font-black leading-[1.5] sm:text-6xl">
                موهبتك تستحق
                <br />
                <span className="text-brand-primary">فرصة حقيقية.</span>
              </h2>

              <p className="mt-6 max-w-xl leading-9 text-brand-gray/55">
                ابدأ رحلتك الرياضية مع أكاديمية القريتا،
                واكتشف الإمكانيات التي يمكنك الوصول إليها.
              </p>
            </div>

            <Link
              to="/register"
              className="group inline-flex shrink-0 items-center justify-center gap-5 bg-brand-primary px-8 py-6 font-bold text-brand-gray transition hover:bg-brand-gray hover:text-brand-dark"
            >
              سجّل الآن
              <ArrowLeft size={20} className="transition group-hover:-translate-x-2" />
            </Link>
          </div>

          <div className="relative mt-16 flex flex-wrap justify-between gap-4 border-t border-brand-gray/10 pt-7 text-xs text-brand-gray/35">
            <span>أكاديمية القريتا الرياضية</span>
            <span>الطموح • التطور • النجاح</span>
          </div>
        </div>
      </section>
    </main>
  );
}
