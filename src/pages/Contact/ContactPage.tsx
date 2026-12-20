
import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowUpLeft,
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  User,
  Send,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Users,
  Trophy,
} from "lucide-react";
import { Link } from "react-router-dom";

type ContactForm = {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
};

const initialForm: ContactForm = {
  name: "",
  phone: "",
  email: "",
  subject: "",
  message: "",
};

const contactMethods = [
  {
    icon: Phone,
    title: "اتصل بنا",
    description: "للاستفسارات والتواصل المباشر",
    value: "سيتم إضافة رقم الهاتف",
  },
  {
    icon: Mail,
    title: "البريد الإلكتروني",
    description: "راسلنا في أي وقت",
    value: "سيتم إضافة البريد الإلكتروني",
  },
  {
    icon: MapPin,
    title: "موقع الأكاديمية",
    description: "تعرف على موقعنا",
    value: "سيتم إضافة العنوان",
  },
];

const faqs = [
  {
    question: "كيف يمكنني التسجيل في الأكاديمية؟",
    answer:
      "يمكنك زيارة صفحة الاشتراكات واختيار الباقة المناسبة، ثم استكمال بيانات التسجيل من خلال نموذج التسجيل.",
  },
  {
    question: "هل يمكنني الاستفسار عن الألعاب الرياضية؟",
    answer:
      "بالتأكيد، يمكنك إرسال استفسارك من خلال نموذج التواصل وسنساعدك في معرفة التفاصيل المتاحة.",
  },
  {
    question: "كيف أعرف مواعيد التدريبات؟",
    answer:
      "يمكنك زيارة صفحة الجدول لمعرفة مواعيد الأنشطة والتدريبات المتاحة.",
  },
];

const inputClass =
  "w-full rounded-xl border border-brand-dark/10 bg-brand-gray px-4 py-3.5 text-sm text-brand-dark outline-none transition placeholder:text-brand-dark/35 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/10";

const labelClass = "mb-2 block text-sm font-bold text-brand-dark";

