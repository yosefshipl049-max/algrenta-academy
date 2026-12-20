import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowUpLeft,
  Trophy,
  Users,
  Target,
  Activity,
  ShieldCheck,
  CheckCircle2,
  Waves,
  Swords,
  Goal,
} from "lucide-react";

const sports = [
  {
    id: "football",
    number: "01",
    title: "Football",
    name: "كرة القدم",
    subtitle: "اصنع مستقبلك داخل الملعب",
    description:
      "برنامج تدريبي متكامل يساعد اللاعبين على تطوير مهاراتهم الكروية، وبناء الثقة والعمل الجماعي، من خلال تدريبات عملية تناسب مختلف المستويات.",
    image:
      "https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=1400&q=85",
    icon: Goal,
    skills: [
      "التحكم في الكرة والمراوغة",
      "التمرير والاستلام",
      "التسديد ودقة التصويب",
      "التحرك والتمركز داخل الملعب",
      "اللعب الجماعي والتكتيك",
      "تطوير اللياقة البدنية",
    ],
    benefits: [
      "تحسين السرعة والرشاقة",
      "تعزيز روح الفريق",
      "تنمية التركيز والانضباط",
    ],
  },
  {
    id: "swimming",
    number: "02",
    title: "Swimming",
    name: "السباحة",
    subtitle: "ثقة أكبر مع كل حركة",
    description:
      "تدريبات سباحة تهدف إلى تعليم الأساسيات وتطوير الأداء داخل الماء، مع الاهتمام بالتدرج في التعلم وتحسين الثقة والقدرة على التحكم في الحركة.",
    image:
      "https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&w=1400&q=85",
    icon: Waves,
    skills: [
      "التأقلم مع الماء",
      "أساسيات التنفس الصحيح",
      "حركات الرجلين والذراعين",
      "تعلم أساليب السباحة",
      "تحسين التوازن والتحكم",
      "تطوير التحمل واللياقة",
    ],
    benefits: [
      "تنمية التوافق الحركي",
      "تحسين القدرة على التحمل",
      "زيادة الثقة داخل الماء",
    ],
  },
  {
    id: "padel",
    number: "03",
    title: "Padel",
    name: "البادل",
    subtitle: "العب بذكاء وطور مستواك",
    description:
      "تجربة تدريبية تجمع بين الحركة والسرعة والتركيز، لتعلم أساسيات البادل وتطوير مهارات التحكم في المضرب والتعامل مع مواقف اللعب المختلفة.",
    image:
      "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?auto=format&fit=crop&w=1400&q=85",
    icon: Swords,
    skills: [
      "مسكة المضرب الصحيحة",
      "الإرسال والاستقبال",
      "الضربات الأمامية والخلفية",
      "استخدام جدران الملعب",
      "التحرك والتمركز",
      "استراتيجيات اللعب الزوجي",
    ],
    benefits: [
      "تحسين سرعة رد الفعل",
      "تنمية التركيز والتوقع",
      "تعزيز التواصل والتعاون",
    ],
  },
  {
    id: "basketball",
    number: "04",
    title: "Basketball",
    name: "كرة السلة",
    subtitle: "كل نقطة تبدأ بمهارة",
    description:
      "برنامج تدريبي يساعد اللاعبين على إتقان أساسيات كرة السلة، وتطوير مهارات المراوغة والتمرير والتصويب، مع تدريبات فردية وجماعية.",
    image:
      "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1400&q=85",
    icon: Trophy,
    skills: [
      "المراوغة والتحكم بالكرة",
      "التمرير والاستلام",
      "التصويب من أماكن مختلفة",
      "التحرك بدون كرة",
      "الدفاع والتمركز",
      "اللعب الجماعي والتكتيك",
    ],
    benefits: [
      "تحسين التوازن والتناسق",
      "تطوير سرعة اتخاذ القرار",
      "تعزيز روح المنافسة الإيجابية",
    ],
  },
];

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0 },
};

