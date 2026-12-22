
import { useEffect, useMemo, useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  Upload,
  RefreshCw,
  X,
  Save,
  Users,
  Newspaper,
  Images,
  FileText,
  CalendarDays,
  Settings,
  GripVertical,
  Eye,
  EyeOff,
} from "lucide-react";
import { supabase } from "../../lib/supabase";

type EntityKey =
  | "coaches"
  | "news"
  | "gallery"
  | "pages"
  | "schedule"
  | "settings";

type PageSection = {
  id: string;
  title: string;
  content: string;
  image_url: string;
  is_visible: boolean;
};

type Field = {
  key: string;
  label: string;
  type?:
    | "text"
    | "textarea"
    | "number"
    | "time"
    | "date"
    | "select"
    | "checkbox"
    | "image";
  required?: boolean;
  options?: { value: string; label: string }[];
};

type Config = {
  title: string;
  table: string;
  icon: typeof Users;
  fields: Field[];
  columns: string[];
  defaults: Record<string, unknown>;
};

type RowData = Record<string, unknown>;

const createPageSection = (): PageSection => ({
  id: crypto.randomUUID(),
  title: "",
  content: "",
  image_url: "",
  is_visible: true,
});

const configs: Record<Exclude<EntityKey, "settings">, Config> = {
  coaches: {
    title: "المدربون",
    table: "academy_coaches",
    icon: Users,
    columns: ["name", "specialty", "phone", "is_active"],
    fields: [
      { key: "name", label: "اسم المدرب", required: true },
      { key: "specialty", label: "التخصص" },
      { key: "phone", label: "رقم الهاتف" },
      { key: "bio", label: "نبذة عن المدرب", type: "textarea" },
      { key: "image_url", label: "صورة المدرب", type: "image" },
      { key: "is_active", label: "نشط", type: "checkbox" },
    ],
    defaults: {
      name: "",
      specialty: "",
      phone: "",
      bio: "",
      image_url: "",
      is_active: true,
    },
  },

  news: {
    title: "الأخبار والمقالات",
    table: "academy_news",
    icon: Newspaper,
    columns: ["title", "slug", "is_published"],
    fields: [
      { key: "title", label: "عنوان الخبر", required: true },
      { key: "slug", label: "الرابط المختصر" },
      { key: "excerpt", label: "ملخص الخبر", type: "textarea" },
      { key: "content", label: "محتوى الخبر", type: "textarea" },
      { key: "image_url", label: "صورة الخبر", type: "image" },
      { key: "is_published", label: "منشور", type: "checkbox" },
    ],
    defaults: {
      title: "",
      slug: "",
      excerpt: "",
      content: "",
      image_url: "",
      is_published: false,
    },
  },

  gallery: {
    title: "معرض الصور",
    table: "academy_gallery",
    icon: Images,
    columns: ["title", "category", "is_active"],
    fields: [
      { key: "title", label: "عنوان الصورة", required: true },
      { key: "description", label: "الوصف", type: "textarea" },
      { key: "category", label: "التصنيف" },
      {
        key: "image_url",
        label: "الصورة",
        type: "image",
        required: true,
      },
      { key: "is_active", label: "نشطة", type: "checkbox" },
    ],
    defaults: {
      title: "",
      description: "",
      category: "",
      image_url: "",
      is_active: true,
    },
  },

  pages: {
    title: "صفحات الموقع",
    table: "academy_pages",
    icon: FileText,
    columns: ["title", "slug", "sort_order", "is_published"],
    fields: [
      {
        key: "title",
        label: "عنوان الصفحة",
        required: true,
      },
      {
        key: "slug",
        label: "الرابط المختصر",
        required: true,
      },
      {
        key: "content",
        label: "المقدمة الرئيسية",
        type: "textarea",
      },
      {
        key: "image_url",
        label: "صورة الصفحة",
        type: "image",
      },
      {
        key: "sort_order",
        label: "ترتيب الصفحة",
        type: "number",
      },
      {
        key: "sections",
        label: "أقسام الصفحة",
        type: "textarea",
      },
      {
        key: "is_published",
        label: "منشورة",
        type: "checkbox",
      },
    ],
    defaults: {
      title: "",
      slug: "",
      content: "",
      image_url: "",
      sort_order: 0,
      sections: [],
      is_published: false,
    },
  },

  schedule: {
    title: "جدول التدريبات",
    table: "academy_training_schedule",
    icon: CalendarDays,
    columns: ["title", "training_day", "start_time", "location"],
    fields: [
      { key: "title", label: "عنوان التدريب", required: true },
      {
        key: "sport_id",
        label: "اللعبة الرياضية",
        type: "select",
      },
      {
        key: "coach_id",
        label: "المدرب",
        type: "select",
      },
      { key: "training_day", label: "يوم التدريب" },
      {
        key: "start_time",
        label: "وقت البداية",
        type: "time",
      },
      {
        key: "end_time",
        label: "وقت النهاية",
        type: "time",
      },
      { key: "location", label: "المكان" },
      {
        key: "is_active",
        label: "نشط",
        type: "checkbox",
      },
    ],
    defaults: {
      title: "",
      sport_id: "",
      coach_id: "",
      training_day: "",
      start_time: "",
      end_time: "",
      location: "",
      is_active: true,
    },
  },
};