export default function ContactPage() {
  const [form, setForm] = useState<ContactForm>(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const updateField = (field: keyof ContactForm, value: string) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (
      !form.name.trim() ||
      !form.phone.trim() ||
      !form.subject ||
      !form.message.trim()
    ) {
      return;
    }

    setSubmitted(true);
  };

  const resetForm = () => {
    setForm(initialForm);
    setSubmitted(false);
  };

  return (
    <main dir="rtl" className="overflow-hidden bg-brand-gray">
      {/* Hero */}
      <section className="relative px-3 pb-16 pt-36 min-[576px]:px-4 md:px-[18px] min-[993px]:px-5 lg:pb-24">
        <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-brand-primary/5 blur-3xl" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-primary/10 px-4 py-2 text-xs font-bold text-brand-primary">
              <MessageCircle size={15} />
              نحن نسمعك ونهتم برأيك
            </span>

            <h1 className="mt-7 text-4xl font-black leading-[1.35] text-brand-dark sm:text-5xl lg:text-6xl">
              دعنا نبدأ
              <span className="block text-brand-primary">
                حوارًا جديدًا.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-9 text-brand-dark/60 sm:text-base">
              لديك سؤال عن الأكاديمية أو البرامج التدريبية؟ فريقنا هنا
              لمساعدتك والإجابة عن استفساراتك. أرسل لنا رسالتك وسنتواصل معك.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#contact-form"
                className="inline-flex items-center gap-3 rounded-xl bg-brand-primary px-6 py-4 text-sm font-bold text-brand-gray transition hover:bg-brand-primary/90"
              >
                أرسل رسالة الآن
                <ArrowLeft size={18} />
              </a>

              <Link
                to="/subscriptions"
                className="inline-flex items-center gap-2 rounded-xl border border-brand-dark/10 px-6 py-4 text-sm font-bold text-brand-dark transition hover:border-brand-primary/30 hover:text-brand-primary"
              >
                استكشف الاشتراكات
                <ArrowUpLeft size={17} />
              </Link>
            </div>
          </motion.div>

          {/* Hero Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-[2rem] bg-brand-primary p-7 text-brand-gray sm:p-10">
              <div className="absolute -left-16 -top-16 h-56 w-56 rounded-full border border-brand-gray/10" />
              <div className="absolute -left-7 -top-7 h-40 w-40 rounded-full border border-brand-gray/10" />

              <div className="relative">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-brand-gray/20 bg-brand-gray/10">
                  <MessageCircle size={30} />
                </div>

                <p className="mt-10 text-xs font-bold tracking-widest text-brand-gray/60">
                  ALQURTA ACADEMY
                </p>

                <h2 className="mt-4 max-w-sm text-3xl font-black leading-relaxed sm:text-4xl">
                  كل بداية عظيمة تبدأ بخطوة وتواصل.
                </h2>

                <p className="mt-5 max-w-sm text-sm leading-8 text-brand-gray/65">
                  نحن هنا لمساعدتك في اتخاذ خطوتك الرياضية القادمة.
                </p>

                <div className="mt-10 flex items-center gap-3 border-t border-brand-gray/15 pt-6">
                  <div className="flex -space-x-2 space-x-reverse">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-brand-primary bg-brand-gray/15">
                      <User size={17} />
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-brand-primary bg-brand-gray/15">
                      <Phone size={16} />
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-brand-primary bg-brand-gray/15">
                      <Mail size={16} />
                    </span>
                  </div>

                  <span className="text-xs font-medium text-brand-gray/70">
                    تواصل معنا بالطريقة المناسبة لك
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="px-3 pb-20 min-[576px]:px-4 md:px-[18px] min-[993px]:px-5">
        <div className="mx-auto max-w-6xl">
          <div className="mb-9">
            <span className="text-xs font-bold text-brand-primary">
              قنوات التواصل
            </span>
            <h2 className="mt-3 text-2xl font-black text-brand-dark sm:text-3xl">
              نحن أقرب إليك
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {contactMethods.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group rounded-2xl border border-brand-dark/10 bg-white p-6 transition hover:-translate-y-1 hover:border-brand-primary/30 hover:shadow-lg hover:shadow-brand-dark/5"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-primary/10 text-brand-primary transition group-hover:bg-brand-primary group-hover:text-brand-gray">
                    <Icon size={22} />
                  </div>

                  <h3 className="mt-6 font-black text-brand-dark">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-xs text-brand-dark/50">
                    {item.description}
                  </p>

                  <p className="mt-4 text-sm font-bold text-brand-primary">
                    {item.value}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section
        id="contact-form"
        className="scroll-mt-24 px-3 pb-20 min-[576px]:px-4 md:px-[18px] min-[993px]:px-5"
      >
        <div className="mx-auto grid max-w-6xl gap-7 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-3xl bg-brand-dark p-7 text-brand-gray sm:p-9">
            <span className="text-xs font-bold text-brand-gray/50">
              تواصل معنا
            </span>

            <h2 className="mt-5 text-3xl font-black leading-relaxed">
              يسعدنا أن
              <span className="block text-brand-gray/60">
                نسمع منك.
              </span>
            </h2>

            <p className="mt-5 text-sm leading-8 text-brand-gray/60">
              اكتب لنا ما تريد معرفته، وسنكون سعداء بمساعدتك وتوجيهك إلى
              المعلومات المناسبة.
            </p>

            <div className="mt-10 space-y-6 border-t border-brand-gray/10 pt-7">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-gray/10">
                  <Clock size={20} />
                </div>
                <div>
                  <h3 className="text-sm font-bold">استفساراتك تهمنا</h3>
                  <p className="mt-2 text-xs leading-6 text-brand-gray/50">
                    أرسل استفسارك وسنقوم بمتابعته عند تفعيل استقبال الرسائل.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-gray/10">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <h3 className="text-sm font-bold">خصوصية بياناتك</h3>
                  <p className="mt-2 text-xs leading-6 text-brand-gray/50">
                    نستخدم بيانات التواصل للرد على استفسارك فقط.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 flex gap-3 border-t border-brand-gray/10 pt-7">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand-gray/15 text-brand-gray/70">
                <MessageCircle size={18} />
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand-gray/15 text-brand-gray/70">
                <Mail size={18} />
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand-gray/15 text-brand-gray/70">
                <Phone size={18} />
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-brand-dark/10 bg-white p-5 shadow-sm shadow-brand-dark/5 sm:p-9">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex min-h-[480px] flex-col items-center justify-center text-center"
                >
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-brand-primary/10 text-brand-primary">
                    <CheckCircle2 size={42} />
                  </div>

                  <h3 className="mt-7 text-2xl font-black text-brand-dark">
                    تم تجهيز رسالتك بنجاح
                  </h3>

                  <p className="mt-4 max-w-sm text-sm leading-8 text-brand-dark/55">
                    هذه رسالة تأكيد تجريبية للواجهة. لم يتم إرسال الرسالة
                    إلى الأكاديمية بعد، وسيتم تفعيل الإرسال عند ربط النموذج بالخادم.
                  </p>

                  <button
                    type="button"
                    onClick={resetForm}
                    className="mt-8 inline-flex items-center gap-3 rounded-xl bg-brand-primary px-7 py-4 text-sm font-bold text-brand-gray transition hover:bg-brand-primary/90"
                  >
                    إرسال رسالة أخرى
                    <ArrowLeft size={18} />
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div>
                    <span className="text-xs font-bold text-brand-primary">
                      نموذج التواصل
                    </span>

                    <h2 className="mt-3 text-2xl font-black text-brand-dark">
                      أرسل لنا رسالة
                    </h2>

                    <p className="mt-3 text-sm leading-7 text-brand-dark/50">
                      املأ البيانات التالية وسنكون سعداء باستقبال استفسارك.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                    <div>
                      <label className={labelClass}>الاسم بالكامل *</label>
                      <div className="relative">
                        <User
                          size={17}
                          className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-brand-dark/35"
                        />
                        <input
                          className={`${inputClass} pr-11`}
                          placeholder="اكتب اسمك"
                          value={form.name}
                          onChange={(e) => updateField("name", e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label className={labelClass}>رقم الهاتف *</label>
                        <div className="relative">
                          <Phone
                            size={17}
                            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-brand-dark/35"
                          />
                          <input
                            type="tel"
                            dir="ltr"
                            className={`${inputClass} pr-11 text-right`}
                            placeholder="01xxxxxxxxx"
                            value={form.phone}
                            onChange={(e) => updateField("phone", e.target.value)}
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <label className={labelClass}>
                          البريد الإلكتروني
                        </label>
                        <div className="relative">
                          <Mail
                            size={17}
                            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-brand-dark/35"
                          />
                          <input
                            type="email"
                            dir="ltr"
                            className={`${inputClass} pr-11 text-right`}
                            placeholder="example@email.com"
                            value={form.email}
                            onChange={(e) => updateField("email", e.target.value)}
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className={labelClass}>موضوع الرسالة *</label>
                      <select
                        className={inputClass}
                        value={form.subject}
                        onChange={(e) => updateField("subject", e.target.value)}
                        required
                      >
                        <option value="">اختر موضوع الرسالة</option>
                        <option value="الاشتراكات والباقات">الاشتراكات والباقات</option>
                        <option value="الألعاب الرياضية">الألعاب الرياضية</option>
                        <option value="مواعيد التدريب">مواعيد التدريب</option>
                        <option value="التسجيل في الأكاديمية">التسجيل في الأكاديمية</option>
                        <option value="استفسار آخر">استفسار آخر</option>
                      </select>
                    </div>

                    <div>
                      <label className={labelClass}>تفاصيل الرسالة *</label>
                      <textarea
                        rows={5}
                        className={`${inputClass} resize-none`}
                        placeholder="اكتب رسالتك أو استفسارك هنا..."
                        value={form.message}
                        onChange={(e) => updateField("message", e.target.value)}
                        required
                      />
                    </div>

                    <button
                      type="submit"
                      className="group flex w-full items-center justify-center gap-3 rounded-xl bg-brand-primary px-6 py-4 text-sm font-bold text-brand-gray transition hover:bg-brand-primary/90"
                    >
                      إرسال الرسالة
                      <Send
                        size={18}
                        className="transition group-hover:-translate-x-1"
                      />
                    </button>

                    <p className="flex items-center justify-center gap-2 text-center text-xs text-brand-dark/40">
                      <ShieldCheck size={15} />
                      جميع الحقول المميزة بعلامة * مطلوبة.
                    </p>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-3 pb-20 min-[576px]:px-4 md:px-[18px] min-[993px]:px-5">
        <div className="mx-auto max-w-4xl">
          <div className="mb-9 text-center">
            <span className="text-xs font-bold text-brand-primary">
              أسئلة شائعة
            </span>
            <h2 className="mt-3 text-2xl font-black text-brand-dark sm:text-3xl">
              قد تجد إجابتك هنا
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-brand-dark/10 bg-white p-5 transition open:border-brand-primary/25 sm:p-6"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-brand-dark [&::-webkit-details-marker]:hidden">
                  <span>{faq.question}</span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-primary/10 text-brand-primary transition group-open:rotate-180">
                    <ArrowUpLeft size={17} />
                  </span>
                </summary>

                <p className="mt-4 border-t border-brand-dark/10 pt-4 text-sm leading-8 text-brand-dark/55">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
