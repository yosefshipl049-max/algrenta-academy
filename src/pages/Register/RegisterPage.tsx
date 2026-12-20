
import { useMemo, useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowUpLeft,
  User,
  Phone,
  CalendarDays,
  Users,
  Trophy,
  ShieldCheck,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Mail,
} from "lucide-react";

import { supabase } from "../../lib/supabase";

const sports = [
  "كرة القدم",
  "السباحة",
  "البادل",
  "كرة السلة",
];

const plans = [
  { id: "basic", name: "الباقة الأساسية", price: 450 },
  { id: "advanced", name: "الباقة المتقدمة", price: 750 },
  { id: "premium", name: "الباقة الاحترافية", price: 1200 },
];

type FormData = {
  playerName: string;
  birthDate: string;
  gender: string;
  sport: string;
  parentName: string;
  phone: string;
  email: string;
  plan: string;
  notes: string;
};

const initialForm: FormData = {
  playerName: "",
  birthDate: "",
  gender: "",
  sport: "",
  parentName: "",
  phone: "",
  email: "",
  plan: "",
  notes: "",
};

const inputClass =
  "w-full rounded-xl border border-brand-dark/10 bg-brand-gray px-4 py-3.5 text-sm text-brand-dark outline-none transition placeholder:text-brand-dark/35 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/10";

const labelClass = "mb-2 block text-sm font-bold text-brand-dark";

