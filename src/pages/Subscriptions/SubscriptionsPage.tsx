
import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowLeft,
  ArrowUpLeft,
  Check,
  Crown,
  Dumbbell,
  ShieldCheck,
  Users,
  CalendarDays,
  Star,
  Zap,
} from "lucide-react";

type Plan = {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  duration: string;
  sessions: string;
  icon: typeof Dumbbell;
  featured?: boolean;
  features: string[];
};

const plans: Plan[] = [
  {
    id: "basic",
    name: "الباقة الأساسية",
    subtitle: "بداية قوية نحو هدفك",
    price: 450,
    duration: "شهر واحد",
    sessions: "3 حصص أسبوعياً",
    icon: Dumbbell,
    features: [
      "الاشتراك في لعبة رياضية واحدة",
      "3 حصص تدريبية أسبوعياً",
      "متابعة مستوى اللاعب",
      "الإشراف من المدربين",
      "تقييم دوري للأداء",
    ],
  },
  {
    id: "advanced",
    name: "الباقة المتقدمة",
    subtitle: "تطوير مستواك خطوة بخطوة",
    price: 750,
    duration: "شهر واحد",
    sessions: "5 حصص أسبوعياً",
    icon: Zap,
    featured: true,
    features: [
      "الاشتراك في لعبة رياضية واحدة",
      "5 حصص تدريبية أسبوعياً",
      "خطة تدريب مناسبة للمستوى",
      "متابعة مستمرة مع المدرب",
      "تقييم دوري للأداء",
      "أولوية في حجز الحصص",
    ],
  },
  {
    id: "premium",
    name: "الباقة الاحترافية",
    subtitle: "تجربة تدريب متكاملة",
    price: 1200,
    duration: "شهر واحد",
    sessions: "6 حصص أسبوعياً",
    icon: Crown,
    features: [
      "الاشتراك في لعبة رياضية واحدة",
      "6 حصص تدريبية أسبوعياً",
      "برنامج تدريبي متقدم",
      "متابعة فردية لتطور اللاعب",
      "تقييم شامل للأداء",
      "أولوية في حجز الحصص",
      "جلسة تقييم إضافية",
    ],
  },
];

const benefits = [
  {
    icon: Users,
    title: "مدربون متخصصون",
    description: "تدريب وإشراف يساعد اللاعبين على تطوير قدراتهم.",
  },
  {
    icon: CalendarDays,
    title: "مواعيد منظمة",
    description: "جدول تدريبي واضح يساعدك على الالتزام والاستمرار.",
  },
  {
    icon: ShieldCheck,
    title: "بيئة تدريب آمنة",
    description: "نهتم بتوفير بيئة رياضية مناسبة لجميع اللاعبين.",
  },
];

const formatPrice = (price: number) =>
  new Intl.NumberFormat("ar-EG").format(price);