const tabs: {
  id: EntityKey;
  label: string;
  icon: typeof Users;
}[] = [
  { id: "coaches", label: "المدربون", icon: Users },
  { id: "news", label: "الأخبار", icon: Newspaper },
  { id: "gallery", label: "المعرض", icon: Images },
  { id: "pages", label: "الصفحات", icon: FileText },
  { id: "schedule", label: "التدريبات", icon: CalendarDays },
  { id: "settings", label: "الإعدادات", icon: Settings },
];

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-purple-700 focus:ring-2 focus:ring-purple-100";

export default function ContentManagement() {
  const [activeTab, setActiveTab] = useState<EntityKey>("coaches");
  const [rows, setRows] = useState<RowData[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Record<string, unknown>>({});
  const [notice, setNotice] = useState("");
  const [search, setSearch] = useState("");

  const [sports, setSports] = useState<
    { value: string; label: string }[]
  >([]);

  const [coaches, setCoaches] = useState<
    { value: string; label: string }[]
  >([]);

  const [settingsKey, setSettingsKey] = useState("");
  const [settingsValue, setSettingsValue] = useState("{}");

  const config =
    activeTab === "settings" ? null : configs[activeTab];

  const filteredRows = useMemo(() => {
    const term = search.trim().toLowerCase();

    if (!term) return rows;

    return rows.filter((row) =>
      Object.values(row).some((value) =>
        String(value ?? "").toLowerCase().includes(term),
      ),
    );
  }, [rows, search]);

  // التحقق من جلسة المستخدم
  const checkAuth = async () => {
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    console.log("Logged in user:", user?.id ?? "NO USER");
    console.log("Logged in email:", user?.email ?? "NO EMAIL");
    console.log("Auth error:", error);

    if (!user) {
      setNotice(
        "لا توجد جلسة تسجيل دخول صالحة. سجل الدخول مرة أخرى.",
      );
      return false;
    }

    const { data: adminResult, error: adminError } =
      await supabase.rpc("is_academy_admin");

    console.log("Is Academy Admin:", adminResult);
    console.log("Admin Check Error:", adminError);

    if (adminError) {
      console.error("Admin RPC Error Details:", adminError);
    }

    return true;
  };

  // تحميل خيارات الألعاب والمدربين
  const loadOptions = async () => {
    const [sportsResult, coachesResult] = await Promise.all([
      supabase
        .from("academy_sports")
        .select("id, name")
        .eq("is_active", true),

      supabase
        .from("academy_coaches")
        .select("id, name")
        .eq("is_active", true),
    ]);

    if (sportsResult.error) {
      console.error("Sports Options Error:", sportsResult.error);
    } else {
      setSports(
        (sportsResult.data ?? []).map((item) => ({
          value: item.id,
          label: item.name,
        })),
      );
    }

    if (coachesResult.error) {
      console.error("Coaches Options Error:", coachesResult.error);
    } else {
      setCoaches(
        (coachesResult.data ?? []).map((item) => ({
          value: item.id,
          label: item.name,
        })),
      );
    }
  };

  // تحميل البيانات
  const loadRows = async () => {
    setLoading(true);
    setNotice("");

    try {
      const authenticated = await checkAuth();

      if (!authenticated) {
        setRows([]);
        return;
      }

      if (activeTab === "settings") {
        const { data, error } = await supabase
          .from("academy_settings")
          .select("*")
          .order("setting_key");

        if (error) throw error;

        setRows(data ?? []);
        return;
      }

      const currentConfig = configs[activeTab];

      const query = supabase
        .from(currentConfig.table)
        .select("*");

      const { data, error } =
        activeTab === "pages"
          ? await query.order("sort_order", {
              ascending: true,
            })
          : await query.order("created_at", {
              ascending: false,
            });

      if (error) throw error;

      setRows(data ?? []);
      console.log(
        `${currentConfig.title} Loaded:`,
        data?.length ?? 0,
      );
    } catch (error) {
      console.error("Load Content Error:", error);

      setRows([]);

      setNotice(
        `فشل تحميل البيانات: ${
          error instanceof Error
            ? error.message
            : "حدث خطأ غير معروف"
        }`,
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRows();

    if (activeTab === "schedule") {
      loadOptions();
    }
  }, [activeTab]);

  // إضافة سجل جديد
  const openAdd = () => {
    if (!config) {
      setSettingsKey("");
      setSettingsValue("{}");
      setEditingId(null);
      setModalOpen(true);
      return;
    }

    setForm({
      ...config.defaults,
      sections:
        activeTab === "pages" ? [] : config.defaults.sections,
    });

    setEditingId(null);
    setModalOpen(true);
  };

  // تعديل سجل
  const openEdit = (row: RowData) => {
    if (activeTab === "settings") {
      setSettingsKey(String(row.setting_key ?? ""));
      setSettingsValue(
        JSON.stringify(row.setting_value ?? {}, null, 2),
      );
      setEditingId(String(row.setting_key ?? ""));
    } else {
      setForm({
        ...row,
        sections: Array.isArray(row.sections)
          ? row.sections.map((section) => ({
              ...section,
              id:
                section.id ??
                crypto.randomUUID(),
              title: section.title ?? "",
              content: section.content ?? "",
              image_url: section.image_url ?? "",
              is_visible: section.is_visible !== false,
            }))
          : [],
        sort_order: Number(row.sort_order ?? 0),
      });

      setEditingId(String(row.id));
    }

    setModalOpen(true);
  };

  // رفع الصور
  const uploadImage = async (
    file: File,
    fieldKey: string,
    sectionIndex?: number,
  ) => {
    if (!file.type.startsWith("image/")) {
      setNotice("الملف المختار ليس صورة.");
      return;
    }

    const extension = file.name.split(".").pop() || "jpg";

    const filePath = `${activeTab}/${Date.now()}-${crypto.randomUUID()}.${extension}`;

    const { error } = await supabase.storage
      .from("academy-media")
      .upload(filePath, file, {
        upsert: false,
      });

    if (error) {
      console.error("Image Upload Error:", error);
      setNotice(`فشل رفع الصورة: ${error.message}`);
      return;
    }

    const { data } = supabase.storage
      .from("academy-media")
      .getPublicUrl(filePath);

    const publicUrl = data.publicUrl;

    if (
      activeTab === "pages" &&
      fieldKey === "section_image" &&
      sectionIndex !== undefined
    ) {
      setForm((current) => {
        const sections = [
          ...((current.sections as PageSection[]) ?? []),
        ];

        sections[sectionIndex] = {
          ...sections[sectionIndex],
          image_url: publicUrl,
        };

        return {
          ...current,
          sections,
        };
      });
    } else {
      setForm((current) => ({
        ...current,
        [fieldKey]: publicUrl,
      }));
    }

    setNotice("تم رفع الصورة بنجاح.");
  };

  // تحديث قسم معين
  const updateSection = (
    index: number,
    key: keyof PageSection,
    value: string | boolean,
  ) => {
    setForm((current) => {
      const sections = [
        ...((current.sections as PageSection[]) ?? []),
      ];

      sections[index] = {
        ...sections[index],
        [key]: value,
      };

      return {
        ...current,
        sections,
      };
    });
  };

  // إضافة قسم
  const addSection = () => {
    setForm((current) => ({
      ...current,
      sections: [
        ...((current.sections as PageSection[]) ?? []),
        createPageSection(),
      ],
    }));
  };

  // حذف قسم
  const deleteSection = (index: number) => {
    setForm((current) => ({
      ...current,
      sections: (
        (current.sections as PageSection[]) ?? []
      ).filter((_, i) => i !== index),
    }));
  };

  // تحريك قسم لأعلى أو لأسفل
  const moveSection = (
    index: number,
    direction: -1 | 1,
  ) => {
    setForm((current) => {
      const sections = [
        ...((current.sections as PageSection[]) ?? []),
      ];

      const targetIndex = index + direction;

      if (
        targetIndex < 0 ||
        targetIndex >= sections.length
      ) {
        return current;
      }

      [sections[index], sections[targetIndex]] = [
        sections[targetIndex],
        sections[index],
      ];

      return {
        ...current,
        sections,
      };
    });
  };

  // حفظ البيانات
  const saveRecord = async () => {
    setSaving(true);
    setNotice("");

    try {
      const authenticated = await checkAuth();

      if (!authenticated) return;

      // حفظ الإعدادات
      if (activeTab === "settings") {
        if (!settingsKey.trim()) {
          setNotice("اكتب اسم الإعداد.");
          return;
        }

        let parsedValue: unknown;

        try {
          parsedValue = JSON.parse(settingsValue);
        } catch {
          parsedValue = settingsValue;
        }

        const { error } = await supabase
          .from("academy_settings")
          .upsert({
            setting_key: settingsKey.trim(),
            setting_value: parsedValue,
            updated_at: new Date().toISOString(),
          });

        if (error) throw error;

        setModalOpen(false);
        setNotice("تم حفظ الإعداد بنجاح.");

        await loadRows();
        return;
      }

      if (!config) return;

      const payload: Record<string, unknown> = {};

      for (const field of config.fields) {
        let value = form[field.key];

        if (field.key === "sections") {
          continue;
        }

        if (
          typeof value === "string" &&
          value.trim() === ""
        ) {
          value = null;
        }

        if (
          field.required &&
          (value === null || value === undefined)
        ) {
          setNotice(`حقل ${field.label} مطلوب.`);
          return;
        }

        payload[field.key] = value;
      }

      if (activeTab === "pages") {
        payload.sort_order = Number(
          form.sort_order ?? 0,
        );

        const sections =
          (form.sections as PageSection[]) ?? [];

        payload.sections = sections.map((section) => ({
          id: section.id,
          title: section.title.trim(),
          content: section.content.trim(),
          image_url: section.image_url.trim(),
          is_visible: section.is_visible,
        }));
      }

      if (activeTab === "schedule") {
        payload.is_active = form.is_active !== false;
      }

      if (
        activeTab === "news" &&
        payload.is_published &&
        !editingId
      ) {
        payload.published_at = new Date().toISOString();
      }

      const { error } = editingId
        ? await supabase
            .from(config.table)
            .update(payload)
            .eq("id", editingId)
        : await supabase
            .from(config.table)
            .insert(payload);

      if (error) throw error;

      setModalOpen(false);

      setNotice(
        editingId
          ? "تم تحديث البيانات بنجاح."
          : "تمت الإضافة بنجاح.",
      );

      await loadRows();

      if (
        activeTab === "coaches" ||
        activeTab === "schedule"
      ) {
        await loadOptions();
      }
    } catch (error) {
      console.error("Save Content Error:", error);

      setNotice(
        `فشل الحفظ: ${
          error instanceof Error
            ? error.message
            : "حدث خطأ غير معروف"
        }`,
      );
    } finally {
      setSaving(false);
    }
  };

  // حذف سجل
  const deleteRecord = async (row: RowData) => {
    const label = String(
      row.name ??
        row.title ??
        row.setting_key ??
        "هذا العنصر",
    );

    if (!window.confirm(`هل أنت متأكد من حذف ${label}؟`)) {
      return;
    }

    const authenticated = await checkAuth();

    if (!authenticated) return;

    const table =
      activeTab === "settings"
        ? "academy_settings"
        : config?.table;

    if (!table) return;

    const key =
      activeTab === "settings" ? "setting_key" : "id";

    const value =
      activeTab === "settings"
        ? row.setting_key
        : row.id;

    const { error } = await supabase
      .from(table)
      .delete()
      .eq(key, String(value));

    if (error) {
      console.error("Delete Error:", error);
      setNotice(`فشل الحذف: ${error.message}`);
      return;
    }

    setNotice("تم الحذف بنجاح.");

    await loadRows();

    if (activeTab === "coaches") {
      await loadOptions();
    }
  };

  // عرض قيمة الجدول
  const displayValue = (
    row: RowData,
    key: string,
  ) => {
    const value = row[key];

    if (typeof value === "boolean") {
      return value ? "نعم" : "لا";
    }

    if (
      value === null ||
      value === undefined ||
      value === ""
    ) {
      return "—";
    }

    if (key.includes("time")) {
      return String(value).slice(0, 5);
    }

    return String(value);
  };

  return (
    <div dir="rtl" className="space-y-6 text-right">
      {/* العنوان */}
      <div>
        <h2 className="text-2xl font-bold text-slate-800">
          إدارة محتوى الموقع
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          إدارة بيانات الموقع مباشرة من قاعدة البيانات.
        </p>
      </div>

      {/* التبويبات */}
      <div className="flex flex-wrap gap-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;

          return (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                setSearch("");
                setNotice("");
              }}
              className={`flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                activeTab === tab.id
                  ? "bg-purple-900 text-white shadow"
                  : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
              }`}
            >
              <Icon size={17} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* الرسائل */}
      {notice && (
        <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
          {notice}
        </div>
      )}

      {/* البحث والأزرار */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <input
          value={search}
          onChange={(event) =>
            setSearch(event.target.value)
          }
          placeholder="ابحث..."
          className={`${inputClass} sm:max-w-sm`}
        />

        <div className="flex gap-2">
          <button
            onClick={loadRows}
            className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            <RefreshCw size={16} />
            تحديث
          </button>

          <button
            onClick={openAdd}
            className="flex items-center gap-2 rounded-xl bg-purple-900 px-4 py-3 text-sm font-semibold text-white hover:bg-purple-800"
          >
            <Plus size={17} />
            إضافة جديد
          </button>
        </div>
      </div>

      {/* الجدول */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        {loading ? (
          <div className="flex items-center justify-center gap-3 py-16 text-slate-500">
            <RefreshCw
              className="animate-spin"
              size={20}
            />
            جاري تحميل البيانات...
          </div>
        ) : filteredRows.length === 0 ? (
          <div className="py-16 text-center text-slate-500">
            لا توجد بيانات لعرضها.
          </div>
        ) : activeTab === "settings" ? (
          <div className="divide-y divide-slate-100">
            {filteredRows.map((row) => (
              <div
                key={String(row.setting_key)}
                className="flex flex-wrap items-center justify-between gap-4 p-4"
              >
                <div>
                  <p className="font-bold text-slate-800">
                    {String(row.setting_key)}
                  </p>

                  <p className="mt-1 max-w-xl break-all text-sm text-slate-500">
                    {JSON.stringify(row.setting_value)}
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => openEdit(row)}
                    className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50"
                    title="تعديل"
                  >
                    <Pencil size={17} />
                  </button>

                  <button
                    onClick={() => deleteRecord(row)}
                    className="rounded-lg border border-red-100 p-2 text-red-600 hover:bg-red-50"
                    title="حذف"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : config ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-sm">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  {config.columns.map((column) => (
                    <th
                      key={column}
                      className="px-5 py-4 text-right font-bold"
                    >
                      {config.fields.find(
                        (field) => field.key === column,
                      )?.label ?? column}
                    </th>
                  ))}

                  <th className="px-5 py-4 text-right font-bold">
                    الإجراءات
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredRows.map((row) => (
                  <tr
                    key={String(row.id)}
                    className="hover:bg-slate-50"
                  >
                    {config.columns.map((column) => (
                      <td
                        key={column}
                        className="px-5 py-4 text-slate-700"
                      >
                        {displayValue(row, column)}
                      </td>
                    ))}

                    <td className="px-5 py-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => openEdit(row)}
                          className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100"
                          title="تعديل"
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          onClick={() => deleteRecord(row)}
                          className="rounded-lg border border-red-100 p-2 text-red-600 hover:bg-red-50"
                          title="حذف"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}
      </div>

      {/* نافذة الإضافة والتعديل */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-auto max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
            {/* رأس النافذة */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-100 bg-white p-5">
              <h3 className="text-lg font-bold text-slate-800">
                {editingId ? "تعديل البيانات" : "إضافة جديد"}
              </h3>

              <button
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-5 p-5">
              {activeTab === "settings" ? (
                <>
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      اسم الإعداد
                    </label>

                    <input
                      value={settingsKey}
                      onChange={(event) =>
                        setSettingsKey(event.target.value)
                      }
                      disabled={Boolean(editingId)}
                      className={`${inputClass} disabled:bg-slate-100`}
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      قيمة الإعداد (JSON أو نص)
                    </label>

                    <textarea
                      rows={7}
                      value={settingsValue}
                      onChange={(event) =>
                        setSettingsValue(event.target.value)
                      }
                      className={`${inputClass} font-mono`}
                    />
                  </div>
                </>
              ) : (
                config?.fields.map((field) => {
                  const value = form[field.key];

                  const options =
                    field.key === "sport_id"
                      ? sports
                      : field.key === "coach_id"
                        ? coaches
                        : (field.options ?? []);

                  // محرر أقسام الصفحات
                  if (
                    activeTab === "pages" &&
                    field.key === "sections"
                  ) {
                    const sections =
                      (form.sections as PageSection[]) ?? [];

                    return (
                      <div
                        key={field.key}
                        className="space-y-4 rounded-2xl border border-purple-100 bg-purple-50/40 p-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div>
                            <h4 className="font-bold text-slate-800">
                              أقسام الصفحة
                            </h4>

                            <p className="mt-1 text-xs text-slate-500">
                              أضف الأقسام وعدّل محتواها وترتيبها.
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={addSection}
                            className="flex items-center gap-2 rounded-xl bg-purple-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-purple-800"
                          >
                            <Plus size={16} />
                            إضافة قسم
                          </button>
                        </div>

                        {sections.length === 0 ? (
                          <div className="rounded-xl border border-dashed border-purple-200 bg-white py-10 text-center">
                            <FileText
                              size={30}
                              className="mx-auto text-purple-300"
                            />

                            <p className="mt-3 text-sm font-semibold text-slate-600">
                              لا توجد أقسام لهذه الصفحة.
                            </p>

                            <p className="mt-1 text-xs text-slate-400">
                              اضغط على إضافة قسم لبدء إنشاء محتوى الصفحة.
                            </p>
                          </div>
                        ) : (
                          <div className="space-y-4">
                            {sections.map((section, index) => (
                              <div
                                key={section.id}
                                className="overflow-hidden rounded-xl border border-slate-200 bg-white"
                              >
                                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-slate-50 px-4 py-3">
                                  <div className="flex items-center gap-2">
                                    <GripVertical
                                      size={18}
                                      className="text-slate-400"
                                    />

                                    <span className="text-sm font-bold text-slate-700">
                                      القسم {index + 1}
                                    </span>

                                    <span
                                      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                                        section.is_visible
                                          ? "bg-green-50 text-green-700"
                                          : "bg-slate-100 text-slate-500"
                                      }`}
                                    >
                                      {section.is_visible
                                        ? "ظاهر"
                                        : "مخفي"}
                                    </span>
                                  </div>

                                  <div className="flex items-center gap-1">
                                    <button
                                      type="button"
                                      onClick={() =>
                                        moveSection(index, -1)
                                      }
                                      disabled={index === 0}
                                      title="تحريك لأعلى"
                                      className="rounded-lg p-2 text-slate-500 hover:bg-white disabled:opacity-30"
                                    >
                                      <span className="text-sm">↑</span>
                                    </button>

                                    <button
                                      type="button"
                                      onClick={() =>
                                        moveSection(index, 1)
                                      }
                                      disabled={
                                        index === sections.length - 1
                                      }
                                      title="تحريك لأسفل"
                                      className="rounded-lg p-2 text-slate-500 hover:bg-white disabled:opacity-30"
                                    >
                                      <span className="text-sm">↓</span>
                                    </button>

                                    <button
                                      type="button"
                                      onClick={() =>
                                        updateSection(
                                          index,
                                          "is_visible",
                                          !section.is_visible,
                                        )
                                      }
                                      title={
                                        section.is_visible
                                          ? "إخفاء القسم"
                                          : "إظهار القسم"
                                      }
                                      className="rounded-lg p-2 text-slate-500 hover:bg-white"
                                    >
                                      {section.is_visible ? (
                                        <Eye size={17} />
                                      ) : (
                                        <EyeOff size={17} />
                                      )}
                                    </button>

                                    <button
                                      type="button"
                                      onClick={() =>
                                        deleteSection(index)
                                      }
                                      title="حذف القسم"
                                      className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                                    >
                                      <Trash2 size={17} />
                                    </button>
                                  </div>
                                </div>

                                <div className="space-y-4 p-4">
                                  <div>
                                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                                      عنوان القسم
                                    </label>

                                    <input
                                      value={section.title}
                                      onChange={(event) =>
                                        updateSection(
                                          index,
                                          "title",
                                          event.target.value,
                                        )
                                      }
                                      placeholder="اكتب عنوان القسم"
                                      className={inputClass}
                                    />
                                  </div>

                                  <div>
                                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                                      محتوى القسم
                                    </label>

                                    <textarea
                                      rows={4}
                                      value={section.content}
                                      onChange={(event) =>
                                        updateSection(
                                          index,
                                          "content",
                                          event.target.value,
                                        )
                                      }
                                      placeholder="اكتب تفاصيل القسم..."
                                      className={inputClass}
                                    />
                                  </div>

                                  <div>
                                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                                      صورة القسم
                                    </label>

                                    <input
                                      value={section.image_url}
                                      onChange={(event) =>
                                        updateSection(
                                          index,
                                          "image_url",
                                          event.target.value,
                                        )
                                      }
                                      placeholder="رابط الصورة أو ارفع صورة"
                                      className={inputClass}
                                    />

                                    <label className="mt-3 flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-purple-300 bg-purple-50 p-4 text-sm font-semibold text-purple-900 transition hover:bg-purple-100">
                                      <Upload size={18} />
                                      رفع صورة من الجهاز

                                      <input
                                        type="file"
                                        accept="image/*"
                                        className="hidden"
                                        onChange={(event) => {
                                          const file =
                                            event.target.files?.[0];

                                          if (file) {
                                            uploadImage(
                                              file,
                                              "section_image",
                                              index,
                                            );
                                          }

                                          event.target.value = "";
                                        }}
                                      />
                                    </label>

                                    {section.image_url && (
                                      <img
                                        src={section.image_url}
                                        alt={`صورة القسم ${index + 1}`}
                                        className="mt-3 h-40 w-full rounded-xl border border-slate-200 object-cover"
                                      />
                                    )}
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  }

                  return (
                    <div key={field.key}>
                      {field.type === "checkbox" ? (
                        <label className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 text-sm font-semibold text-slate-700">
                          <input
                            type="checkbox"
                            checked={Boolean(value)}
                            onChange={(event) =>
                              setForm((current) => ({
                                ...current,
                                [field.key]:
                                  event.target.checked,
                              }))
                            }
                            className="h-4 w-4 accent-purple-800"
                          />

                          {field.label}
                        </label>
                      ) : (
                        <>
                          <label className="mb-2 block text-sm font-semibold text-slate-700">
                            {field.label}

                            {field.required && (
                              <span className="text-red-500">
                                {" "}*
                              </span>
                            )}
                          </label>

                          {field.type === "textarea" ? (
                            <textarea
                              rows={5}
                              value={String(value ?? "")}
                              onChange={(event) =>
                                setForm((current) => ({
                                  ...current,
                                  [field.key]:
                                    event.target.value,
                                }))
                              }
                              className={inputClass}
                            />
                          ) : field.type === "select" ? (
                            <select
                              value={String(value ?? "")}
                              onChange={(event) =>
                                setForm((current) => ({
                                  ...current,
                                  [field.key]:
                                    event.target.value,
                                }))
                              }
                              className={`${inputClass} bg-white`}
                            >
                              <option value="">اختر</option>

                              {options.map((option) => (
                                <option
                                  key={option.value}
                                  value={option.value}
                                >
                                  {option.label}
                                </option>
                              ))}
                            </select>
                          ) : field.type === "image" ? (
                            <div className="space-y-3">
                              <input
                                value={String(value ?? "")}
                                onChange={(event) =>
                                  setForm((current) => ({
                                    ...current,
                                    [field.key]:
                                      event.target.value,
                                  }))
                                }
                                placeholder="رابط الصورة أو ارفع صورة"
                                className={inputClass}
                              />

                              <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-purple-300 bg-purple-50 p-4 text-sm font-semibold text-purple-900 hover:bg-purple-100">
                                <Upload size={18} />
                                رفع صورة من الجهاز

                                <input
                                  type="file"
                                  accept="image/*"
                                  className="hidden"
                                  onChange={(event) => {
                                    const file =
                                      event.target.files?.[0];

                                    if (file) {
                                      uploadImage(
                                        file,
                                        field.key,
                                      );
                                    }

                                    event.target.value = "";
                                  }}
                                />
                              </label>

                              {typeof value === "string" &&
                                value && (
                                  <img
                                    src={value}
                                    alt="معاينة الصورة"
                                    className="h-36 w-full rounded-xl border border-slate-200 object-cover"
                                  />
                                )}
                            </div>
                          ) : (
                            <input
                              type={
                                field.type === "time"
                                  ? "time"
                                  : field.type === "date"
                                    ? "datetime-local"
                                    : field.type === "number"
                                      ? "number"
                                      : "text"
                              }
                              value={String(value ?? "")}
                              onChange={(event) =>
                                setForm((current) => ({
                                  ...current,
                                  [field.key]:
                                    field.type === "number"
                                      ? Number(event.target.value)
                                      : event.target.value,
                                }))
                              }
                              className={inputClass}
                            />
                          )}
                        </>
                      )}
                    </div>
                  );
                })
              )}
            </div>

            {/* أزرار الحفظ */}
            <div className="sticky bottom-0 flex gap-3 border-t border-slate-100 bg-white p-5">
              <button
                onClick={saveRecord}
                disabled={saving}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-purple-900 px-5 py-3 font-semibold text-white hover:bg-purple-800 disabled:opacity-60"
              >
                <Save size={17} />
                {saving ? "جاري الحفظ..." : "حفظ"}
              </button>

              <button
                onClick={() => setModalOpen(false)}
                className="rounded-xl border border-slate-200 px-5 py-3 font-semibold text-slate-600 hover:bg-slate-50"
              >
                إلغاء
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
