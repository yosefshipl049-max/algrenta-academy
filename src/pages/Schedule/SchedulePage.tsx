
import { useEffect, useMemo, useState } from "react";
import { motion } from "motion/react";
import {
  CalendarDays,
  Clock3,
  MapPin,
  Dumbbell,
  Trophy,
  Users,
  Search,
  ArrowLeft,
  Activity,
  CalendarCheck,
} from "lucide-react";
import { supabase } from "../../lib/supabase";

type TrainingSchedule = {
  id: string;
  title: string;
  training_day: string;
  start_time: string;
  end_time: string;
  location: string | null;
  academy_sports: {
    name: string;
  } | null;
};

const formatTime = (time: string) => {
  if (!time) return "";

  const [hours, minutes] = time.split(":");
  const hour = Number(hours);
  const period = hour >= 12 ? "م" : "ص";
  const formattedHour = hour % 12 || 12;

  return `${formattedHour}:${minutes} ${period}`;
};

const statsConfig = [
  {
    label: "التدريبات المتاحة",
    icon: Dumbbell,
  },
  {
    label: "الألعاب الرياضية",
    icon: Trophy,
  },
  {
    label: "أيام التدريب",
    icon: CalendarCheck,
  },
];

export default function SchedulePage() {
  const [schedules, setSchedules] = useState<TrainingSchedule[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedSport, setSelectedSport] = useState("الكل");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchSchedules = async () => {
      setLoading(true);
      setError("");

      const { data, error } = await supabase
        .from("academy_training_schedule")
        .select(`
          id,
          title,
          training_day,
          start_time,
          end_time,
          location,
          academy_sports (
            name
          )
        `)
        .eq("is_active", true)
        .order("training_day", { ascending: true });

      if (error) {
        console.error("Schedule Error:", error);
        setError("حدث خطأ أثناء تحميل التدريبات.");
        setSchedules([]);
      } else {
        setSchedules((data ?? []) as unknown as TrainingSchedule[]);
      }

      setLoading(false);
    };

    void fetchSchedules();
  }, []);

  const sports = useMemo(
    () => [
      "الكل",
      ...new Set(
        schedules
          .map((item) => item.academy_sports?.name)
          .filter((name): name is string => Boolean(name))
      ),
    ],
    [schedules]
  );

  const filteredSchedules = useMemo(() => {
    return schedules.filter((schedule) => {
      const matchesSport =
        selectedSport === "الكل" ||
        schedule.academy_sports?.name === selectedSport;

      const matchesSearch =
        schedule.title.toLowerCase().includes(search.toLowerCase()) ||
        (schedule.academy_sports?.name ?? "")
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        (schedule.location ?? "").toLowerCase().includes(search.toLowerCase());

      return matchesSport && matchesSearch;
    });
  }, [schedules, selectedSport, search]);

  const activeSports = new Set(
    schedules.map((item) => item.academy_sports?.name).filter(Boolean)
  ).size;

  const activeDays = new Set(
    schedules.map((item) => item.training_day).filter(Boolean)
  ).size;

  return (
    <main
      dir="rtl"
      className="min-h-screen overflow-hidden bg-brand-gray pb-20 pt-24"
    >
      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-primary px-4 py-20 text-white md:py-28">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full border-[40px] border-white/5" />
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full border-[50px] border-white/5" />

        <div className="relative mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm">
              <Activity size={17} />
              <span>ابدأ رحلتك الرياضية معنا</span>
            </div>

            <h1 className="text-4xl font-black leading-tight md:text-6xl">
              تدريبات تصنع
              <span className="block text-[#E5C27F]">
                أبطال المستقبل
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-white/75 md:text-lg">
              اكتشف البرامج والتدريبات الرياضية المتاحة في الأكاديمية،
              وتعرّف على مواعيد الحصص والألعاب الرياضية واختر التدريب المناسب لك.
            </p>

            <a
              href="#training-list"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-[#C6A15B] px-7 py-4 font-bold text-white transition hover:bg-[#b38c46]"
            >
              اكتشف التدريبات
              <ArrowLeft size={19} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Statistics */}
      <section className="relative z-10 mx-auto -mt-8 grid max-w-6xl grid-cols-1 gap-4 px-4 sm:grid-cols-3">
        {statsConfig.map((stat, index) => {
          const Icon = stat.icon;
          const values = [
            schedules.length,
            activeSports,
            activeDays,
          ];

          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-lg shadow-black/5"
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-brand-primary/10 text-brand-primary">
                <Icon size={27} />
              </div>

              <div>
                <p className="text-3xl font-black text-brand-dark">
                  {values[index]}
                </p>
                <p className="mt-1 text-sm text-brand-dark/55">
                  {stat.label}
                </p>
              </div>
            </motion.div>
          );
        })}
      </section>

      {/* Training list */}
      <section
        id="training-list"
        className="mx-auto max-w-6xl px-4 pt-20"
      >
        <div className="mb-8">
          <span className="font-bold text-brand-primary">
            برامجنا الرياضية
          </span>

          <h2 className="mt-3 text-3xl font-black text-brand-dark md:text-4xl">
            اكتشف التدريبات
          </h2>

          <p className="mt-3 text-sm leading-7 text-brand-dark/55 md:text-base">
            تعرّف على التدريبات المتاحة ومواعيدها وأماكن إقامتها.
          </p>
        </div>

        {/* Search and filters */}
        <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-brand-primary/10 bg-white p-4 shadow-sm md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-sm">
            <Search
              size={19}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="ابحث عن تدريب..."
              className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pr-11 pl-4 text-sm outline-none transition focus:border-brand-primary"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {sports.map((sport) => (
              <button
                key={sport}
                onClick={() => setSelectedSport(sport)}
                className={`rounded-xl px-4 py-2.5 text-sm font-bold transition ${
                  selectedSport === sport
                    ? "bg-brand-primary text-white shadow-md"
                    : "bg-gray-100 text-gray-600 hover:bg-brand-primary/10"
                }`}
              >
                {sport}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-72 animate-pulse rounded-2xl bg-white"
              />
            ))}
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-red-100 bg-white p-10 text-center text-red-600">
            {error}
          </div>
        ) : filteredSchedules.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-5 py-16 text-center">
            <Dumbbell
              size={45}
              className="mx-auto text-brand-primary/40"
            />
            <h3 className="mt-5 text-xl font-black text-brand-dark">
              لا توجد تدريبات مطابقة
            </h3>
            <p className="mt-2 text-sm text-brand-dark/50">
              جرّب تغيير البحث أو اختيار لعبة رياضية أخرى.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredSchedules.map((schedule, index) => (
              <motion.article
                key={schedule.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                className="group overflow-hidden rounded-2xl border border-brand-primary/10 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="relative flex h-36 items-center justify-center overflow-hidden bg-brand-primary">
                  <div className="absolute -left-8 -top-12 h-44 w-44 rounded-full border-[25px] border-white/5" />
                  <div className="absolute -bottom-20 -right-5 h-48 w-48 rounded-full border-[30px] border-white/5" />

                  <Dumbbell
                    size={58}
                    strokeWidth={1.3}
                    className="relative text-[#E5C27F] transition duration-500 group-hover:scale-110"
                  />

                  <span className="absolute bottom-4 right-5 rounded-lg bg-white/15 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-sm">
                    {schedule.academy_sports?.name || "تدريب رياضي"}
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-black text-brand-dark">
                    {schedule.title}
                  </h3>

                  <div className="mt-5 space-y-4">
                    <div className="flex items-center gap-3 text-sm text-brand-dark/65">
                      <CalendarDays
                        size={19}
                        className="shrink-0 text-brand-primary"
                      />
                      <span>{schedule.training_day}</span>
                    </div>

                    <div className="flex items-center gap-3 text-sm text-brand-dark/65">
                      <Clock3
                        size={19}
                        className="shrink-0 text-brand-primary"
                      />
                      <span>
                        {formatTime(schedule.start_time)} -{" "}
                        {formatTime(schedule.end_time)}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 text-sm text-brand-dark/65">
                      <MapPin
                        size={19}
                        className="shrink-0 text-brand-primary"
                      />
                      <span>
                        {schedule.location || "سيتم تحديد المكان"}
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-5">
                    <span className="text-xs font-semibold text-green-600">
                      متاح في الجدول
                    </span>
                    <span className="flex items-center gap-2 text-sm font-bold text-brand-primary">
                      تفاصيل التدريب
                      <ArrowLeft size={17} />
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </section>

      {/* Closing section */}
      <section className="mx-auto mt-20 max-w-6xl px-4">
        <div className="relative overflow-hidden rounded-3xl bg-brand-primary px-6 py-12 text-center text-white md:px-12 md:py-16">
          <div className="absolute -left-16 -top-20 h-64 w-64 rounded-full border-[35px] border-white/5" />

          <Users
            size={42}
            className="mx-auto text-[#E5C27F]"
          />

          <h2 className="mt-5 text-2xl font-black md:text-4xl">
            مستعد تبدأ رحلتك الرياضية؟
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-8 text-white/70 md:text-base">
            انضم إلى مجتمع الأكاديمية وابدأ تطوير مهاراتك الرياضية
            من خلال التدريبات المتاحة.
          </p>
        </div>
      </section>
    </main>
  );
}
