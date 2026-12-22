import { useCallback, useEffect, useMemo, useState } from "react";
import newsStadium from "../../assets/images/Stadium Lights Under Stormy Skies.png";
import {
  ArrowLeft,
  CalendarDays,
  Search,
  X,
  Newspaper,
  RefreshCw,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { supabase } from "../../lib/supabase";

type NewsArticle = {
  id: string;
  title: string;
  slug: string | null;
  excerpt: string | null;
  content: string | null;
  image_url: string | null;
  is_published: boolean;
  published_at: string | null;
  created_at: string;
};

const reveal = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const formatDate = (date: string | null) => {
  if (!date) return "تاريخ غير محدد";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "تاريخ غير محدد";
  }

  return new Intl.DateTimeFormat("ar-EG", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(parsedDate);
};

export default function NewsPage() {
  const [news, setNews] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedNews, setSelectedNews] = useState<NewsArticle | null>(null);

  // تحميل الأخبار من قاعدة البيانات
  const loadNews = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const { data, error: fetchError } = await supabase
        .from("academy_news")
        .select("*")
        .eq("is_published", true)
        .order("published_at", {
          ascending: false,
          nullsFirst: false,
        });

      if (fetchError) throw fetchError;

      setNews((data ?? []) as NewsArticle[]);
    } catch (err) {
      console.error("News Loading Error:", err);

      setError(
        err instanceof Error ? err.message : "حدث خطأ أثناء تحميل الأخبار.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadNews();
  }, [loadNews]);

  // البحث في الأخبار
  const filteredNews = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) return news;

    return news.filter((article) => {
      return (
        article.title?.toLowerCase().includes(query) ||
        article.excerpt?.toLowerCase().includes(query) ||
        article.content?.toLowerCase().includes(query)
      );
    });
  }, [news, searchQuery]);

  const featuredNews = filteredNews[0];
  const remainingNews = filteredNews.slice(1);

  return (
    <main dir="rtl" className="overflow-hidden bg-brand-gray text-brand-dark">
      {/* HERO */}
      <section
        className="relative isolate flex min-h-[600px] items-center overflow-hidden bg-cover bg-center pt-32 pb-20 text-white"
        style={{ backgroundImage: `url(${newsStadium})` }}
      >
        <div className="absolute inset-0 -z-10 bg-gradient-to-l from-[#10151d]/95 via-[#10151d]/75 to-[#10151d]/30" />

        <div className="mx-auto w-full max-w-[1400px] px-5">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <span className="mb-6 block font-bold tracking-[3px] text-brand-primary">
              AL GRENTA ACADEMY
            </span>

            <h1 className="text-5xl leading-tight font-black sm:text-7xl">
              كل ما يحدث
              <br />
              <span className="text-brand-primary">داخل الأكاديمية</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-9 text-white/80 sm:text-lg">
              اكتشف آخر أخبارنا، وتابع إنجازات لاعبينا والفعاليات والبطولات وأهم
              المستجدات الرياضية.
            </p>

            <a
              href="#news"
              className="mt-9 inline-flex items-center gap-3 bg-brand-primary px-8 py-4 font-black text-white transition hover:bg-white hover:text-black"
            >
              اكتشف الأخبار
              <ArrowLeft size={20} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* NEWS SECTION */}
      <section id="news" className="scroll-mt-24 py-20 sm:py-28">
        <div className="mx-auto w-full max-w-[1500px] px-4 md:px-8">
          {/* SECTION HEADER */}
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <span className="text-xs font-black tracking-[0.2em] text-brand-primary">
                LATEST NEWS
              </span>

              <h2 className="mt-5 text-3xl font-black sm:text-5xl">
                آخر الأخبار والتحديثات
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-8 text-brand-dark/55 sm:text-base">
                اكتشف أحدث المستجدات والأنشطة الرياضية والأخبار الخاصة
                بالأكاديمية.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-3 border-r-2 border-brand-primary pr-4">
                <span className="font-display text-4xl font-black text-brand-primary">
                  {filteredNews.length.toString().padStart(2, "0")}
                </span>

                <span className="text-xs font-bold text-brand-dark/50">
                  خبر متاح
                </span>
              </div>

              <button
                type="button"
                onClick={loadNews}
                disabled={loading}
                className="flex h-12 w-12 items-center justify-center border border-brand-dark/10 transition hover:border-brand-primary hover:text-brand-primary disabled:opacity-50"
                aria-label="تحديث الأخبار"
              >
                <RefreshCw
                  size={18}
                  className={loading ? "animate-spin" : ""}
                />
              </button>
            </div>
          </div>

          {/* SEARCH */}
          <div className="mt-12 flex flex-col gap-5 border-y border-brand-dark/10 py-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-md">
              <Search
                size={19}
                className="absolute top-1/2 right-4 -translate-y-1/2 text-brand-dark/40"
              />

              <input
                type="text"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="ابحث في الأخبار..."
                className="h-14 w-full border border-brand-dark/10 bg-transparent pr-12 pl-12 text-sm outline-none transition placeholder:text-brand-dark/35 focus:border-brand-primary"
              />

              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute top-1/2 left-4 -translate-y-1/2 text-brand-dark/40 hover:text-brand-primary"
                  aria-label="مسح البحث"
                >
                  <X size={18} />
                </button>
              )}
            </div>

            <p className="text-xs font-bold text-brand-dark/40">
              أحدث أخبار الأكاديمية أولًا
            </p>
          </div>

          {/* LOADING */}
          {loading && (
            <div className="flex min-h-[400px] flex-col items-center justify-center">
              <RefreshCw
                size={35}
                className="animate-spin text-brand-primary"
              />

              <p className="mt-5 text-sm font-bold text-brand-dark/50">
                جاري تحميل الأخبار...
              </p>
            </div>
          )}

          {/* ERROR */}
          {!loading && error && (
            <div className="flex min-h-[350px] flex-col items-center justify-center border border-red-200 px-5 text-center">
              <X size={38} className="text-red-500" />

              <h3 className="mt-5 text-xl font-black">تعذر تحميل الأخبار</h3>

              <p className="mt-3 max-w-lg text-sm leading-8 text-red-500">
                {error}
              </p>

              <button
                type="button"
                onClick={loadNews}
                className="mt-7 bg-brand-primary px-7 py-3 text-sm font-bold text-brand-gray transition hover:bg-brand-dark"
              >
                إعادة المحاولة
              </button>
            </div>
          )}

          {/* EMPTY */}
          {!loading && !error && filteredNews.length === 0 && (
            <div className="flex min-h-[400px] flex-col items-center justify-center border border-brand-dark/10 px-5 text-center">
              <div className="flex h-20 w-20 items-center justify-center border border-brand-primary/20 text-brand-primary">
                {searchQuery ? <Search size={35} /> : <Newspaper size={38} />}
              </div>

              <h3 className="mt-7 text-2xl font-black">
                {searchQuery
                  ? "لا توجد نتائج مطابقة"
                  : "لا توجد أخبار منشورة حاليًا"}
              </h3>

              <p className="mt-3 max-w-md text-sm leading-8 text-brand-dark/50">
                {searchQuery
                  ? "جرّب البحث بكلمات مختلفة."
                  : "ستظهر أخبار الأكاديمية هنا بمجرد نشرها من لوحة التحكم."}
              </p>

              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="mt-6 bg-brand-primary px-6 py-3 text-sm font-bold text-brand-gray"
                >
                  عرض كل الأخبار
                </button>
              )}
            </div>
          )}

          {/* NEWS CONTENT */}
          {!loading && !error && filteredNews.length > 0 && (
            <div className="mt-12">
              {/* FEATURED NEWS */}
              {featuredNews && (
                <motion.article
                  key={featuredNews.id}
                  variants={reveal}
                  initial="hidden"
                  animate="visible"
                  className="group grid overflow-hidden border border-brand-dark/10 bg-white lg:grid-cols-2"
                >
                  <div className="relative min-h-[280px] overflow-hidden bg-brand-dark sm:min-h-[420px]">
                    {featuredNews.image_url ? (
                      <img
                        src={featuredNews.image_url}
                        alt={featuredNews.title}
                        className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center text-brand-primary/50">
                        <Newspaper size={100} strokeWidth={1} />
                      </div>
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/65 to-transparent" />

                    <span className="absolute top-6 right-6 bg-brand-primary px-5 py-3 text-xs font-black text-brand-gray">
                      الخبر الأحدث
                    </span>

                    <span className="absolute right-6 bottom-6 flex items-center gap-2 text-xs font-bold text-white">
                      <CalendarDays size={16} />
                      {formatDate(
                        featuredNews.published_at || featuredNews.created_at,
                      )}
                    </span>
                  </div>

                  <div className="flex flex-col justify-center p-7 sm:p-12 lg:p-14">
                    <span className="text-xs font-black tracking-[0.2em] text-brand-primary">
                      FEATURED STORY
                    </span>

                    <h3 className="mt-6 text-2xl leading-[1.6] font-black sm:text-4xl">
                      {featuredNews.title}
                    </h3>

                    <p className="mt-6 line-clamp-4 text-sm leading-9 text-brand-dark/55 sm:text-base">
                      {featuredNews.excerpt ||
                        featuredNews.content ||
                        "تابع تفاصيل هذا الخبر من الأكاديمية."}
                    </p>

                    <div className="mt-9">
                      <button
                        type="button"
                        onClick={() => setSelectedNews(featuredNews)}
                        className="group/button inline-flex items-center gap-4 border-b-2 border-brand-primary pb-3 text-sm font-black transition hover:text-brand-primary"
                      >
                        اقرأ الخبر كاملًا
                        <ArrowLeft
                          size={19}
                          className="transition group-hover/button:-translate-x-2"
                        />
                      </button>
                    </div>
                  </div>
                </motion.article>
              )}

              {/* OTHER NEWS */}
              {remainingNews.length > 0 && (
                <div className="mt-20">
                  <div className="mb-10 flex items-end justify-between gap-4">
                    <div>
                      <span className="text-xs font-black tracking-[0.2em] text-brand-primary">
                        MORE STORIES
                      </span>

                      <h3 className="mt-3 text-2xl font-black sm:text-3xl">
                        المزيد من الأخبار
                      </h3>
                    </div>

                    <span className="text-xs font-bold text-brand-dark/40">
                      {remainingNews.length} خبر
                    </span>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {remainingNews.map((article, index) => (
                      <motion.article
                        key={article.id}
                        variants={reveal}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.5,
                          delay: (index % 3) * 0.1,
                        }}
                        className="group overflow-hidden border border-brand-dark/10 bg-white transition duration-500 hover:-translate-y-2 hover:border-brand-primary/40"
                      >
                        <div className="relative aspect-[16/10] overflow-hidden bg-brand-dark">
                          {article.image_url ? (
                            <img
                              src={article.image_url}
                              alt={article.title}
                              loading="lazy"
                              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center text-brand-primary/50">
                              <Newspaper size={65} strokeWidth={1} />
                            </div>
                          )}

                          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/40 to-transparent" />

                          <span className="absolute bottom-4 right-4 flex items-center gap-2 text-xs font-bold text-white">
                            <CalendarDays size={15} />
                            {formatDate(
                              article.published_at || article.created_at,
                            )}
                          </span>
                        </div>

                        <div className="p-6 sm:p-7">
                          <h4 className="line-clamp-2 text-xl leading-[1.6] font-black transition group-hover:text-brand-primary">
                            {article.title}
                          </h4>

                          <p className="mt-4 line-clamp-3 text-sm leading-8 text-brand-dark/55">
                            {article.excerpt ||
                              article.content ||
                              "تابع تفاصيل هذا الخبر من الأكاديمية."}
                          </p>

                          <div className="mt-7 flex items-center justify-between border-t border-brand-dark/10 pt-5">
                            <button
                              type="button"
                              onClick={() => setSelectedNews(article)}
                              className="flex items-center gap-3 text-xs font-black text-brand-primary transition hover:gap-5"
                            >
                              اقرأ المزيد
                              <ArrowLeft size={17} />
                            </button>

                            <Newspaper
                              size={20}
                              className="text-brand-primary/40"
                            />
                          </div>
                        </div>
                      </motion.article>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* NEWS DETAILS MODAL */}
      <AnimatePresence>
        {selectedNews && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedNews(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-brand-dark/80 p-3 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 35, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 25, scale: 0.97 }}
              transition={{ duration: 0.25 }}
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto bg-brand-gray"
            >
              <button
                type="button"
                onClick={() => setSelectedNews(null)}
                aria-label="إغلاق الخبر"
                className="absolute top-4 left-4 z-10 flex h-11 w-11 items-center justify-center bg-brand-dark text-white transition hover:bg-brand-primary"
              >
                <X size={22} />
              </button>

              {selectedNews.image_url && (
                <div className="relative max-h-[420px] overflow-hidden bg-brand-dark">
                  <img
                    src={selectedNews.image_url}
                    alt={selectedNews.title}
                    className="max-h-[420px] w-full object-cover"
                  />
                </div>
              )}

              <div className="p-6 sm:p-12">
                <div className="flex items-center gap-2 text-xs font-bold text-brand-primary">
                  <CalendarDays size={16} />
                  {formatDate(
                    selectedNews.published_at || selectedNews.created_at,
                  )}
                </div>

                <h2 className="mt-6 text-2xl leading-[1.6] font-black sm:text-4xl">
                  {selectedNews.title}
                </h2>

                {selectedNews.excerpt && (
                  <p className="mt-6 border-r-4 border-brand-primary pr-5 text-base leading-9 font-bold text-brand-dark/60">
                    {selectedNews.excerpt}
                  </p>
                )}

                <div className="mt-8 whitespace-pre-line text-sm leading-10 text-brand-dark/75 sm:text-base">
                  {selectedNews.content ||
                    selectedNews.excerpt ||
                    "لا يوجد محتوى إضافي لهذا الخبر."}
                </div>

                <div className="mt-10 border-t border-brand-dark/10 pt-6">
                  <button
                    type="button"
                    onClick={() => setSelectedNews(null)}
                    className="inline-flex items-center gap-3 bg-brand-primary px-7 py-4 text-sm font-black text-brand-gray transition hover:bg-brand-dark"
                  >
                    إغلاق الخبر
                    <X size={17} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