const reveal = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function SubscriptionsPage() {
  const [selectedPlan, setSelectedPlan] = useState("advanced");

  const activePlan =
    plans.find((plan) => plan.id === selectedPlan) ?? plans[0];

  return (
    <div dir="rtl" className="overflow-hidden bg-brand-gray">
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-brand-dark text-brand-gray">
        <div className="absolute -right-32 -top-40 h-96 w-96 rounded-full bg-brand-primary/50 blur-3xl" />
        <div className="absolute -bottom-48 -left-20 h-96 w-96 rounded-full bg-brand-primary/30 blur-3xl" />

        <div className="relative mx-auto flex min-h-[430px] w-full max-w-[1500px] flex-col justify-center px-3 py-24 min-[576px]:px-4 md:px-[18px] min-[993px]:px-5">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <div className="mb-7 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-brand-primary" />
              <span className="text-sm font-bold tracking-[0.2em] text-brand-gray/60">
                ALQURTA MEMBERSHIPS
              </span>
            </div>

            <h1 className="text-4xl font-black leading-[1.35] sm:text-5xl lg:text-7xl">
              استثمارك في
              <span className="block text-brand-gray/50">
                مستقبلك الرياضي.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-brand-gray/65 sm:text-lg">
              اختر الاشتراك المناسب لطموحك، وابدأ رحلتك الرياضية مع
              أكاديمية القريتا. خطط تدريبية متنوعة تساعدك على التطور
              وتحقيق أهدافك.
            </p>

            <a
              href="#plans"
              className="mt-9 inline-flex items-center gap-4 rounded-full bg-brand-primary px-7 py-4 text-sm font-bold text-brand-gray transition hover:bg-brand-primary/80"
            >
              اكتشف الباقات
              <ArrowLeft size={18} />
            </a>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 h-1 w-full bg-brand-primary" />
      </section>

      {/* INTRO */}
      <section className="px-3 py-16 min-[576px]:px-4 md:px-[18px] min-[993px]:px-5 lg:py-20">
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="mx-auto grid w-full max-w-[1500px] items-end gap-8 lg:grid-cols-2 lg:gap-14"
        >
          <div>
            <span className="text-xs font-black tracking-[0.2em] text-brand-primary">
              CHOOSE YOUR PLAN
            </span>

            <h2 className="mt-5 text-3xl font-black leading-tight text-brand-dark sm:text-4xl lg:text-5xl">
              كل بداية عظيمة
              <span className="block text-brand-primary">
                تبدأ باختيارك.
              </span>
            </h2>
          </div>

          <p className="max-w-xl text-base leading-9 text-brand-dark/65">
            جهزنا لك مجموعة من الباقات لتختار منها ما يناسب وقتك
            وأهدافك. كل باقة تمنحك تجربة تدريب منظمة وفرصة حقيقية
            لتطوير مهاراتك الرياضية.
          </p>
        </motion.div>
      </section>

      {/* PLANS */}
      <section
        id="plans"
        className="scroll-mt-24 bg-brand-dark px-3 py-16 text-brand-gray min-[576px]:px-4 md:px-[18px] min-[993px]:px-5 lg:py-24"
      >
        <div className="mx-auto w-full max-w-[1500px]">
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end"
          >
            <div>
              <span className="text-xs font-bold tracking-[0.2em] text-brand-gray/45">
                MEMBERSHIP PLANS
              </span>

              <h2 className="mt-4 text-3xl font-black sm:text-4xl">
                باقات الاشتراك
              </h2>

              <p className="mt-4 text-sm leading-7 text-brand-gray/55">
                اختار الباقة اللي تناسبك وابدأ رحلتك.
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm text-brand-gray/60">
              <Star size={17} />
              <span>اختر باقتك لمشاهدة تفاصيلها</span>
            </div>
          </motion.div>

          <div className="grid items-stretch gap-6 lg:grid-cols-3">
            {plans.map((plan, index) => {
              const Icon = plan.icon;
              const isSelected = selectedPlan === plan.id;

              return (
                <motion.button
                  key={plan.id}
                  type="button"
                  onClick={() => setSelectedPlan(plan.id)}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.55, delay: index * 0.12 }}
                  aria-pressed={isSelected}
                  className={`relative flex min-w-0 flex-col rounded-2xl border p-6 text-right transition-all duration-300 sm:p-8 ${
                    isSelected
                      ? "border-brand-gray bg-brand-gray text-brand-dark shadow-2xl shadow-black/20"
                      : "border-brand-gray/15 bg-brand-gray/[0.04] text-brand-gray hover:border-brand-gray/40"
                  }`}
                >
                  {plan.featured && (
                    <span
                      className={`absolute -top-3 left-7 rounded-full px-4 py-2 text-[11px] font-black ${
                        isSelected
                          ? "bg-brand-primary text-brand-gray"
                          : "bg-brand-gray text-brand-dark"
                      }`}
                    >
                      الأكثر اختياراً
                    </span>
                  )}

                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <div
                        className={`mb-5 flex h-14 w-14 items-center justify-center rounded-xl ${
                          isSelected
                            ? "bg-brand-primary text-brand-gray"
                            : "bg-brand-gray/10 text-brand-gray"
                        }`}
                      >
                        <Icon size={26} />
                      </div>

                      <h3 className="text-xl font-black sm:text-2xl">
                        {plan.name}
                      </h3>

                      <p
                        className={`mt-2 text-sm ${
                          isSelected
                            ? "text-brand-dark/55"
                            : "text-brand-gray/50"
                        }`}
                      >
                        {plan.subtitle}
                      </p>
                    </div>

                    <div
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border ${
                        isSelected
                          ? "border-brand-primary bg-brand-primary text-brand-gray"
                          : "border-brand-gray/30"
                      }`}
                    >
                      {isSelected && <Check size={16} />}
                    </div>
                  </div>

                  <div className="my-7 border-t border-current/10" />

                  <div className="flex flex-wrap items-end gap-2">
                    <span className="text-4xl font-black tabular-nums">
                      {formatPrice(plan.price)}
                    </span>

                    <span className="mb-1 text-sm opacity-60">
                      جنيه / شهر
                    </span>
                  </div>

                  <div
                    className={`mt-6 flex flex-wrap gap-x-5 gap-y-3 text-xs ${
                      isSelected
                        ? "text-brand-dark/65"
                        : "text-brand-gray/60"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <CalendarDays size={15} />
                      {plan.duration}
                    </span>

                    <span className="flex items-center gap-2">
                      <Dumbbell size={15} />
                      {plan.sessions}
                    </span>
                  </div>

                  <div className="my-7 border-t border-current/10" />

                  <ul className="flex flex-1 flex-col gap-4">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm leading-6"
                      >
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                            isSelected
                              ? "bg-brand-primary/10 text-brand-primary"
                              : "bg-brand-gray/10 text-brand-gray"
                          }`}
                        >
                          <Check size={13} />
                        </span>

                        <span className="opacity-80">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div
                    className={`mt-9 flex items-center justify-between rounded-xl px-5 py-4 text-sm font-bold ${
                      isSelected
                        ? "bg-brand-primary text-brand-gray"
                        : "bg-brand-gray/10 text-brand-gray"
                    }`}
                  >
                    {isSelected ? "تم اختيار هذه الباقة" : "اختيار الباقة"}
                    <ArrowUpLeft size={19} />
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SELECTED PLAN */}
      <section className="px-3 py-16 min-[576px]:px-4 md:px-[18px] min-[993px]:px-5 lg:py-24">
        <div className="mx-auto grid w-full max-w-[1500px] gap-10 lg:grid-cols-[1fr_0.85fr] lg:items-center lg:gap-14">
          <div>
            <span className="text-xs font-black tracking-[0.2em] text-brand-primary">
              YOUR SELECTED PLAN
            </span>

            <h2 className="mt-5 text-3xl font-black text-brand-dark sm:text-4xl">
              اختيارك الحالي
            </h2>

            <p className="mt-5 max-w-xl text-base leading-9 text-brand-dark/60">
              راجع تفاصيل الباقة التي اخترتها قبل الانتقال إلى
              التسجيل. يمكنك تغيير اختيارك في أي وقت.
            </p>

            <AnimatePresence mode="wait">
              <motion.div
                key={activePlan.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="mt-8 rounded-2xl border border-brand-dark/10 bg-brand-gray p-6 sm:p-9"
              >
                <div className="flex flex-wrap items-center justify-between gap-5">
                  <div>
                    <p className="text-sm font-bold text-brand-dark/50">
                      الباقة المختارة
                    </p>

                    <h3 className="mt-2 text-2xl font-black text-brand-dark">
                      {activePlan.name}
                    </h3>
                  </div>

                  <div className="text-left">
                    <p className="text-3xl font-black text-brand-primary">
                      {formatPrice(activePlan.price)}
                    </p>

                    <p className="mt-1 text-xs text-brand-dark/50">
                      جنيه شهرياً
                    </p>
                  </div>
                </div>

                <div className="my-7 border-t border-brand-dark/10" />

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <p className="text-xs text-brand-dark/45">
                      مدة الاشتراك
                    </p>

                    <p className="mt-2 font-bold text-brand-dark">
                      {activePlan.duration}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-brand-dark/45">
                      عدد الحصص
                    </p>

                    <p className="mt-2 font-bold text-brand-dark">
                      {activePlan.sessions}
                    </p>
                  </div>
                </div>

                <Link
                  to={`/register?plan=${activePlan.id}`}
                  className="mt-8 flex w-full items-center justify-center gap-3 rounded-xl bg-brand-primary px-6 py-4 font-bold text-brand-gray transition hover:bg-brand-primary/85"
                >
                  سجل في هذه الباقة
                  <ArrowLeft size={18} />
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="relative overflow-hidden rounded-2xl bg-brand-primary p-8 text-brand-gray sm:p-12">
            <div className="absolute -left-16 -top-16 h-64 w-64 rounded-full border border-brand-gray/10" />
            <div className="absolute -left-8 -top-8 h-48 w-48 rounded-full border border-brand-gray/10" />

            <div className="relative">
              <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-gray/10">
                <Crown size={30} />
              </div>

              <h3 className="text-3xl font-black leading-snug">
                مستقبلك الرياضي
                <span className="block text-brand-gray/60">
                  يستحق الأفضل.
                </span>
              </h3>

              <p className="mt-6 text-sm leading-8 text-brand-gray/70">
                في أكاديمية القريتا، نؤمن أن لكل لاعب إمكانيات
                تستحق أن تظهر. ابدأ رحلتك معنا واعمل على تطوير
                مهاراتك من خلال التدريب والاستمرار.
              </p>

              <div className="mt-10 flex items-center gap-3 border-t border-brand-gray/20 pt-7">
                <Star size={20} />
                <span className="text-sm font-bold">
                  خطوة واحدة تفصلك عن البداية
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="bg-brand-gray px-3 py-16 min-[576px]:px-4 md:px-[18px] min-[993px]:px-5 lg:py-20">
        <div className="mx-auto w-full max-w-[1500px]">
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12 text-center"
          >
            <span className="text-xs font-black tracking-[0.2em] text-brand-primary">
              WHY ALQURTA
            </span>

            <h2 className="mt-4 text-3xl font-black text-brand-dark sm:text-4xl">
              أكثر من مجرد اشتراك
            </h2>
          </motion.div>

          <div className="grid gap-5 md:grid-cols-3">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;

              return (
                <motion.div
                  key={benefit.title}
                  variants={reveal}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="rounded-2xl border border-brand-dark/10 bg-brand-gray p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-9"
                >
                  <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-xl bg-brand-primary text-brand-gray">
                    <Icon size={25} />
                  </div>

                  <h3 className="text-xl font-black text-brand-dark">
                    {benefit.title}
                  </h3>

                  <p className="mt-4 text-sm leading-8 text-brand-dark/60">
                    {benefit.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative mb-8 overflow-hidden bg-brand-dark px-3 py-20 text-center text-brand-gray min-[576px]:px-4 md:px-[18px] min-[993px]:px-5 lg:mb-12 lg:py-28">
        <div className="pointer-events-none absolute -left-20 -top-28 h-72 w-72 rounded-full border border-brand-gray/10" />
        <div className="pointer-events-none absolute -left-10 -top-16 h-52 w-52 rounded-full border border-brand-gray/10" />

        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="relative mx-auto max-w-3xl"
        >
          <span className="text-xs font-bold tracking-[0.2em] text-brand-gray/45">
            START YOUR JOURNEY
          </span>

          <h2 className="mt-5 text-3xl font-black leading-tight sm:text-5xl">
            جاهز تبدأ رحلتك
            <span className="block text-brand-gray/50">
              مع القريتا؟
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-brand-gray/60 sm:text-base">
            اختار الباقة المناسبة لك، وخد أول خطوة نحو تجربة رياضية
            مختلفة.
          </p>

          <Link
            to={`/register?plan=${activePlan.id}`}
            className="mt-9 inline-flex items-center gap-4 rounded-full bg-brand-primary px-8 py-4 text-sm font-bold text-brand-gray transition hover:bg-brand-primary/80"
          >
            ابدأ التسجيل الآن
            <ArrowLeft size={18} />
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
