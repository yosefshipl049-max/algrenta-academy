import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpLeft,
  Users,
  Trophy,
  Target,
  Dumbbell,
  ShieldCheck,
  GraduationCap,
  Search,
  X,
  Award,
  UserRound,
  RefreshCw,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { supabase } from "../../lib/supabase";

type Sport = {
  id: string;
  slug: string;
  name: string;
  english: string;
  icon: typeof Trophy;
};

type Coach = {
  id: string;
  name: string;
  sport_id: string | null;
  specialty: string;
  experience?: string;
  description: string;
  image: string;
};

const sportIcons = [Trophy, Target, Dumbbell, Users];

const getEnglishName = (slug: string, name: string) => {
  const values: Record<string, string> = {
    football: "FOOTBALL",
    swimming: "SWIMMING",
    padel: "PADEL",
    basketball: "BASKETBALL",
    volleyball: "VOLLEYBALL",
    tennis: "TENNIS",
    karate: "KARATE",
    gymnastics: "GYMNASTICS",
  };

  return values[slug?.toLowerCase()] ?? name.toUpperCase();
};

const principles = [
  {
    number: "01",
    title: "التطوير المستمر",
    description:
      "التركيز على تطوير مهارات اللاعبين وتحسين مستواهم من خلال التدريب المستمر.",
    icon: GraduationCap,
  },
  {
    number: "02",
    title: "الانضباط والالتزام",
    description:
      "ترسيخ قيم الالتزام والعمل الجاد واحترام قواعد الرياضة.",
    icon: ShieldCheck,
  },
  {
    number: "03",
    title: "اكتشاف المواهب",
    description:
      "مساعدة كل لاعب على اكتشاف قدراته والعمل على تنميتها.",
    icon: Target,
  },
];

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0 },
};