export default function SportsPage() {
  const [activeSport, setActiveSport] = useState(sports[0]);

  const ActiveIcon = activeSport.icon;

  return (
    <div dir="rtl" className="overflow-hidden bg-brand-gray">
      {/* HERO */}
      <section className="relative flex min-h-[570px] items-center overflow-hidden bg-brand-dark px-3 pt-28 pb-20 min-[576px]:px-4 md:px-[18px] min-[993px]:px-5">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=2000&q=90"
            alt="Sports training"
            className="h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-brand-dark via-brand-dark/85 to-brand-primary/40" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={reveal}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <div className="mb-7 flex items-center gap-3">
              <span className="h-[2px] w-12 bg-brand-primary" />
              <span className="text-sm font-bold tracking-[0.2em] text-brand-gray/80">
                ALQURTA ACADEMY
              </span>
            </div>

            <h1 className="text-5xl leading-tight font-black text-brand-gray md:text-7xl">
              اكتشف شغفك
              <br />
              <span className="text-brand-primary">وانطلق نحو</span>
              <br />
              التميز الرياضي
            </h1>

            <p className="mt-7 max-w-xl text-base leading-9 text-brand-gray/70 md:text-lg">
              أربع رياضات، فرص لا محدودة للتطور. اختر لعبتك وابدأ رحلتك
              الرياضية مع أكاديمية القريتا.
            </p>

            <a
              href="#sports"
              className="mt-9 inline-flex items-center gap-4 bg-brand-primary px-8 py-4 font-bold text-brand-gray transition hover:bg-brand-primary/80"
            >
              اكتشف الألعاب
              <ArrowLeft size={19} />
            </a>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 h-1 w-1/3 bg-brand-primary" />
      </section>

      {/* INTRO */}
      <section className="px-3 py-24 min-[576px]:px-4 md:px-[18px] min-[993px]:px-5">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-end">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={reveal}
            transition={{ duration: 0.7 }}
          >
            <span className="text-sm font-black tracking-widest text-brand-primary">
              OUR SPORTS
            </span>

            <h2 className="mt-5 text-4xl leading-tight font-black text-brand-dark md:text-5xl">
              الرياضة مش مجرد لعبة،
              <br />
              <span className="text-brand-primary">دي رحلة تطور.</span>
            </h2>
          </motion.div>

          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={reveal}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="text-base leading-9 text-brand-dark/65"
          >
            في أكاديمية القريتا بنهتم بتطوير المهارات الرياضية وبناء شخصية
            اللاعب. كل رياضة ليها طبيعتها، وكل لاعب ليه رحلة مختلفة، وهدفنا
            نوفر تجربة تدريب تساعده يتعلم ويتطور ويستمتع بكل خطوة.
          </motion.p>
        </div>
      </section>

      {/* SPORTS GRID */}
      <section
        id="sports"
        className="px-3 pb-24 min-[576px]:px-4 md:px-[18px] min-[993px]:px-5"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <span className="text-sm font-black tracking-widest text-brand-primary">
                CHOOSE YOUR SPORT
              </span>

              <h2 className="mt-4 text-3xl font-black text-brand-dark md:text-4xl">
                الألعاب الرياضية
              </h2>
            </div>

            <p className="max-w-md leading-8 text-brand-dark/55">
              اختار الرياضة المناسبة ليك، واكتشف تفاصيل التدريب والمهارات
              اللي هتقدر تطورها.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {sports.map((sport, index) => {
              const Icon = sport.icon;
              const isActive = activeSport.id === sport.id;

              return (
                <motion.button
                  key={sport.id}
                  type="button"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={reveal}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  onClick={() => setActiveSport(sport)}
                  className={`group relative min-h-[390px] overflow-hidden text-right ${
                    isActive ? "ring-4 ring-brand-primary" : ""
                  }`}
                >
                  <img
                    src={sport.image}
                    alt={sport.name}
                    className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/40 to-transparent" />

                  <div className="absolute top-6 right-6 flex items-center gap-3">
                    <span className="text-sm font-bold text-brand-gray/80">
                      {sport.number}
                    </span>
                    <span className="h-px w-10 bg-brand-gray/60" />
                  </div>

                  <div className="absolute right-7 bottom-8 left-7">
                    <div className="mb-5 flex h-14 w-14 items-center justify-center bg-brand-primary text-brand-gray">
                      <Icon size={27} />
                    </div>

                    <span className="text-xs font-bold tracking-[0.2em] text-brand-gray/60">
                      {sport.title}
                    </span>

                    <h3 className="mt-2 text-3xl font-black text-brand-gray">
                      {sport.name}
                    </h3>

                    <div className="mt-5 flex items-center justify-between border-t border-brand-gray/30 pt-5">
                      <span className="text-sm font-semibold text-brand-gray/80">
                        {sport.subtitle}
                      </span>

                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-gray text-brand-dark transition group-hover:bg-brand-primary group-hover:text-brand-gray">
                        <ArrowUpLeft size={20} />
                      </span>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SPORT DETAILS */}
      <section className="bg-brand-dark px-3 py-24 text-brand-gray min-[576px]:px-4 md:px-[18px] min-[993px]:px-5">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12">
            <span className="text-sm font-bold tracking-widest text-brand-primary">
              SPORT DETAILS
            </span>

            <h2 className="mt-4 text-3xl font-black md:text-4xl">
              تفاصيل اللعبة
            </h2>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeSport.id}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.35 }}
              className="grid gap-12 lg:grid-cols-2"
            >
              <div>
                <div className="mb-6 flex items-center gap-4">
                  <span className="flex h-14 w-14 items-center justify-center bg-brand-primary">
                    <ActiveIcon size={27} />
                  </span>

                  <div>
                    <span className="text-xs font-bold tracking-widest text-brand-primary">
                      {activeSport.title}
                    </span>

                    <h3 className="mt-1 text-3xl font-black">
                      {activeSport.name}
                    </h3>
                  </div>
                </div>

                <h4 className="text-2xl font-bold leading-relaxed">
                  {activeSport.subtitle}
                </h4>

                <p className="mt-6 leading-9 text-brand-gray/60">
                  {activeSport.description}
                </p>

                <div className="mt-9 grid gap-4 sm:grid-cols-2">
                  {activeSport.benefits.map((benefit) => (
                    <div
                      key={benefit}
                      className="flex items-center gap-3 border border-brand-gray/10 p-4"
                    >
                      <CheckCircle2
                        size={19}
                        className="shrink-0 text-brand-primary"
                      />

                      <span className="text-sm text-brand-gray/80">
                        {benefit}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-brand-gray p-7 text-brand-dark md:p-10">
                <span className="text-sm font-black tracking-widest text-brand-primary">
                  TRAINING PROGRAM
                </span>

                <h4 className="mt-4 text-2xl font-black">
                  المهارات والتدريبات
                </h4>

                <p className="mt-3 leading-8 text-brand-dark/55">
                  مجموعة من المهارات الأساسية التي يمكن العمل على تطويرها
                  خلال التدريب.
                </p>

                <div className="mt-8 space-y-5">
                  {activeSport.skills.map((skill, index) => (
                    <div key={skill} className="flex items-center gap-4">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-brand-primary text-xs font-black text-brand-gray">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="font-semibold">{skill}</span>
                    </div>
                  ))}
                </div>

                <Link
                  to="/register"
                  className="mt-10 flex items-center justify-between bg-brand-primary px-6 py-5 font-bold text-brand-gray transition hover:bg-brand-primary/85"
                >
                  سجل في هذه اللعبة
                  <ArrowLeft size={20} />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* WHY US */}
      <section className="px-3 py-24 min-[576px]:px-4 md:px-[18px] min-[993px]:px-5">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-sm font-black tracking-widest text-brand-primary">
              WHY ALQURTA
            </span>

            <h2 className="mt-4 text-3xl font-black text-brand-dark md:text-4xl">
              تجربة رياضية متكاملة
            </h2>

            <p className="mt-5 leading-8 text-brand-dark/55">
              نهتم بأكثر من مجرد ممارسة الرياضة، ونسعى لتوفير تجربة تساعد
              اللاعب على التطور والاستمرار.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Users,
                title: "روح الفريق",
                text: "تعلم التعاون والتواصل والعمل مع الآخرين.",
              },
              {
                icon: Target,
                title: "تطوير المهارات",
                text: "الاهتمام بالتعلم والتدرج في تحسين الأداء.",
              },
              {
                icon: ShieldCheck,
                title: "الانضباط",
                text: "بناء الالتزام والثقة والمسؤولية.",
              },
              {
                icon: Activity,
                title: "النشاط والحيوية",
                text: "تشجيع الحركة وتطوير القدرات البدنية.",
              },
            ].map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={reveal}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="border border-brand-dark/10 bg-brand-gray p-7 transition hover:border-brand-primary"
                >
                  <Icon size={32} className="text-brand-primary" />

                  <h3 className="mt-7 text-xl font-black text-brand-dark">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-8 text-brand-dark/55">
                    {item.text}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-primary px-3 py-20 text-brand-gray min-[576px]:px-4 md:px-[18px] min-[993px]:px-5">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 text-center md:flex-row md:text-right">
          <div>
            <h2 className="text-3xl font-black md:text-4xl">
              مستعد تبدأ رحلتك؟
            </h2>

            <p className="mt-4 leading-8 text-brand-gray/75">
              اختار لعبتك وخد أول خطوة نحو مستوى رياضي أفضل.
            </p>
          </div>

          <Link
            to="/register"
            className="inline-flex items-center gap-4 bg-brand-gray px-9 py-5 font-black text-brand-primary transition hover:bg-brand-gray/90"
          >
            سجل الآن
            <ArrowLeft size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
}