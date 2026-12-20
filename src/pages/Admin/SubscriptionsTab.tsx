
import { useEffect, useState, type FormEvent } from "react";
import { motion } from "motion/react";
import {
  Plus,
  Pencil,
  Trash2,
  Check,
  X,
  RefreshCw,
  Clock,
  CreditCard,
  Star,
} from "lucide-react";
import { supabase } from "../../lib/supabase";

type SubscriptionPlan = {
  id: string;
  name: string;
  price: number;
  description: string | null;
  is_active: boolean;
  duration_days: number;
  features: string[];
};

const emptyForm = {
  name: "",
  price: "",
  description: "",
  duration_days: "30",
  features: "",
  is_active: true,
};

export default function SubscriptionsTab() {
  const [plans, setPlans] = useState<SubscriptionPlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);

  async function loadPlans() {
    setLoading(true);
    setError("");

    const { data, error } = await supabase
      .from("academy_subscription_plans")
      .select("*")
      .order("price", { ascending: true });

    if (error) {
      setError(error.message);
      setPlans([]);
    } else {
      setPlans(
        (data ?? []).map((item) => ({
          id: String(item.id),
          name: item.name ?? "",
          price: Number(item.price ?? 0),
          description: item.description ?? "",
          is_active: Boolean(item.is_active),
          duration_days: Number(item.duration_days ?? 30),
          features: Array.isArray(item.features)
            ? item.features
            : [],
        }))
      );
    }

    setLoading(false);
  }

  useEffect(() => {
    void loadPlans();
  }, []);

  function openAddModal() {
    setEditingId(null);
    setForm(emptyForm);
    setModalOpen(true);
    setError("");
  }

  function openEditModal(plan: SubscriptionPlan) {
    setEditingId(plan.id);
    setForm({
      name: plan.name,
      price: String(plan.price),
      description: plan.description ?? "",
      duration_days: String(plan.duration_days),
      features: plan.features.join("\n"),
      is_active: plan.is_active,
    });
    setModalOpen(true);
    setError("");
  }

  async function savePlan(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setNotice("");

    const price = Number(form.price);
    const duration = Number(form.duration_days);

    if (!form.name.trim()) {
      setError("اكتب اسم الباقة.");
      return;
    }

    if (!Number.isFinite(price) || price < 0) {
      setError("السعر غير صحيح.");
      return;
    }

    if (!Number.isInteger(duration) || duration < 1) {
      setError("مدة الاشتراك يجب أن تكون يومًا واحدًا على الأقل.");
      return;
    }

    const payload = {
      name: form.name.trim(),
      price,
      description: form.description.trim(),
      duration_days: duration,
      features: form.features
        .split("\n")
        .map((feature) => feature.trim())
        .filter(Boolean),
      is_active: form.is_active,
    };

    setSaving(true);

    const result = editingId
      ? await supabase
          .from("academy_subscription_plans")
          .update(payload)
          .eq("id", editingId)
      : await supabase
          .from("academy_subscription_plans")
          .insert({
            id: crypto.randomUUID(),
            ...payload,
          });

    setSaving(false);

    if (result.error) {
      setError(result.error.message);
      return;
    }

    setModalOpen(false);
    setNotice(editingId ? "تم تعديل الباقة بنجاح." : "تمت إضافة الباقة بنجاح.");
    await loadPlans();
  }

  async function togglePlan(plan: SubscriptionPlan) {
    setError("");
    setNotice("");

    const { error } = await supabase
      .from("academy_subscription_plans")
      .update({ is_active: !plan.is_active })
      .eq("id", plan.id);

    if (error) {
      setError(error.message);
      return;
    }

    setNotice(
      plan.is_active
        ? "تم إيقاف الباقة."
        : "تم تفعيل الباقة."
    );

    await loadPlans();
  }

  async function deletePlan(plan: SubscriptionPlan) {
    const confirmed = window.confirm(
      `هل أنت متأكد من حذف باقة "${plan.name}"؟`
    );

    if (!confirmed) return;

    setError("");
    setNotice("");

    const { error } = await supabase
      .from("academy_subscription_plans")
      .delete()
      .eq("id", plan.id);

    if (error) {
      setError(
        "تعذر حذف الباقة. قد تكون مرتبطة باشتراكات أو أعضاء حاليين. " +
        error.message
      );
      return;
    }

    setNotice("تم حذف الباقة بنجاح.");
    await loadPlans();
  }

  const activeCount = plans.filter((plan) => plan.is_active).length;

  return (
    <div dir="rtl" className="space-y-6 text-right">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            إدارة الاشتراكات
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            إدارة باقات الأكاديمية وأسعارها ومميزاتها.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => void loadPlans()}
            className="flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
          >
            <RefreshCw size={17} />
            تحديث
          </button>

          <button
            onClick={openAddModal}
            className="flex items-center gap-2 rounded-xl bg-[#430D6D] px-5 py-3 text-sm font-semibold text-white hover:opacity-90"
          >
            <Plus size={18} />
            إضافة باقة
          </button>
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {notice && (
        <div className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
          {notice}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm text-gray-500">إجمالي الباقات</span>
            <CreditCard className="text-[#430D6D]" size={21} />
          </div>
          <p className="text-3xl font-bold text-gray-900">{plans.length}</p>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm text-gray-500">الباقات المفعلة</span>
            <Check className="text-green-600" size={21} />
          </div>
          <p className="text-3xl font-bold text-gray-900">{activeCount}</p>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm text-gray-500">الباقات المتوقفة</span>
            <X className="text-red-500" size={21} />
          </div>
          <p className="text-3xl font-bold text-gray-900">
            {plans.length - activeCount}
          </p>
        </div>
      </div>

      {loading ? (
        <div className="rounded-2xl bg-white p-12 text-center text-gray-500">
          جاري تحميل الباقات...
        </div>
      ) : plans.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-12 text-center">
          <CreditCard className="mx-auto mb-3 text-gray-400" size={36} />
          <p className="font-semibold text-gray-700">
            لا توجد باقات اشتراك.
          </p>
          <button
            onClick={openAddModal}
            className="mt-4 rounded-xl bg-[#430D6D] px-5 py-3 text-white"
          >
            أضف أول باقة
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="relative overflow-hidden rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">
                    {plan.name}
                  </h3>
                  <p className="mt-2 text-sm text-gray-500">
                    {plan.description || "بدون وصف"}
                  </p>
                </div>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    plan.is_active
                      ? "bg-green-50 text-green-700"
                      : "bg-red-50 text-red-600"
                  }`}
                >
                  {plan.is_active ? "مفعلة" : "متوقفة"}
                </span>
              </div>

              <div className="my-6">
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold text-[#430D6D]">
                    {plan.price.toLocaleString("ar-EG")}
                  </span>
                  <span className="text-sm text-gray-500">جنيه</span>
                </div>

                <div className="mt-3 flex items-center gap-2 text-sm text-gray-500">
                  <Clock size={16} />
                  مدة الاشتراك: {plan.duration_days} يوم
                </div>
              </div>

              <div className="space-y-3 border-t border-gray-100 pt-5">
                <p className="flex items-center gap-2 text-sm font-bold text-gray-800">
                  <Star size={16} className="text-[#C6A15B]" />
                  مميزات الباقة
                </p>

                {plan.features.length ? (
                  plan.features.map((feature, featureIndex) => (
                    <div
                      key={`${plan.id}-${featureIndex}`}
                      className="flex items-start gap-2 text-sm text-gray-600"
                    >
                      <Check
                        size={16}
                        className="mt-0.5 shrink-0 text-green-600"
                      />
                      {feature}
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-gray-400">
                    لم تتم إضافة مميزات.
                  </p>
                )}
              </div>

              <div className="mt-6 grid grid-cols-3 gap-2 border-t border-gray-100 pt-5">
                <button
                  onClick={() => openEditModal(plan)}
                  className="flex items-center justify-center gap-1 rounded-lg bg-gray-100 px-2 py-3 text-xs font-semibold text-gray-700 hover:bg-gray-200"
                >
                  <Pencil size={15} />
                  تعديل
                </button>

                <button
                  onClick={() => void togglePlan(plan)}
                  className="flex items-center justify-center gap-1 rounded-lg bg-[#F5EEFA] px-2 py-3 text-xs font-semibold text-[#430D6D] hover:opacity-80"
                >
                  {plan.is_active ? <X size={15} /> : <Check size={15} />}
                  {plan.is_active ? "إيقاف" : "تفعيل"}
                </button>

                <button
                  onClick={() => void deletePlan(plan)}
                  className="flex items-center justify-center gap-1 rounded-lg bg-red-50 px-2 py-3 text-xs font-semibold text-red-600 hover:bg-red-100"
                >
                  <Trash2 size={15} />
                  حذف
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <motion.form
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            onSubmit={savePlan}
            className="my-auto w-full max-w-xl space-y-5 rounded-2xl bg-white p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-gray-900">
                {editingId ? "تعديل الباقة" : "إضافة باقة جديدة"}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                اسم الباقة
              </label>
              <input
                required
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
                placeholder="مثال: الباقة الذهبية"
                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#430D6D]"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  السعر بالجنيه
                </label>
                <input
                  required
                  min="0"
                  type="number"
                  value={form.price}
                  onChange={(e) =>
                    setForm({ ...form, price: e.target.value })
                  }
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#430D6D]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  المدة بالأيام
                </label>
                <input
                  required
                  min="1"
                  type="number"
                  value={form.duration_days}
                  onChange={(e) =>
                    setForm({ ...form, duration_days: e.target.value })
                  }
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#430D6D]"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                وصف الباقة
              </label>
              <textarea
                rows={2}
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#430D6D]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                المميزات (كل ميزة في سطر)
              </label>
              <textarea
                rows={5}
                value={form.features}
                onChange={(e) =>
                  setForm({ ...form, features: e.target.value })
                }
                placeholder={"التدريب الرياضي\nمتابعة مستوى اللاعب\nتقييم دوري"}
                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#430D6D]"
              />
            </div>

            <label className="flex cursor-pointer items-center gap-3 text-sm font-semibold text-gray-700">
              <input
                type="checkbox"
                checked={form.is_active}
                onChange={(e) =>
                  setForm({ ...form, is_active: e.target.checked })
                }
                className="h-4 w-4 accent-[#430D6D]"
              />
              تفعيل الباقة
            </label>

            {error && (
              <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
                {error}
              </p>
            )}

            <div className="flex gap-3 pt-2">
              <button
                disabled={saving}
                type="submit"
                className="flex-1 rounded-xl bg-[#430D6D] px-5 py-3 font-semibold text-white disabled:opacity-60"
              >
                {saving
                  ? "جاري الحفظ..."
                  : editingId
                    ? "حفظ التعديلات"
                    : "إضافة الباقة"}
              </button>

              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-xl border border-gray-200 px-5 py-3 font-semibold text-gray-600"
              >
                إلغاء
              </button>
            </div>
          </motion.form>
        </div>
      )}
    </div>
  );
}