export default function RegisterPage() {
  const [searchParams] = useSearchParams();
  const selectedPlan = searchParams.get("plan") || "";

  const [form, setForm] = useState<FormData>({
    ...initialForm,
    plan: plans.some((plan) => plan.id === selectedPlan)
      ? selectedPlan
      : "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const activePlan = useMemo(
    () => plans.find((plan) => plan.id === form.plan),
    [form.plan],
  );

  const playerAge = useMemo(() => {
    if (!form.birthDate) return null;

    const birth = new Date(`${form.birthDate}T00:00:00`);
    const today = new Date();

    let age = today.getFullYear() - birth.getFullYear();
    const monthDifference = today.getMonth() - birth.getMonth();

    if (
      monthDifference < 0 ||
      (monthDifference === 0 && today.getDate() < birth.getDate())
    ) {
      age--;
    }

    return age >= 0 ? age : null;
  }, [form.birthDate]);

  const needsParent = playerAge !== null && playerAge < 18;

  const updateField = (field: keyof FormData, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    setError("");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (submitting) return;

    if (
      !form.playerName.trim() ||
      !form.birthDate ||
      !form.gender ||
      !form.sport ||
      !form.plan ||
      !form.phone.trim()
    ) {
      setError("من فضلك أكمل جميع البيانات المطلوبة.");
      return;
    }

    if (playerAge === null) {
      setError("من فضلك أدخل تاريخ ميلاد صحيح.");
      return;
    }

    if (needsParent && !form.parentName.trim()) {
      setError("من فضلك أدخل اسم ولي الأمر.");
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      const { error: insertError } = await supabase
        .from("academy_registrations")
        .insert({
          player_name: form.playerName.trim(),
          birth_date: form.birthDate,
          gender: form.gender === "ذكر" ? "male" : form.gender === "أنثى" ? "female" : form.gender,
          sport: form.sport,
          parent_name: needsParent ? form.parentName.trim() : null,
          phone: form.phone.trim(),
          email: form.email.trim() || null,
          plan_id: form.plan,
          notes: form.notes.trim() || null,
          status: "pending",
        });

      if (insertError) {
        throw insertError;
      }

      setSubmitted(true);
    } catch (err) {
      console.error("Registration submission error:", err);

      const errorMessage =
        err instanceof Error ? err.message : "";

      if (
        errorMessage.toLowerCase().includes("row-level security") ||
        errorMessage.toLowerCase().includes("permission denied")
      ) {
        setError(
          "تعذر إرسال الطلب بسبب إعدادات صلاحيات قاعدة البيانات. يرجى مراجعة سياسات التسجيل.",
        );
      } else {
        setError(
          "حدث خطأ أثناء إرسال طلب التسجيل. من فضلك حاول مرة أخرى.",
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <section
        dir="rtl"
        className="flex min-h-screen items-center justify-center bg-brand-gray px-3 py-28 min-[576px]:px-4 md:px-[18px] min-[993px]:px-5"
      >
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-xl rounded-3xl border border-brand-dark/10 bg-white p-7 text-center shadow-xl shadow-brand-dark/5 sm:p-12"
        >
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-brand-primary/10">
            <CheckCircle2 size={42} className="text-brand-primary" />
          </div>

          <h1 className="mt-7 text-2xl font-black text-brand-dark sm:text-3xl">
            تم تسجيل بياناتك بنجاح
          </h1>

          <p className="mx-auto mt-4 max-w-md text-sm leading-8 text-brand-dark/60">
            تم استلام طلب التسجيل وحفظ بياناتك بنجاح.
            سيقوم فريق الأكاديمية بالتواصل معك لاستكمال إجراءات الاشتراك.
          </p>

          <div className="mt-7 rounded-2xl bg-brand-gray p-5 text-right">
            <p className="text-sm font-bold text-brand-dark">
              ملخص طلب التسجيل
            </p>

            <div className="mt-4 space-y-3 text-sm text-brand-dark/65">
              <p>اللاعب: {form.playerName}</p>
              <p>اللعبة: {form.sport}</p>
              <p>الباقة: {activePlan?.name}</p>
              <p>رقم التواصل: {form.phone}</p>
              {activePlan && (
                <p className="font-bold text-brand-primary">
                  قيمة الاشتراك: {activePlan.price.toLocaleString("ar-EG")} جنيه / شهر
                </p>
              )}
            </div>
          </div>

          <Link
            to="/"
            className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-xl bg-brand-primary px-6 py-4 text-sm font-bold text-brand-gray transition hover:bg-brand-primary/90"
          >
            العودة للرئيسية
            <ArrowLeft size={18} />
          </Link>
        </motion.div>
      </section>
    );
  }

  return (
    <section
      dir="rtl"
      className="min-h-screen bg-brand-gray px-3 pb-20 pt-28 min-[576px]:px-4 md:px-[18px] min-[993px]:px-5"
    >
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto mb-12 max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-primary/10 px-4 py-2 text-xs font-bold text-brand-primary">
            <User size={15} />
            انضم إلى عائلة القريتا
          </span>

          <h1 className="mt-6 text-3xl font-black leading-tight text-brand-dark sm:text-4xl lg:text-5xl">
            ابدأ رحلتك الرياضية
            <span className="mt-2 block text-brand-primary">
              وسجل معنا الآن
            </span>
          </h1>

          <p className="mt-5 text-sm leading-8 text-brand-dark/60 sm:text-base">
            املأ بيانات التسجيل وسنساعدك في اختيار التجربة الرياضية المناسبة لك.
          </p>
        </motion.div>

        <div className="grid items-start gap-7 lg:grid-cols-[1fr_340px]">
          {/* Registration Form */}
          <motion.form
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            onSubmit={handleSubmit}
            className="rounded-3xl border border-brand-dark/10 bg-white p-5 shadow-sm shadow-brand-dark/5 sm:p-8 lg:p-9"
          >
            {/* Player Information */}
            <div className="mb-9">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-primary/10 text-brand-primary">
                  <User size={21} />
                </div>

                <div>
                  <h2 className="font-black text-brand-dark">
                    بيانات اللاعب
                  </h2>
                  <p className="mt-1 text-xs text-brand-dark/45">
                    البيانات الشخصية الأساسية
                  </p>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className={labelClass}>الاسم بالكامل *</label>
                  <input
                    className={inputClass}
                    placeholder="اكتب اسم اللاعب بالكامل"
                    value={form.playerName}
                    onChange={(e) => updateField("playerName", e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label className={labelClass}>تاريخ الميلاد *</label>
                  <div className="relative">
                    <CalendarDays
                      size={18}
                      className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-brand-dark/40"
                    />
                    <input
                      type="date"
                      className={inputClass}
                      value={form.birthDate}
                      onChange={(e) => updateField("birthDate", e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>النوع *</label>
                  <div className="relative">
                    <select
                      className={`${inputClass} appearance-none`}
                      value={form.gender}
                      onChange={(e) => updateField("gender", e.target.value)}
                      required
                    >
                      <option value="">اختر النوع</option>
                      <option value="ذكر">ذكر</option>
                      <option value="أنثى">أنثى</option>
                    </select>
                    <ChevronDown
                      size={17}
                      className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-brand-dark/40"
                    />
                  </div>
                </div>

                {playerAge !== null && (
                  <div className="sm:col-span-2 rounded-xl bg-brand-gray p-4 text-sm text-brand-dark/65">
                    العمر المحسوب:{" "}
                    <span className="font-bold text-brand-primary">
                      {playerAge} سنة
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="my-8 h-px bg-brand-dark/10" />

            {/* Sport */}
            <div className="mb-9">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-primary/10 text-brand-primary">
                  <Trophy size={21} />
                </div>

                <div>
                  <h2 className="font-black text-brand-dark">
                    اختيار النشاط الرياضي
                  </h2>
                  <p className="mt-1 text-xs text-brand-dark/45">
                    اختر اللعبة التي ترغب في ممارستها
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {sports.map((sport) => (
                  <button
                    type="button"
                    key={sport}
                    onClick={() => updateField("sport", sport)}
                    className={`rounded-xl border px-3 py-4 text-sm font-bold transition ${
                      form.sport === sport
                        ? "border-brand-primary bg-brand-primary/10 text-brand-primary"
                        : "border-brand-dark/10 bg-brand-gray text-brand-dark/65 hover:border-brand-primary/40"
                    }`}
                  >
                    {sport}
                  </button>
                ))}
              </div>
              <input
                type="text"
                value={form.sport}
                required
                className="sr-only"
                tabIndex={-1}
                onChange={() => {}}
              />
            </div>

            <div className="my-8 h-px bg-brand-dark/10" />

            {/* Parent Information */}
            <AnimatePresence>
              {needsParent && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mb-9 overflow-hidden"
                >
                  <div className="mb-6 flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-primary/10 text-brand-primary">
                      <Users size={21} />
                    </div>

                    <div>
                      <h2 className="font-black text-brand-dark">
                        بيانات ولي الأمر
                      </h2>
                      <p className="mt-1 text-xs text-brand-dark/45">
                        مطلوبة للاعبين أقل من 18 سنة
                      </p>
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>اسم ولي الأمر *</label>
                    <input
                      className={inputClass}
                      placeholder="اسم ولي الأمر بالكامل"
                      value={form.parentName}
                      onChange={(e) => updateField("parentName", e.target.value)}
                      required
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Contact */}
            <div className="mb-9">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-primary/10 text-brand-primary">
                  <Phone size={21} />
                </div>

                <div>
                  <h2 className="font-black text-brand-dark">
                    بيانات التواصل
                  </h2>
                  <p className="mt-1 text-xs text-brand-dark/45">
                    حتى نتمكن من التواصل معك
                  </p>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>رقم الهاتف *</label>
                  <input
                    type="tel"
                    dir="ltr"
                    className={`${inputClass} text-right`}
                    placeholder="01xxxxxxxxx"
                    value={form.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label className={labelClass}>البريد الإلكتروني</label>
                  <div className="relative">
                    <Mail
                      size={17}
                      className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-brand-dark/40"
                    />
                    <input
                      type="email"
                      dir="ltr"
                      className={`${inputClass} text-right`}
                      placeholder="example@email.com"
                      value={form.email}
                      onChange={(e) => updateField("email", e.target.value)}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="my-8 h-px bg-brand-dark/10" />

            {/* Plan */}
            <div className="mb-9">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-primary/10 text-brand-primary">
                  <ClipboardCheck size={21} />
                </div>

                <div>
                  <h2 className="font-black text-brand-dark">
                    الباقة المناسبة
                  </h2>
                  <p className="mt-1 text-xs text-brand-dark/45">
                    اختر الباقة التي تناسب أهدافك
                  </p>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {plans.map((plan) => (
                  <button
                    type="button"
                    key={plan.id}
                    onClick={() => updateField("plan", plan.id)}
                    className={`rounded-xl border p-4 text-right transition ${
                      form.plan === plan.id
                        ? "border-brand-primary bg-brand-primary/5"
                        : "border-brand-dark/10 hover:border-brand-primary/40"
                    }`}
                  >
                    <span className="block text-sm font-bold text-brand-dark">
                      {plan.name}
                    </span>
                    <span className="mt-3 block text-lg font-black text-brand-primary">
                      {plan.price.toLocaleString("ar-EG")}
                      <span className="mr-1 text-xs font-medium">جنيه</span>
                    </span>
                    <span className="mt-1 block text-xs text-brand-dark/45">
                      شهريًا
                    </span>
                  </button>
                ))}
              </div>
              <input
                type="text"
                value={form.plan}
                required
                className="sr-only"
                tabIndex={-1}
                onChange={() => {}}
              />
            </div>

            {/* Notes */}
            <div>
              <label className={labelClass}>
                ملاحظات إضافية (اختياري)
              </label>
              <textarea
                rows={4}
                className={`${inputClass} resize-none`}
                placeholder="هل لديك أي استفسارات أو معلومات إضافية؟"
                value={form.notes}
                onChange={(e) => updateField("notes", e.target.value)}
              />
            </div>

            {/* Error */}
            {error && (
              <div
                role="alert"
                className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-7 text-red-700"
              >
                {error}
              </div>
            )}

            {/* Submit */}
            <div className="mt-8">
              <button
                type="submit"
                disabled={submitting}
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-brand-primary px-6 py-4 text-sm font-bold text-brand-gray transition hover:bg-brand-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? "جارٍ إرسال طلب التسجيل..." : "إرسال طلب التسجيل"}
                {!submitting && <ArrowLeft size={19} />}
              </button>

              <p className="mt-4 flex items-center justify-center gap-2 text-center text-xs leading-6 text-brand-dark/45">
                <ShieldCheck size={15} />
                بياناتك تستخدم لغرض التسجيل والتواصل فقط.
              </p>
            </div>
          </motion.form>

          {/* Side Summary */}
          <motion.aside
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-5 lg:sticky lg:top-28"
          >
            <div className="overflow-hidden rounded-3xl bg-brand-primary p-6 text-brand-gray sm:p-7">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-gray/10">
                <Trophy size={24} />
              </div>

              <h3 className="mt-6 text-xl font-black">
                خطوتك الأولى نحو التميز
              </h3>

              <p className="mt-3 text-sm leading-8 text-brand-gray/70">
                انضم إلى أكاديمية القريتا وابدأ تطوير مهاراتك الرياضية
                داخل بيئة تدريب منظمة.
              </p>

              <div className="mt-7 space-y-4">
                {[
                  "تدريب منظم",
                  "متابعة مستمرة",
                  "تطوير المهارات",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 text-sm">
                    <CheckCircle2 size={18} />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-brand-dark/10 bg-white p-6">
              <h3 className="font-black text-brand-dark">
                ملخص اختيارك
              </h3>

              <div className="mt-5 space-y-4 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-brand-dark/50">النشاط الرياضي</span>
                  <span className="font-bold text-brand-dark">
                    {form.sport || "لم يتم الاختيار"}
                  </span>
                </div>

                <div className="h-px bg-brand-dark/10" />

                <div className="flex items-center justify-between gap-3">
                  <span className="text-brand-dark/50">الباقة</span>
                  <span className="font-bold text-brand-dark">
                    {activePlan?.name || "لم يتم الاختيار"}
                  </span>
                </div>

                <div className="h-px bg-brand-dark/10" />

                <div className="flex items-center justify-between gap-3">
                  <span className="text-brand-dark/50">الاشتراك الشهري</span>
                  <span className="font-black text-brand-primary">
                    {activePlan
                      ? `${activePlan.price.toLocaleString("ar-EG")} جنيه`
                      : "—"}
                  </span>
                </div>
              </div>

              <Link
                to="/subscriptions"
                className="mt-6 flex items-center justify-center gap-2 rounded-xl border border-brand-primary/20 py-3 text-xs font-bold text-brand-primary transition hover:bg-brand-primary/5"
              >
                عرض تفاصيل الباقات
                <ArrowUpLeft size={16} />
              </Link>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