export default function TeamPage() {
  const [activeSport, setActiveSport] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const [coaches, setCoaches] = useState<Coach[]>([]);
  const [sports, setSports] = useState<Sport[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // تحميل المدربين والألعاب من Supabase
  useEffect(() => {
    const loadTeamData = async () => {
      setLoading(true);
      setError("");

      try {
        const [sportsResult, coachesResult] = await Promise.all([
          supabase
            .from("academy_sports")
            .select("id, slug, name")
            .eq("is_active", true),

          supabase
            .from("academy_coaches")
            .select("*")
            .eq("is_active", true)
            .order("created_at", {
              ascending: false,
            }),
        ]);

        if (sportsResult.error) {
          throw sportsResult.error;
        }

        if (coachesResult.error) {
          throw coachesResult.error;
        }

        const loadedSports: Sport[] = (
          sportsResult.data ?? []
        ).map((sport, index) => ({
          id: sport.id,
          slug: sport.slug ?? "",
          name: sport.name,
          english: getEnglishName(
            sport.slug ?? "",
            sport.name
          ),
          icon: sportIcons[index % sportIcons.length],
        }));

        const loadedCoaches: Coach[] = (
          coachesResult.data ?? []
        ).map((coach) => ({
          id: String(coach.id),
          name: coach.name ?? "",
          sport_id: coach.sport_id ?? null,
          specialty: coach.specialty ?? "",
          experience: coach.experience ?? "",
          description: coach.bio ?? "",
          image: coach.image_url ?? "",
        }));

        setSports(loadedSports);
        setCoaches(loadedCoaches);
      } catch (err) {
        console.error("Team Page Loading Error:", err);

        setError(
          err instanceof Error
            ? err.message
            : "حدث خطأ أثناء تحميل بيانات المدربين."
        );
      } finally {
        setLoading(false);
      }
    };

    loadTeamData();
  }, []);

  // توحيد كتابة أسماء الألعاب للمقارنة
  const normalizeSportText = (value: string) =>
    value
      .toLocaleLowerCase("ar")
      .trim()
      .replace(/[أإآ]/g, "ا")
      .replace(/ة/g, "ه")
      .replace(/ال/g, "")
      .replace(/[\s_-]+/g, "");

  // فلترة المدربين
  const filteredCoaches = useMemo(() => {
    return coaches.filter((coach) => {
      const selectedSport = sports.find(
        (sport) => sport.id === activeSport
      );

      const coachSportId = String(
        coach.sport_id ?? ""
      ).trim();

      const specialty = normalizeSportText(
        coach.specialty ?? ""
      );

      const sportNames = selectedSport
        ? [
            selectedSport.name,
            selectedSport.slug,
            selectedSport.english,
          ]
            .map(normalizeSportText)
            .filter(Boolean)
        : [];

      const matchesSport =
        activeSport === "all" ||
        coachSportId === String(activeSport).trim() ||
        (
          specialty.length > 0 &&
          sportNames.length > 0 &&
          sportNames.some(
            (sportName) =>
              specialty.includes(sportName) ||
              sportName.includes(specialty)
          )
        );

      const query = searchQuery
        .trim()
        .toLocaleLowerCase("ar");

      const matchesSearch =
        !query ||
        coach.name.toLocaleLowerCase("ar").includes(query) ||
        coach.specialty.toLocaleLowerCase("ar").includes(query);

      return matchesSport && matchesSearch;
    });
  }, [coaches, sports, activeSport, searchQuery]);

  const activeSportName =
    sports.find((sport) => sport.id === activeSport)?.name ??
    "كل الألعاب";

  return (
    <main dir="rtl" className="overflow-hidden bg-brand-gray">
      {/* HERO */}
      <section className="relative flex min-h-[570px] items-center overflow-hidden bg-brand-dark pt-28 text-brand-gray sm:min-h-[680px]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=2000&q=90')",
          }}
        />

        <div className="absolute inset-0 bg-brand-dark/75" />
        <div className="absolute inset-0 bg-gradient-to-l from-brand-dark via-brand-dark/70 to-brand-dark/25" />

        <div className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full border border-brand-gray/10" />
        <div className="pointer-events-none absolute -left-10 top-24 h-52 w-52 rounded-full border border-brand-gray/10" />

        <div className="relative mx-auto grid w-full max-w-[1500px] gap-12 px-3 py-20 min-[576px]:px-4 md:px-[18px] min-[993px]:grid-cols-[1.2fr_0.8fr] min-[993px]:items-center min-[993px]:px-5">
          <motion.div
            variants={reveal}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.8 }}
          >
            <span className="inline-flex items-center gap-3 text-xs font-black tracking-[0.2em] text-brand-gray/70">
              <span className="h-[2px] w-9 bg-brand-primary" />
              OUR COACHING TEAM
            </span>

            <h1 className="mt-8 text-5xl leading-[1.3] font-black sm:text-7xl lg:text-[88px]">
              خلف كل
              <br />
              <span className="text-brand-primary">إنجاز،</span>
              <br />
              فريق يصنع الفرق.
            </h1>

            <p className="mt-7 max-w-xl text-base leading-9 text-brand-gray/75 sm:text-lg">
              وراء كل لاعب ناجح رحلة من التدريب والتوجيه
              والانضباط. اكتشف فريق التدريب والتخصصات الرياضية
              في أكاديمية القريتا.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#coaches"
                className="group inline-flex items-center gap-4 bg-brand-primary px-7 py-4 text-sm font-black text-brand-gray transition hover:bg-brand-gray hover:text-brand-dark"
              >
                اكتشف المدربين
                <ArrowLeft
                  size={19}
                  className="transition group-hover:-translate-x-2"
                />
              </a>

              <Link
                to="/contact"
                className="inline-flex items-center gap-3 border border-brand-gray/40 px-7 py-4 text-sm font-bold transition hover:border-brand-gray hover:bg-brand-gray/10"
              >
                تواصل معنا
                <ArrowUpLeft size={18} />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9 }}
            className="relative hidden min-h-[390px] items-center justify-center border border-brand-gray/20 bg-brand-dark/35 backdrop-blur-sm lg:flex"
          >
            <div className="absolute inset-5 border border-brand-gray/15" />

            <div className="relative text-center">
              <div className="mx-auto flex h-32 w-32 items-center justify-center border border-brand-primary text-brand-primary">
                <Users size={68} strokeWidth={1} />
              </div>

              <span className="mt-8 block font-display text-xs font-bold tracking-[0.3em] text-brand-gray/50">
                ALQURTA ACADEMY
              </span>

              <h2 className="mt-4 text-3xl font-black">
                نصنع الأبطال معًا
              </h2>

              <p className="mt-3 text-sm text-brand-gray/55">
                TRAIN • DEVELOP • EXCEL
              </p>
            </div>

            <span className="absolute top-8 right-8 font-display text-5xl font-black text-brand-primary/40">
              01
            </span>

            <ArrowUpLeft
              size={28}
              className="absolute bottom-8 left-8 text-brand-primary"
            />
          </motion.div>
        </div>

        <div className="absolute bottom-0 right-0 left-0 h-1 bg-brand-primary" />
      </section>

      {/* INTRODUCTION */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto w-full max-w-[1500px] px-3 min-[576px]:px-4 md:px-[18px] min-[993px]:px-5">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <motion.div
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span className="text-xs font-black tracking-[0.2em] text-brand-primary">
                THE PEOPLE BEHIND THE PROGRESS
              </span>

              <h2 className="mt-6 text-4xl leading-[1.4] font-black sm:text-6xl">
                التوجيه
                <br />
                الصحيح يصنع
                <br />
                <span className="text-brand-primary">
                  مستقبلًا أفضل.
                </span>
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="lg:pt-10"
            >
              <p className="text-base leading-9 text-brand-dark/65 sm:text-lg sm:leading-10">
                المدرب هو جزء أساسي من رحلة كل لاعب؛ فهو من
                يساعده على فهم إمكانياته، وتطوير مهاراته،
                واكتساب الثقة والانضباط داخل الملعب وخارجه.
              </p>

              <p className="mt-5 text-base leading-9 text-brand-dark/65 sm:text-lg sm:leading-10">
                لذلك تهتم أكاديمية القريتا بالتوجيه والتدريب
                المنظم، وخلق بيئة رياضية تشجع على التعلم
                والتطور وتحقيق الأهداف.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* COACHES DIRECTORY */}
      <section
        id="coaches"
        className="scroll-mt-24 bg-brand-gray py-20 sm:py-28"
      >
        <div className="mx-auto w-full max-w-[1500px] px-3 min-[576px]:px-4 md:px-[18px] min-[993px]:px-5">
          <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
            <div>
              <span className="text-xs font-black tracking-[0.2em] text-brand-primary">
                MEET OUR COACHES
              </span>

              <h2 className="mt-4 text-3xl font-black text-brand-dark sm:text-5xl">
                المدربون والفريق
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-8 text-brand-dark/55 sm:text-base">
                تعرّف على فريق التدريب واكتشف التخصصات الرياضية
                المختلفة في الأكاديمية.
              </p>
            </div>

            <div className="flex items-center gap-4 border-r-2 border-brand-primary pr-5">
              <div>
                <span className="font-display text-4xl font-black text-brand-primary">
                  {filteredCoaches.length
                    .toString()
                    .padStart(2, "0")}
                </span>

                <p className="mt-1 text-xs font-bold text-brand-dark/50">
                  {filteredCoaches.length === 1
                    ? "مدرب"
                    : "مدربون"}
                </p>
              </div>

              <Users
                size={30}
                className="text-brand-primary/50"
              />
            </div>
          </div>

          {/* FILTERS */}
          <div className="mt-12 border-y border-brand-dark/10 py-6">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap gap-2">
                {[
                  { id: "all", name: "كل المدربين" },
                  ...sports.map((sport) => ({
                    id: sport.id,
                    name: sport.name,
                  })),
                ].map((filter) => {
                  const isActive = activeSport === filter.id;

                  return (
                    <button
                      key={filter.id}
                      type="button"
                      onClick={() => setActiveSport(filter.id)}
                      aria-pressed={isActive}
                      className={`px-5 py-3 text-xs font-bold transition-all duration-300 ${
                        isActive
                          ? "bg-brand-primary text-brand-gray"
                          : "bg-brand-dark/5 text-brand-dark/65 hover:bg-brand-primary/10 hover:text-brand-primary"
                      }`}
                    >
                      {filter.name}
                    </button>
                  );
                })}
              </div>

              {/* SEARCH */}
              <div className="relative w-full lg:max-w-[320px]">
                <Search
                  size={18}
                  className="absolute top-1/2 right-4 -translate-y-1/2 text-brand-dark/40"
                />

                <input
                  type="text"
                  value={searchQuery}
                  onChange={(event) =>
                    setSearchQuery(event.target.value)
                  }
                  placeholder="ابحث عن مدرب..."
                  className="h-12 w-full border border-brand-dark/10 bg-transparent pr-11 pl-11 text-sm text-brand-dark outline-none transition placeholder:text-brand-dark/35 focus:border-brand-primary"
                />

                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="مسح البحث"
                    className="absolute top-1/2 left-4 -translate-y-1/2 text-brand-dark/40 transition hover:text-brand-primary"
                  >
                    <X size={17} />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* COACHES GRID */}
          <div className="mt-10">
            {loading ? (
              <div className="flex min-h-[350px] flex-col items-center justify-center">
                <RefreshCw
                  size={32}
                  className="animate-spin text-brand-primary"
                />

                <p className="mt-5 text-sm font-bold text-brand-dark/60">
                  جاري تحميل المدربين...
                </p>
              </div>
            ) : error ? (
              <div className="flex min-h-[350px] flex-col items-center justify-center border border-red-200 px-5 text-center">
                <X size={35} className="text-red-500" />

                <h3 className="mt-5 text-xl font-black text-brand-dark">
                  تعذر تحميل المدربين
                </h3>

                <p className="mt-3 max-w-lg text-sm leading-8 text-red-600">
                  {error}
                </p>
              </div>
            ) : (
              <AnimatePresence mode="wait">
                {filteredCoaches.length > 0 ? (
                  <motion.div
                    key={`${activeSport}-${searchQuery}`}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                  >
                    {filteredCoaches.map((coach, index) => {
                      const sport = sports.find(
                        (item) => item.id === coach.sport_id
                      );

                      return (
                        <motion.article
                          key={coach.id}
                          variants={reveal}
                          initial="hidden"
                          whileInView="visible"
                          viewport={{ once: true }}
                          transition={{
                            duration: 0.5,
                            delay: index * 0.08,
                          }}
                          className="group overflow-hidden border border-brand-dark/10 bg-brand-gray transition-all duration-500 hover:-translate-y-2 hover:border-brand-primary/50"
                        >
                          <div className="relative aspect-[4/4.5] overflow-hidden bg-brand-dark">
                            {coach.image ? (
                              <img
                                src={coach.image}
                                alt={coach.name}
                                loading="lazy"
                                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                              />
                            ) : (
                              <div className="flex h-full w-full items-center justify-center text-brand-primary/50">
                                <UserRound
                                  size={90}
                                  strokeWidth={1}
                                />
                              </div>
                            )}

                            <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-transparent to-transparent" />

                            <span className="absolute top-5 right-5 bg-brand-primary px-4 py-2 text-[10px] font-bold text-brand-gray">
                              {sport?.name ??
                                coach.specialty ??
                                "تخصص رياضي"}
                            </span>

                            <div className="absolute right-5 bottom-5 left-5">
                              <span className="font-display text-xs font-bold tracking-[0.15em] text-brand-gray/60">
                                {sport?.english ?? "COACH"}
                              </span>

                              <h3 className="mt-2 text-2xl font-black text-brand-gray">
                                {coach.name}
                              </h3>
                            </div>
                          </div>

                          {/* COACH DETAILS */}
                          <div className="p-6">
                            {coach.experience && (
                              <div className="mb-4 flex items-center gap-2 text-xs font-bold text-brand-primary">
                                <Award size={16} />
                                {coach.experience}
                              </div>
                            )}

                            <p className="text-sm leading-8 text-brand-dark/60">
                              {coach.description ||
                                "مدرب ضمن فريق أكاديمية القريتا الرياضية."}
                            </p>

                            <div className="mt-6 flex items-center justify-between border-t border-brand-dark/10 pt-5">
                              <span className="text-xs font-bold text-brand-dark/50">
                                {sport?.name ??
                                  coach.specialty ??
                                  "التخصص"}
                              </span>

                              <ArrowUpLeft
                                size={20}
                                className="text-brand-primary transition group-hover:-translate-y-1"
                              />
                            </div>
                          </div>
                        </motion.article>
                      );
                    })}
                  </motion.div>
                ) : (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex min-h-[350px] flex-col items-center justify-center border border-brand-dark/10 px-5 text-center"
                  >
                    <div className="flex h-20 w-20 items-center justify-center border border-brand-primary/20 text-brand-primary">
                      {searchQuery ? (
                        <Search
                          size={34}
                          strokeWidth={1.3}
                        />
                      ) : (
                        <UserRound
                          size={38}
                          strokeWidth={1.3}
                        />
                      )}
                    </div>

                    <h3 className="mt-7 text-2xl font-black text-brand-dark">
                      {searchQuery
                        ? "لا توجد نتائج مطابقة"
                        : coaches.length === 0
                          ? "ملفات المدربين قريبًا"
                          : "لا يوجد مدربون في هذا التخصص"}
                    </h3>

                    <p className="mt-3 max-w-md text-sm leading-8 text-brand-dark/50">
                      {searchQuery
                        ? "جرّب البحث باسم مختلف أو امسح كلمة البحث."
                        : coaches.length === 0
                          ? "سيتم عرض ملفات المدربين هنا بمجرد إضافة بياناتهم وصورهم."
                          : `لا توجد نتائج في تخصص ${activeSportName} حاليًا. جرّب تخصصًا آخر.`}
                    </p>

                    {(searchQuery || activeSport !== "all") && (
                      <button
                        type="button"
                        onClick={() => {
                          setSearchQuery("");
                          setActiveSport("all");
                        }}
                        className="mt-7 inline-flex items-center gap-3 bg-brand-primary px-6 py-3 text-sm font-bold text-brand-gray transition hover:bg-brand-dark"
                      >
                        عرض الكل
                        <ArrowLeft size={17} />
                      </button>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            )}
          </div>
        </div>
      </section>

      {/* COACHING PRINCIPLES */}
      <section className="bg-brand-dark py-20 text-brand-gray sm:py-28">
        <div className="mx-auto w-full max-w-[1500px] px-3 min-[576px]:px-4 md:px-[18px] min-[993px]:px-5">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="text-xs font-black tracking-[0.2em] text-brand-primary">
                OUR APPROACH
              </span>

              <h2 className="mt-4 text-3xl font-black sm:text-5xl">
                فلسفة التدريب لدينا
              </h2>
            </div>

            <p className="max-w-md text-sm leading-8 text-brand-gray/50">
              نؤمن أن بناء اللاعب يبدأ من الاهتمام بالتفاصيل
              الصغيرة، والاستمرار في التعلم والتطور.
            </p>
          </div>

          <div className="grid border-y border-brand-gray/15 md:grid-cols-3">
            {principles.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.number}
                  variants={reveal}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.12,
                  }}
                  className="group border-b border-brand-gray/15 px-5 py-9 last:border-b-0 md:border-b-0 md:border-l md:px-8 md:last:border-l-0"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-5xl font-black text-brand-primary/50">
                      {item.number}
                    </span>

                    <Icon
                      size={30}
                      strokeWidth={1.5}
                      className="text-brand-primary transition-transform duration-300 group-hover:-translate-y-1"
                    />
                  </div>

                  <h3 className="mt-9 text-xl font-black sm:text-2xl">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-8 text-brand-gray/55">
                    {item.description}
                  </p>

                  <div className="mt-8 h-[2px] w-9 bg-brand-primary transition-all duration-500 group-hover:w-20" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SPORTS SPECIALTIES */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto w-full max-w-[1500px] px-3 min-[576px]:px-4 md:px-[18px] min-[993px]:px-5">
          <div className="mb-12">
            <span className="text-xs font-black tracking-[0.2em] text-brand-primary">
              SPORTS SPECIALTIES
            </span>

            <h2 className="mt-4 text-3xl font-black text-brand-dark sm:text-5xl">
              تخصصاتنا الرياضية
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-8 text-brand-dark/55 sm:text-base">
              لكل رياضة طبيعتها ومهاراتها الخاصة، ولكل لاعب
              رحلة مختلفة في التعلم والتطور.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {sports.map((sport, index) => {
              const Icon = sport.icon;

              return (
                <motion.button
                  type="button"
                  key={sport.id}
                  onClick={() => {
                    setActiveSport(sport.id);
                    setSearchQuery("");

                    document
                      .getElementById("coaches")
                      ?.scrollIntoView({
                        behavior: "smooth",
                        block: "start",
                      });
                  }}
                  variants={reveal}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                  className="group relative overflow-hidden border border-brand-dark/10 bg-brand-gray p-5 text-right transition-all duration-300 hover:border-brand-primary hover:bg-brand-primary hover:text-brand-gray sm:p-8"
                >
                  <span className="font-display text-4xl font-black text-brand-primary/25 transition group-hover:text-brand-gray/30">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="mt-9 flex h-14 w-14 items-center justify-center border border-brand-primary/20 text-brand-primary transition group-hover:border-brand-gray/30 group-hover:text-brand-gray">
                    <Icon size={28} strokeWidth={1.5} />
                  </div>

                  <h3 className="mt-7 text-xl font-black">
                    {sport.name}
                  </h3>

                  <span className="mt-2 block font-display text-[10px] font-bold tracking-[0.15em] opacity-45">
                    {sport.english}
                  </span>

                  <ArrowUpLeft
                    size={22}
                    className="absolute bottom-7 left-6 text-brand-primary transition group-hover:-translate-y-1 group-hover:text-brand-gray"
                  />
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-brand-primary py-16 text-brand-gray sm:py-20">
        <div className="pointer-events-none absolute -left-20 -top-28 h-72 w-72 rounded-full border border-brand-gray/10" />
        <div className="pointer-events-none absolute -left-10 -top-16 h-52 w-52 rounded-full border border-brand-gray/10" />

        <div className="relative mx-auto flex w-full max-w-[1500px] flex-wrap items-center justify-between gap-8 px-3 min-[576px]:px-4 md:px-[18px] min-[993px]:px-5">
          <div>
            <span className="text-xs font-bold tracking-[0.2em] text-brand-gray/60">
              JOIN THE ALQURTA FAMILY
            </span>

            <h2 className="mt-4 text-3xl font-black sm:text-4xl">
              ابدأ رحلتك الرياضية معنا
            </h2>

            <p className="mt-3 text-sm leading-7 text-brand-gray/80 sm:text-base">
              اكتشف إمكانياتك وخطوتك القادمة تبدأ من هنا.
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
    </main>
  );
}