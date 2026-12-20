
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  LayoutDashboard,
  Users,
  ClipboardList,
  CreditCard,
  Dumbbell,
  Newspaper,
  Image,
  Mail,
  Settings,
  Search,
  Bell,
  Menu,
  X,
  Plus,
  ArrowUpLeft,
  ChevronLeft,
  Check,
  XCircle,
  Eye,
  Trash2,
  TrendingUp,
  Wallet,
  UserPlus,
  Activity,
  ShieldCheck,
  Phone,
  Save,
  Filter,
  CalendarCheck,
  FileText,
  CircleDollarSign,
  LogOut,
} from "lucide-react";

import { supabase } from "../../lib/supabase";
import SubscriptionsTab from "./SubscriptionsTab";

type Tab =
  | "overview"
  | "registrations"
  | "members"
  | "subscriptions"
  | "sports"
  | "content"
  | "messages"
  | "settings";

type RegistrationStatus = "جديد" | "مقبول" | "مرفوض";
type MemberStatus = "نشط" | "غير نشط" | "معلق";

type Registration = {
  id: string;
  name: string;
  phone: string;
  email: string;
  sport: string;
  plan: string;
  date: string;
  status: RegistrationStatus;
  birthDate: string;
  gender: string;
  parentName: string;
  notes: string;
};

type Member = {
  id: string;
  registrationId: string | null;
  name: string;
  phone: string;
  sport: string;
  plan: string;
  startDate: string;
  status: MemberStatus;
};

const navigation: {
  id: Tab;
  label: string;
  icon: typeof LayoutDashboard;
}[] = [
  { id: "overview", label: "الرئيسية", icon: LayoutDashboard },
  { id: "registrations", label: "طلبات التسجيل", icon: ClipboardList },
  { id: "members", label: "الأعضاء", icon: Users },
  { id: "subscriptions", label: "الاشتراكات", icon: CreditCard },
  { id: "sports", label: "الألعاب الرياضية", icon: Dumbbell },
  { id: "content", label: "محتوى الموقع", icon: Newspaper },
  { id: "messages", label: "الرسائل", icon: Mail },
  { id: "settings", label: "الإعدادات", icon: Settings },
];

const formatNumber = (value: number) =>
  new Intl.NumberFormat("ar-EG").format(value);

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    جديد: "bg-blue-50 text-blue-700",
    مقبول: "bg-emerald-50 text-emerald-700",
    مرفوض: "bg-red-50 text-red-700",
    نشط: "bg-emerald-50 text-emerald-700",
    "غير نشط": "bg-gray-100 text-gray-600",
    معلق: "bg-amber-50 text-amber-700",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1.5 text-xs font-bold ${
        styles[status] ?? "bg-gray-100 text-gray-600"
      }`}
    >
      {status}
    </span>
  );
}

function SectionHeading({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div>
        <h2 className="text-xl font-black text-brand-dark sm:text-2xl">
          {title}
        </h2>
        <p className="mt-2 text-sm text-brand-dark/50">{description}</p>
      </div>
      {action}
    </div>
  );
}

function EmptyState({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center py-14 text-center">
      <div className="mb-4 flex size-16 items-center justify-center rounded-2xl bg-brand-gray">
        <FileText size={27} className="text-brand-primary" />
      </div>
      <h3 className="font-bold text-brand-dark">{title}</h3>
      <p className="mt-2 text-sm text-brand-dark/50">{description}</p>
    </div>
  );
}

function StatCard({
  title,
  value,
  change,
  icon: Icon,
  detail,
}: {
  title: string;
  value: string;
  change: string;
  icon: typeof Users;
  detail: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-brand-dark/5 bg-white p-5"
    >
      <div className="flex items-start justify-between">
        <div className="flex size-11 items-center justify-center rounded-xl bg-brand-primary/10 text-brand-primary">
          <Icon size={21} />
        </div>
        <span className="flex items-center gap-1 text-xs font-bold text-brand-dark/40">
          {change}
        </span>
      </div>
      <p className="mt-5 text-sm font-medium text-brand-dark/55">{title}</p>
      <h3 className="mt-2 text-2xl font-black text-brand-dark">{value}</h3>
      <p className="mt-2 text-xs text-brand-dark/40">{detail}</p>
    </motion.div>
  );
}

function DataTable({ children }: { children: ReactNode }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[720px] text-right">{children}</table>
    </div>
  );
}

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [registrationFilter, setRegistrationFilter] = useState("الكل");
  const [memberFilter, setMemberFilter] = useState("الكل");

  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [registrationsLoading, setRegistrationsLoading] = useState(true);
  const [registrationsError, setRegistrationsError] = useState("");

  const [members, setMembers] = useState<Member[]>([]);
  const [membersLoading, setMembersLoading] = useState(true);
  const [membersError, setMembersError] = useState("");

  const [updatingRegistrationId, setUpdatingRegistrationId] =
    useState<string | null>(null);
  const [updatingMemberId, setUpdatingMemberId] =
    useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const [selectedRegistration, setSelectedRegistration] =
    useState<Registration | null>(null);

  const [showAddMember, setShowAddMember] = useState(false);
  const [showAddSport, setShowAddSport] = useState(false);

  const [newMemberName, setNewMemberName] = useState("");
  const [newMemberPhone, setNewMemberPhone] = useState("");
  const [newMemberSport, setNewMemberSport] = useState("كرة القدم");

  const [newSportName, setNewSportName] = useState("");

  const [sports, setSports] = useState([
    "كرة القدم",
    "السباحة",
    "البادل",
    "كرة السلة",
  ]);

  const [notice, setNotice] = useState("");
  const [settingsSaved, setSettingsSaved] = useState(false);

  const showNotice = (message: string) => {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 3000);
  };

  // تحميل طلبات التسجيل
  const fetchRegistrations = async () => {
    setRegistrationsLoading(true);
    setRegistrationsError("");

    const { data, error } = await supabase
      .from("academy_registrations")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error(error);
      setRegistrationsError("تعذر تحميل طلبات التسجيل.");
      setRegistrationsLoading(false);
      return;
    }

    const mapped: Registration[] = (data ?? []).map((row: any) => ({
      id: String(row.id),
      name: row.player_name ?? "",
      phone: row.phone ?? "",
      email: row.email ?? "",
      sport: row.sport ?? "",
      plan: row.plan ?? row.plan_id ?? "غير محددة",
      date: row.created_at
        ? new Date(row.created_at).toLocaleDateString("ar-EG")
        : "",
      status:
        row.status === "approved"
          ? "مقبول"
          : row.status === "rejected"
            ? "مرفوض"
            : "جديد",
      birthDate: row.birth_date ?? "",
      gender:
        row.gender === "male"
          ? "ذكر"
          : row.gender === "female"
            ? "أنثى"
            : row.gender ?? "",
      parentName: row.parent_name ?? "",
      notes: row.notes ?? "",
    }));

    setRegistrations(mapped);
    setRegistrationsLoading(false);
  };

  // تحميل الأعضاء
  const fetchMembers = async () => {
    setMembersLoading(true);
    setMembersError("");

    const { data, error } = await supabase
      .from("academy_members")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error(error);
      setMembersError("تعذر تحميل الأعضاء.");
      setMembersLoading(false);
      return;
    }

    const mapped: Member[] = (data ?? []).map((row: any) => ({
      id: String(row.id),
      registrationId: row.registration_id
        ? String(row.registration_id)
        : null,
      name: row.player_name ?? "",
      phone: row.phone ?? "",
      sport: row.sport ?? "",
      plan: row.plan_id ?? "غير محددة",
      startDate: row.joined_at
        ? new Date(row.joined_at).toLocaleDateString("en-CA")
        : "",
      status:
        row.membership_status === "active"
          ? "نشط"
          : row.membership_status === "inactive"
            ? "غير نشط"
            : "معلق",
    }));

    setMembers(mapped);
    setMembersLoading(false);
  };

  useEffect(() => {
    void fetchRegistrations();
    void fetchMembers();
  }, []);

  const newRegistrations = registrations.filter(
    (item) => item.status === "جديد",
  ).length;

  const activeMembers = members.filter(
    (item) => item.status === "نشط",
  ).length;

  const acceptedRegistrations = registrations.filter(
    (item) => item.status === "مقبول",
  ).length;

  const filteredRegistrations = useMemo(
    () =>
      registrations.filter((item) => {
        const matchesSearch =
          item.name.includes(search) ||
          item.phone.includes(search) ||
          item.sport.includes(search);

        const matchesStatus =
          registrationFilter === "الكل" ||
          item.status === registrationFilter;

        return matchesSearch && matchesStatus;
      }),
    [registrations, search, registrationFilter],
  );

  const filteredMembers = useMemo(
    () =>
      members.filter((item) => {
        const matchesSearch =
          item.name.includes(search) ||
          item.phone.includes(search) ||
          item.sport.includes(search);

        const matchesStatus =
          memberFilter === "الكل" || item.status === memberFilter;

        return matchesSearch && matchesStatus;
      }),
    [members, search, memberFilter],
  );

  const changeTab = (tab: Tab) => {
    setActiveTab(tab);
    setSearch("");
    setSidebarOpen(false);
    setSelectedRegistration(null);
  };

  // تحديث حالة طلب التسجيل
  const updateRegistration = async (
    id: string,
    status: RegistrationStatus,
  ) => {
    if (updatingRegistrationId) return;

    const databaseStatus =
      status === "مقبول"
        ? "approved"
        : status === "مرفوض"
          ? "rejected"
          : "pending";

    setUpdatingRegistrationId(id);

    const { error } = await supabase
      .from("academy_registrations")
      .update({ status: databaseStatus })
      .eq("id", id);

    setUpdatingRegistrationId(null);

    if (error) {
      console.error(error);
      showNotice("حدث خطأ أثناء تحديث حالة الطلب.");
      return;
    }

    setRegistrations((current) =>
      current.map((item) => (item.id === id ? { ...item, status } : item)),
    );

    setSelectedRegistration((current) =>
      current?.id === id ? { ...current, status } : current,
    );

    showNotice("تم تحديث حالة طلب التسجيل.");
  };

  // حذف طلب تسجيل
  const deleteRegistration = async (id: string) => {
    if (deletingId) return;

    const confirmed = window.confirm(
      "هل أنت متأكد من حذف طلب التسجيل؟ لا يمكن التراجع عن هذا الإجراء.",
    );

    if (!confirmed) return;

    setDeletingId(id);

    try {
      const { error } = await supabase
        .from("academy_registrations")
        .delete()
        .eq("id", id);

      if (error) throw error;

      setRegistrations((current) =>
        current.filter((item) => item.id !== id),
      );

      setSelectedRegistration((current) =>
        current?.id === id ? null : current,
      );

      showNotice("تم حذف طلب التسجيل بنجاح.");
    } catch (error) {
      console.error(error);
      showNotice("فشل الحذف. قد يكون الطلب مرتبطًا بعضو حالي.");
    } finally {
      setDeletingId(null);
    }
  };

  // حذف العضو وطلب التسجيل المرتبط به
  const deleteMember = async (id: string) => {
    if (deletingId) return;

    const confirmed = window.confirm(
      "سيتم حذف العضو وطلب التسجيل المرتبط به. هل تريد المتابعة؟",
    );

    if (!confirmed) return;

    const memberToDelete = members.find((member) => member.id === id);

    setDeletingId(id);

    try {
      const { data, error } = await supabase.rpc(
        "delete_academy_member_and_registration",
        { p_member_id: id },
      );

      if (error) throw error;

      if (!data) {
        showNotice("العضو غير موجود بالفعل.");
        return;
      }

      setMembers((current) =>
        current.filter((member) => member.id !== id),
      );

      if (memberToDelete?.registrationId) {
        setRegistrations((current) =>
          current.filter(
            (registration) =>
              registration.id !== memberToDelete.registrationId,
          ),
        );
      }

      showNotice("تم حذف العضو وطلب التسجيل المرتبط به.");
    } catch (error) {
      console.error(error);
      showNotice("فشل حذف العضو. تحقق من صلاحيات قاعدة البيانات.");
    } finally {
      setDeletingId(null);
    }
  };

  // تغيير حالة العضو
  const changeMemberStatus = async (
    id: string,
    status: MemberStatus,
  ) => {
    if (updatingMemberId) return;

    const databaseStatus =
      status === "نشط"
        ? "active"
        : status === "غير نشط"
          ? "inactive"
          : "pending";

    setUpdatingMemberId(id);

    const { error } = await supabase
      .from("academy_members")
      .update({ membership_status: databaseStatus })
      .eq("id", id);

    setUpdatingMemberId(null);

    if (error) {
      console.error(error);
      showNotice("تعذر تحديث حالة العضو.");
      return;
    }

    setMembers((current) =>
      current.map((member) =>
        member.id === id ? { ...member, status } : member,
      ),
    );

    showNotice("تم تحديث حالة العضو.");
  };

  // إضافة عضو يدويًا
  const addMember = () => {
    if (!newMemberName.trim() || !newMemberPhone.trim()) {
      showNotice("أدخل اسم اللاعب ورقم الهاتف.");
      return;
    }

    if (members.some((member) => member.phone === newMemberPhone.trim())) {
      showNotice("رقم الهاتف مسجل بالفعل.");
      return;
    }

    showNotice(
      "الإضافة اليدوية غير مربوطة بقاعدة البيانات حتى الآن. استخدم طلب التسجيل الإلكتروني.",
    );
  };

  // إضافة لعبة - واجهة محلية مؤقتًا
  const addSport = () => {
    const name = newSportName.trim();

    if (!name) {
      showNotice("اكتب اسم اللعبة أولاً.");
      return;
    }

    if (sports.includes(name)) {
      showNotice("اللعبة موجودة بالفعل.");
      return;
    }

    setSports((current) => [...current, name]);
    setNewSportName("");
    setShowAddSport(false);
    showNotice("تمت إضافة اللعبة في الواجهة الحالية.");
  };

  const pageTitles: Record<Tab, string> = {
    overview: "الرئيسية",
    registrations: "طلبات التسجيل",
    members: "إدارة الأعضاء",
    subscriptions: "الاشتراكات",
    sports: "الألعاب الرياضية",
    content: "محتوى الموقع",
    messages: "الرسائل",
    settings: "الإعدادات",
  };

  const searchPlaceholder =
    activeTab === "registrations"
      ? "ابحث باسم اللاعب أو رقم الهاتف..."
      : "ابحث عن عضو...";

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-brand-gray font-sans text-brand-dark"
    >
      <AnimatePresence>
        {notice && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="fixed left-1/2 top-5 z-[100] flex -translate-x-1/2 items-center gap-3 rounded-xl bg-brand-dark px-5 py-3 text-sm font-bold text-white shadow-xl"
          >
            <Check size={17} className="text-emerald-400" />
            {notice}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex min-h-screen">
        <AnimatePresence>
          {sidebarOpen && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              aria-label="إغلاق القائمة"
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 z-40 bg-black/50 lg:hidden"
            />
          )}
        </AnimatePresence>

        <aside
          className={`fixed inset-y-0 right-0 z-50 flex w-[270px] flex-col bg-brand-dark text-white transition-transform duration-300 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
            sidebarOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex h-[82px] items-center justify-between border-b border-white/10 px-6">
            <div>
              <h2 className="text-xl font-black tracking-wide">القريتا</h2>
              <p className="mt-1 text-[10px] tracking-[2px] text-white/40">
                ADMINISTRATION
              </p>
            </div>

            <button
              onClick={() => setSidebarOpen(false)}
              aria-label="إغلاق القائمة"
              className="rounded-lg p-2 text-white/60 hover:bg-white/10 lg:hidden"
            >
              <X size={20} />
            </button>
          </div>

          <div className="border-b border-white/10 px-5 py-5">
            <div className="flex items-center gap-3">
              <div className="flex size-11 items-center justify-center rounded-xl bg-brand-primary text-white">
                <ShieldCheck size={21} />
              </div>
              <div>
                <p className="text-sm font-bold">لوحة الإدارة</p>
                <p className="mt-1 text-xs text-white/40">إدارة الأكاديمية</p>
              </div>
            </div>
          </div>

          <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-5">
            <p className="mb-3 px-3 text-[10px] font-bold tracking-widest text-white/30">
              القائمة الرئيسية
            </p>

            {navigation.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => changeTab(item.id)}
                  className={`flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-sm font-semibold transition ${
                    active
                      ? "bg-brand-primary text-white"
                      : "text-white/55 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon size={18} />
                    {item.label}
                  </span>

                  {item.id === "registrations" && newRegistrations > 0 && (
                    <span className="flex size-5 items-center justify-center rounded-full bg-white text-[10px] font-black text-brand-primary">
                      {newRegistrations}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="border-t border-white/10 p-4">
            <div className="rounded-xl bg-white/5 p-4">
              <div className="flex items-center gap-2 text-xs font-bold text-white/80">
                <Activity size={15} className="text-emerald-400" />
                حالة لوحة الإدارة
              </div>
              <p className="mt-2 text-[11px] leading-6 text-white/40">
                طلبات التسجيل والأعضاء متصلون بقاعدة البيانات.
                <br />
                بعض الأقسام الأخرى تحتاج إلى ربط إضافي.
              </p>
            </div>

            <button
              onClick={async () => {
                const confirmed = window.confirm("هل تريد تسجيل الخروج؟");
                if (!confirmed) return;

                const { error } = await supabase.auth.signOut();

                if (error) {
                  console.error(error);
                  showNotice("تعذر تسجيل الخروج.");
                  return;
                }

                window.location.href = "/login";
              }}
              className="mt-3 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-white/50 transition hover:bg-white/5 hover:text-white"
            >
              <LogOut size={17} />
              تسجيل الخروج
            </button>
          </div>
        </aside>

        <section className="min-w-0 flex-1">
          <header className="sticky top-0 z-30 flex h-[82px] items-center justify-between border-b border-brand-dark/5 bg-white/95 px-3 backdrop-blur min-[576px]:px-4 md:px-[18px] min-[993px]:px-5">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSidebarOpen(true)}
                aria-label="فتح القائمة"
                className="rounded-xl border border-brand-dark/10 p-2.5 lg:hidden"
              >
                <Menu size={20} />
              </button>

              <div>
                <p className="text-[11px] text-brand-dark/40">
                  لوحة التحكم / {pageTitles[activeTab]}
                </p>
                <h1 className="mt-1 text-base font-black sm:text-lg">
                  {pageTitles[activeTab]}
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-4">
              {(activeTab === "registrations" ||
                activeTab === "members") && (
                <div className="relative hidden sm:block">
                  <Search
                    size={17}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-dark/30"
                  />
                  <input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder={searchPlaceholder}
                    className="h-10 w-56 rounded-xl border border-brand-dark/10 bg-brand-gray pr-10 pl-3 text-xs outline-none focus:border-brand-primary"
                  />
                </div>
              )}

              <button
                onClick={() => changeTab("registrations")}
                aria-label="الإشعارات"
                className="relative flex size-10 items-center justify-center rounded-xl border border-brand-dark/10 text-brand-dark/60 transition hover:bg-brand-gray"
              >
                <Bell size={18} />
                {newRegistrations > 0 && (
                  <span className="absolute -right-1 -top-1 size-2.5 rounded-full border-2 border-white bg-brand-primary" />
                )}
              </button>

              <div className="hidden h-9 w-px bg-brand-dark/10 sm:block" />

              <div className="hidden items-center gap-3 sm:flex">
                <div className="text-left">
                  <p className="text-xs font-bold">مدير الأكاديمية</p>
                  <p className="mt-1 text-[10px] text-brand-dark/40">
                    Administrator
                  </p>
                </div>
                <div className="flex size-10 items-center justify-center rounded-xl bg-brand-primary text-white">
                  <ShieldCheck size={19} />
                </div>
              </div>
            </div>
          </header>

          <div className="px-3 py-7 min-[576px]:px-4 md:px-[18px] min-[993px]:px-5">
            {/* الرئيسية */}
            {activeTab === "overview" && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="mb-7">
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                      <h2 className="text-xl font-black sm:text-2xl">
                        أهلاً بك في لوحة الإدارة
                      </h2>
                      <p className="mt-2 text-sm text-brand-dark/50">
                        تابع نشاط أكاديمية القريتا من مكان واحد.
                      </p>
                    </div>

                    <button
                      onClick={() => changeTab("registrations")}
                      className="flex items-center justify-center gap-2 rounded-xl bg-brand-primary px-5 py-3 text-sm font-bold text-white transition hover:bg-brand-primary/90"
                    >
                      مراجعة الطلبات
                      <ArrowUpLeft size={17} />
                    </button>
                  </div>

                  <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-6 text-amber-800">
                    <strong>تنبيه:</strong> أرقام الأعضاء والطلبات حقيقية من
                    قاعدة البيانات. لا يتم عرض إيرادات فعلية لعدم وجود سجل
                    مدفوعات مؤكد.
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 xl:grid-cols-4">
                  <StatCard
                    title="إجمالي الأعضاء"
                    value={formatNumber(members.length)}
                    change="بيانات فعلية"
                    icon={Users}
                    detail="إجمالي الأعضاء المسجلين"
                  />
                  <StatCard
                    title="طلبات التسجيل الجديدة"
                    value={formatNumber(newRegistrations)}
                    change="طلبات جديدة"
                    icon={UserPlus}
                    detail="من قاعدة البيانات"
                  />
                  <StatCard
                    title="الاشتراكات النشطة"
                    value={formatNumber(activeMembers)}
                    change="حالة العضوية"
                    icon={CreditCard}
                    detail="الأعضاء ذوو الحالة النشطة"
                  />
                  <StatCard
                    title="طلبات مقبولة"
                    value={formatNumber(acceptedRegistrations)}
                    change="طلبات"
                    icon={ClipboardList}
                    detail="طلبات تم قبولها"
                  />
                </div>

                <div className="mt-6 grid grid-cols-1 gap-5 xl:grid-cols-3">
                  <div className="rounded-2xl border border-brand-dark/5 bg-white p-5 xl:col-span-2">
                    <div className="mb-6 flex items-center justify-between">
                      <div>
                        <h3 className="font-black">طلبات التسجيل الأخيرة</h3>
                        <p className="mt-1 text-xs text-brand-dark/40">
                          أحدث طلبات الانضمام للأكاديمية
                        </p>
                      </div>
                      <button
                        onClick={() => changeTab("registrations")}
                        className="flex items-center gap-1 text-xs font-bold text-brand-primary"
                      >
                        عرض الكل
                        <ChevronLeft size={15} />
                      </button>
                    </div>

                    {registrationsLoading ? (
                      <p className="py-10 text-center text-sm text-brand-dark/50">
                        جاري تحميل الطلبات...
                      </p>
                    ) : registrationsError ? (
                      <p className="py-10 text-center text-sm text-red-600">
                        {registrationsError}
                      </p>
                    ) : registrations.length === 0 ? (
                      <EmptyState
                        title="لا توجد طلبات"
                        description="ستظهر طلبات التسجيل الجديدة هنا."
                      />
                    ) : (
                      <DataTable>
                        <thead>
                          <tr className="border-b border-brand-dark/5 text-xs text-brand-dark/40">
                            <th className="pb-4 font-medium">اسم اللاعب</th>
                            <th className="pb-4 font-medium">اللعبة</th>
                            <th className="pb-4 font-medium">الباقة</th>
                            <th className="pb-4 font-medium">الحالة</th>
                            <th className="pb-4 font-medium">التفاصيل</th>
                          </tr>
                        </thead>
                        <tbody>
                          {registrations.slice(0, 5).map((item) => (
                            <tr
                              key={item.id}
                              className="border-b border-brand-dark/5 last:border-0"
                            >
                              <td className="py-4 text-sm font-bold">
                                {item.name}
                              </td>
                              <td className="py-4 text-xs text-brand-dark/60">
                                {item.sport}
                              </td>
                              <td className="py-4 text-xs text-brand-dark/60">
                                {item.plan}
                              </td>
                              <td className="py-4">
                                <StatusBadge status={item.status} />
                              </td>
                              <td className="py-4">
                                <button
                                  onClick={() => {
                                    setSelectedRegistration(item);
                                    setActiveTab("registrations");
                                  }}
                                  aria-label="عرض الطلب"
                                  className="rounded-lg p-2 text-brand-dark/50 hover:bg-brand-gray"
                                >
                                  <Eye size={17} />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </DataTable>
                    )}
                  </div>

                  <div className="rounded-2xl border border-brand-dark/5 bg-white p-5">
                    <h3 className="font-black">إجراءات سريعة</h3>
                    <p className="mt-1 text-xs text-brand-dark/40">
                      الوصول السريع لأهم الأقسام
                    </p>

                    <div className="mt-5 space-y-3">
                      {[
                        {
                          label: "إضافة عضو جديد",
                          icon: UserPlus,
                          action: () => setShowAddMember(true),
                        },
                        {
                          label: "طلبات التسجيل",
                          icon: ClipboardList,
                          action: () => changeTab("registrations"),
                        },
                        {
                          label: "إدارة الاشتراكات",
                          icon: CreditCard,
                          action: () => changeTab("subscriptions"),
                        },
                        {
                          label: "الألعاب الرياضية",
                          icon: Dumbbell,
                          action: () => changeTab("sports"),
                        },
                      ].map((item) => {
                        const Icon = item.icon;

                        return (
                          <button
                            key={item.label}
                            onClick={item.action}
                            className="flex w-full items-center justify-between rounded-xl border border-brand-dark/5 p-4 text-sm font-bold transition hover:border-brand-primary/30 hover:bg-brand-gray"
                          >
                            <span className="flex items-center gap-3">
                              <Icon size={18} className="text-brand-primary" />
                              {item.label}
                            </span>
                            <ArrowUpLeft
                              size={16}
                              className="text-brand-dark/30"
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="mt-5 rounded-2xl border border-brand-dark/5 bg-white p-5">
                  <div className="mb-5 flex items-center justify-between">
                    <div>
                      <h3 className="font-black">نظرة سريعة على الأعضاء</h3>
                      <p className="mt-1 text-xs text-brand-dark/40">
                        توزيع الحالات داخل قائمة الأعضاء
                      </p>
                    </div>
                    <Activity className="text-brand-primary" size={21} />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {[
                      {
                        title: "أعضاء نشطون",
                        count: activeMembers,
                        color: "bg-emerald-500",
                      },
                      {
                        title: "أعضاء غير نشطين",
                        count: members.filter(
                          (item) => item.status === "غير نشط",
                        ).length,
                        color: "bg-gray-400",
                      },
                      {
                        title: "أعضاء معلقون",
                        count: members.filter(
                          (item) => item.status === "معلق",
                        ).length,
                        color: "bg-amber-500",
                      },
                    ].map((item) => (
                      <div
                        key={item.title}
                        className="rounded-xl bg-brand-gray p-4"
                      >
                        <div className="flex items-center gap-2 text-xs text-brand-dark/55">
                          <span className={`size-2 rounded-full ${item.color}`} />
                          {item.title}
                        </div>
                        <p className="mt-3 text-2xl font-black">
                          {formatNumber(item.count)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* طلبات التسجيل */}
            {activeTab === "registrations" && (
              <motion.div
                key="registrations"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <SectionHeading
                  title="طلبات التسجيل الإلكتروني"
                  description="راجع طلبات اللاعبين الجدد ووافق على انضمامهم للأكاديمية."
                />

                <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {[
                    {
                      label: "كل الطلبات",
                      value: registrations.length,
                      color: "text-brand-dark",
                    },
                    {
                      label: "طلبات جديدة",
                      value: newRegistrations,
                      color: "text-blue-600",
                    },
                    {
                      label: "طلبات مقبولة",
                      value: acceptedRegistrations,
                      color: "text-emerald-600",
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-brand-dark/5 bg-white p-4"
                    >
                      <p className="text-xs text-brand-dark/50">{item.label}</p>
                      <p className={`mt-2 text-2xl font-black ${item.color}`}>
                        {formatNumber(item.value)}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mb-4 flex flex-col gap-3 rounded-2xl border border-brand-dark/5 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="relative flex-1 sm:max-w-sm">
                    <Search
                      size={17}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-dark/30"
                    />
                    <input
                      value={search}
                      onChange={(event) => setSearch(event.target.value)}
                      placeholder="ابحث باسم اللاعب أو رقم الهاتف..."
                      className="h-11 w-full rounded-xl border border-brand-dark/10 pr-10 pl-3 text-xs outline-none focus:border-brand-primary"
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <Filter size={16} className="text-brand-dark/40" />
                    <select
                      value={registrationFilter}
                      onChange={(event) =>
                        setRegistrationFilter(event.target.value)
                      }
                      className="h-11 rounded-xl border border-brand-dark/10 bg-white px-3 text-xs outline-none focus:border-brand-primary"
                    >
                      <option>الكل</option>
                      <option>جديد</option>
                      <option>مقبول</option>
                      <option>مرفوض</option>
                    </select>
                  </div>
                </div>

                <div className="rounded-2xl border border-brand-dark/5 bg-white p-4 sm:p-5">
                  {registrationsLoading ? (
                    <p className="py-12 text-center text-sm text-brand-dark/50">
                      جاري تحميل طلبات التسجيل...
                    </p>
                  ) : registrationsError ? (
                    <div className="py-10 text-center">
                      <p className="text-sm text-red-600">
                        {registrationsError}
                      </p>
                      <button
                        onClick={fetchRegistrations}
                        className="mt-4 rounded-xl bg-brand-primary px-5 py-2.5 text-xs font-bold text-white"
                      >
                        إعادة المحاولة
                      </button>
                    </div>
                  ) : filteredRegistrations.length === 0 ? (
                    <EmptyState
                      title="لا توجد طلبات مطابقة"
                      description="جرّب تغيير كلمات البحث أو الفلتر."
                    />
                  ) : (
                    <DataTable>
                      <thead>
                        <tr className="border-b border-brand-dark/5 text-xs text-brand-dark/40">
                          <th className="pb-4 font-medium">اللاعب</th>
                          <th className="pb-4 font-medium">رقم الهاتف</th>
                          <th className="pb-4 font-medium">اللعبة</th>
                          <th className="pb-4 font-medium">الباقة</th>
                          <th className="pb-4 font-medium">تاريخ الطلب</th>
                          <th className="pb-4 font-medium">الحالة</th>
                          <th className="pb-4 font-medium">الإجراءات</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredRegistrations.map((item) => (
                          <tr
                            key={item.id}
                            className="border-b border-brand-dark/5 last:border-0"
                          >
                            <td className="py-4 text-sm font-bold">
                              {item.name}
                            </td>
                            <td className="py-4 text-xs" dir="ltr">
                              {item.phone}
                            </td>
                            <td className="py-4 text-xs">{item.sport}</td>
                            <td className="py-4 text-xs">{item.plan}</td>
                            <td className="py-4 text-xs text-brand-dark/50">
                              {item.date}
                            </td>
                            <td className="py-4">
                              <StatusBadge status={item.status} />
                            </td>
                            <td className="py-4">
                              <div className="flex items-center gap-1">
                                <button
                                  onClick={() =>
                                    setSelectedRegistration(item)
                                  }
                                  aria-label="عرض التفاصيل"
                                  className="rounded-lg p-2 text-brand-dark/50 hover:bg-brand-gray"
                                >
                                  <Eye size={16} />
                                </button>

                                {item.status === "جديد" && (
                                  <>
                                    <button
                                      disabled={
                                        updatingRegistrationId === item.id
                                      }
                                      onClick={() =>
                                        updateRegistration(item.id, "مقبول")
                                      }
                                      aria-label="قبول الطلب"
                                      className="rounded-lg p-2 text-emerald-600 hover:bg-emerald-50 disabled:opacity-40"
                                    >
                                      <Check size={17} />
                                    </button>

                                    <button
                                      disabled={
                                        updatingRegistrationId === item.id
                                      }
                                      onClick={() =>
                                        updateRegistration(item.id, "مرفوض")
                                      }
                                      aria-label="رفض الطلب"
                                      className="rounded-lg p-2 text-red-500 hover:bg-red-50 disabled:opacity-40"
                                    >
                                      <XCircle size={17} />
                                    </button>
                                  </>
                                )}

                                <button
                                  disabled={deletingId === item.id}
                                  onClick={() => deleteRegistration(item.id)}
                                  aria-label="حذف طلب التسجيل"
                                  className="rounded-lg p-2 text-red-500 hover:bg-red-50 disabled:opacity-40"
                                >
                                  <Trash2 size={16} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </DataTable>
                  )}
                </div>
              </motion.div>
            )}

            {/* الأعضاء */}
            {activeTab === "members" && (
              <motion.div
                key="members"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <SectionHeading
                  title="إدارة الأعضاء"
                  description="إدارة بيانات اللاعبين وحالة عضوياتهم."
                  action={
                    <button
                      onClick={() => setShowAddMember(true)}
                      className="flex items-center justify-center gap-2 rounded-xl bg-brand-primary px-5 py-3 text-sm font-bold text-white hover:bg-brand-primary/90"
                    >
                      <Plus size={17} />
                      إضافة عضو
                    </button>
                  }
                />

                <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div className="rounded-xl bg-white p-4">
                    <p className="text-xs text-brand-dark/50">إجمالي الأعضاء</p>
                    <p className="mt-2 text-2xl font-black">
                      {formatNumber(members.length)}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white p-4">
                    <p className="text-xs text-brand-dark/50">النشطون</p>
                    <p className="mt-2 text-2xl font-black text-emerald-600">
                      {formatNumber(activeMembers)}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white p-4">
                    <p className="text-xs text-brand-dark/50">غير النشطين</p>
                    <p className="mt-2 text-2xl font-black text-brand-dark/60">
                      {formatNumber(
                        members.filter((item) => item.status !== "نشط").length,
                      )}
                    </p>
                  </div>
                </div>

                <div className="mb-4 flex flex-col gap-3 rounded-2xl bg-white p-4 sm:flex-row sm:items-center">
                  <div className="relative flex-1">
                    <Search
                      size={17}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-dark/30"
                    />
                    <input
                      value={search}
                      onChange={(event) => setSearch(event.target.value)}
                      placeholder="ابحث باسم اللاعب أو رقم الهاتف..."
                      className="h-11 w-full rounded-xl border border-brand-dark/10 pr-10 pl-3 text-xs outline-none focus:border-brand-primary"
                    />
                  </div>

                  <select
                    value={memberFilter}
                    onChange={(event) => setMemberFilter(event.target.value)}
                    className="h-11 rounded-xl border border-brand-dark/10 bg-white px-3 text-xs outline-none"
                  >
                    <option>الكل</option>
                    <option>نشط</option>
                    <option>غير نشط</option>
                    <option>معلق</option>
                  </select>
                </div>

                <div className="rounded-2xl border border-brand-dark/5 bg-white p-4 sm:p-5">
                  {membersLoading ? (
                    <p className="py-12 text-center text-sm text-brand-dark/50">
                      جاري تحميل الأعضاء...
                    </p>
                  ) : membersError ? (
                    <div className="py-10 text-center">
                      <p className="text-sm text-red-600">{membersError}</p>
                      <button
                        onClick={fetchMembers}
                        className="mt-4 rounded-xl bg-brand-primary px-5 py-2.5 text-xs font-bold text-white"
                      >
                        إعادة المحاولة
                      </button>
                    </div>
                  ) : filteredMembers.length === 0 ? (
                    <EmptyState
                      title="لا يوجد أعضاء"
                      description="لم يتم العثور على أعضاء مطابقين."
                    />
                  ) : (
                    <DataTable>
                      <thead>
                        <tr className="border-b border-brand-dark/5 text-xs text-brand-dark/40">
                          <th className="pb-4 font-medium">اسم اللاعب</th>
                          <th className="pb-4 font-medium">الهاتف</th>
                          <th className="pb-4 font-medium">اللعبة</th>
                          <th className="pb-4 font-medium">الباقة</th>
                          <th className="pb-4 font-medium">تاريخ الانضمام</th>
                          <th className="pb-4 font-medium">الحالة</th>
                          <th className="pb-4 font-medium">الإجراءات</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredMembers.map((item) => (
                          <tr
                            key={item.id}
                            className="border-b border-brand-dark/5 last:border-0"
                          >
                            <td className="py-4 text-sm font-bold">
                              {item.name}
                            </td>
                            <td className="py-4 text-xs" dir="ltr">
                              {item.phone}
                            </td>
                            <td className="py-4 text-xs">{item.sport}</td>
                            <td className="py-4 text-xs">{item.plan}</td>
                            <td className="py-4 text-xs text-brand-dark/50">
                              {item.startDate}
                            </td>
                            <td className="py-4">
                              <StatusBadge status={item.status} />
                            </td>
                            <td className="py-4">
                              <div className="flex items-center gap-1">
                                <select
                                  aria-label={`تغيير حالة ${item.name}`}
                                  value={item.status}
                                  disabled={updatingMemberId === item.id}
                                  onChange={(event) =>
                                    changeMemberStatus(
                                      item.id,
                                      event.target.value as MemberStatus,
                                    )
                                  }
                                  className="max-w-[105px] rounded-lg border border-brand-dark/10 bg-white p-2 text-[10px] outline-none disabled:opacity-50"
                                >
                                  <option>نشط</option>
                                  <option>غير نشط</option>
                                  <option>معلق</option>
                                </select>

                                <button
                                  disabled={deletingId === item.id}
                                  onClick={() => deleteMember(item.id)}
                                  aria-label="حذف العضو"
                                  className="rounded-lg p-2 text-red-500 hover:bg-red-50 disabled:opacity-40"
                                >
                                  <Trash2 size={16} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </DataTable>
                  )}
                </div>
              </motion.div>
            )}

            {/* الاشتراكات */}
            {activeTab === "subscriptions" && (
              <motion.div
                key="subscriptions"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <SubscriptionsTab />
              </motion.div>
            )}

            {/* الألعاب الرياضية */}
            {activeTab === "sports" && (
              <motion.div
                key="sports"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <SectionHeading
                  title="الألعاب الرياضية"
                  description="إدارة الألعاب المتاحة داخل أكاديمية القريتا."
                  action={
                    <button
                      onClick={() => setShowAddSport(true)}
                      className="flex items-center gap-2 rounded-xl bg-brand-primary px-5 py-3 text-sm font-bold text-white"
                    >
                      <Plus size={17} />
                      إضافة لعبة
                    </button>
                  }
                />

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {sports.map((sport, index) => (
                    <div
                      key={sport}
                      className="rounded-2xl border border-brand-dark/5 bg-white p-5"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex size-12 items-center justify-center rounded-xl bg-brand-primary/10 text-brand-primary">
                          <Dumbbell size={23} />
                        </div>
                        <span className="text-xs font-bold text-brand-dark/30">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>

                      <h3 className="mt-5 font-black">{sport}</h3>
                      <p className="mt-2 text-xs text-brand-dark/45">
                        لعبة ضمن أنشطة الأكاديمية
                      </p>

                      <button
                        onClick={() => {
                          if (!window.confirm(`هل تريد حذف لعبة ${sport}؟`))
                            return;

                          setSports((current) =>
                            current.filter((item) => item !== sport),
                          );

                          showNotice("تم حذف اللعبة من الواجهة الحالية.");
                        }}
                        className="mt-5 flex items-center gap-2 text-xs font-bold text-red-500"
                      >
                        <Trash2 size={15} />
                        حذف اللعبة
                      </button>
                    </div>
                  ))}
                </div>

                {sports.length === 0 && (
                  <EmptyState
                    title="لا توجد ألعاب"
                    description="يمكنك إضافة الألعاب الرياضية من الزر بالأعلى."
                  />
                )}
              </motion.div>
            )}

            {/* محتوى الموقع */}
            {activeTab === "content" && (
              <motion.div
                key="content"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <SectionHeading
                  title="إدارة محتوى الموقع"
                  description="الأقسام التي سيتم التحكم في محتواها من لوحة الإدارة."
                />

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {[
                    {
                      title: "المدربين",
                      description: "إضافة وتعديل بيانات المدربين وصورهم.",
                      icon: Users,
                    },
                    {
                      title: "الأخبار والمقالات",
                      description: "إدارة أخبار الأكاديمية والمقالات.",
                      icon: Newspaper,
                    },
                    {
                      title: "معرض الصور",
                      description: "إضافة وتنظيم صور وفعاليات الأكاديمية.",
                      icon: Image,
                    },
                    {
                      title: "جدول التدريبات",
                      description: "إدارة مواعيد الحصص والتدريبات.",
                      icon: CalendarCheck,
                    },
                    {
                      title: "صفحات الموقع",
                      description: "إدارة النصوص والمعلومات التعريفية.",
                      icon: FileText,
                    },
                    {
                      title: "بيانات التواصل",
                      description: "إدارة أرقام الهاتف ووسائل التواصل.",
                      icon: Phone,
                    },
                  ].map((item) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={item.title}
                        className="rounded-2xl border border-brand-dark/5 bg-white p-5"
                      >
                        <div className="flex size-12 items-center justify-center rounded-xl bg-brand-primary/10 text-brand-primary">
                          <Icon size={23} />
                        </div>

                        <h3 className="mt-5 font-black">{item.title}</h3>
                        <p className="mt-2 text-xs leading-6 text-brand-dark/50">
                          {item.description}
                        </p>

                        <button
                          onClick={() =>
                            showNotice(
                              "هذا القسم يحتاج إلى ربط جداول المحتوى بقاعدة البيانات.",
                            )
                          }
                          className="mt-5 flex items-center gap-2 text-xs font-bold text-brand-primary"
                        >
                          إدارة القسم
                          <ArrowUpLeft size={15} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* الرسائل */}
            {activeTab === "messages" && (
              <motion.div
                key="messages"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <SectionHeading
                  title="رسائل التواصل"
                  description="هنا ستظهر رسائل واستفسارات الزوار المرسلة من الموقع."
                />

                <div className="rounded-2xl border border-brand-dark/5 bg-white p-5">
                  <EmptyState
                    title="قسم الرسائل يحتاج إلى ربط"
                    description="لم يتم ربط عرض الرسائل بأعمدة جدول academy_messages بعد."
                  />
                </div>
              </motion.div>
            )}

            {/* الإعدادات */}
            {activeTab === "settings" && (
              <motion.div
                key="settings"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <SectionHeading
                  title="إعدادات لوحة الإدارة"
                  description="إعدادات عامة للوحة التحكم وحساب المدير."
                />

                <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
                  <div className="rounded-2xl border border-brand-dark/5 bg-white p-5">
                    <h3 className="font-black">بيانات الأكاديمية</h3>
                    <p className="mt-2 text-xs text-brand-dark/45">
                      هذه البيانات ظاهرة في النموذج فقط حتى يتم ربط جدول
                      الإعدادات.
                    </p>

                    <div className="mt-6 space-y-4">
                      <label className="block">
                        <span className="mb-2 block text-xs font-bold">
                          اسم الأكاديمية
                        </span>
                        <input
                          defaultValue="القريتا"
                          className="h-12 w-full rounded-xl border border-brand-dark/10 px-4 text-sm outline-none focus:border-brand-primary"
                        />
                      </label>

                      <label className="block">
                        <span className="mb-2 block text-xs font-bold">
                          البريد الإلكتروني
                        </span>
                        <input
                          type="email"
                          defaultValue="info@example.com"
                          className="h-12 w-full rounded-xl border border-brand-dark/10 px-4 text-sm outline-none focus:border-brand-primary"
                        />
                      </label>

                      <label className="block">
                        <span className="mb-2 block text-xs font-bold">
                          رقم الهاتف
                        </span>
                        <input
                          defaultValue="01000000000"
                          dir="ltr"
                          className="h-12 w-full rounded-xl border border-brand-dark/10 px-4 text-sm outline-none focus:border-brand-primary"
                        />
                      </label>
                    </div>

                    <button
                      onClick={() => {
                        setSettingsSaved(true);
                        showNotice("تم الحفظ في الواجهة الحالية فقط.");
                      }}
                      className="mt-6 flex items-center gap-2 rounded-xl bg-brand-primary px-5 py-3 text-sm font-bold text-white"
                    >
                      <Save size={16} />
                      حفظ التغييرات
                    </button>

                    {settingsSaved && (
                      <p className="mt-3 text-xs text-emerald-600">
                        تم تحديث حالة الحفظ التجريبية.
                      </p>
                    )}
                  </div>

                  <div className="rounded-2xl border border-brand-dark/5 bg-white p-5">
                    <h3 className="font-black">الأمان والصلاحيات</h3>
                    <p className="mt-2 text-xs leading-6 text-brand-dark/45">
                      إدارة الدخول والصلاحيات تتم من خلال نظام المصادقة
                      وسياسات قاعدة البيانات.
                    </p>

                    <div className="mt-6 space-y-3">
                      {[
                        "تسجيل دخول المدير",
                        "إدارة حسابات الموظفين",
                        "تحديد صلاحيات المستخدمين",
                        "سجل العمليات الإدارية",
                      ].map((item) => (
                        <div
                          key={item}
                          className="flex items-center gap-3 rounded-xl bg-brand-gray p-4 text-sm font-semibold"
                        >
                          <ShieldCheck
                            size={18}
                            className="text-brand-primary"
                          />
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </section>
      </div>

      {/* تفاصيل طلب التسجيل */}
      <AnimatePresence>
        {selectedRegistration && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 p-3"
            onClick={() => setSelectedRegistration(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20 }}
              onClick={(event) => event.stopPropagation()}
              className="w-full max-w-lg rounded-2xl bg-white p-5 sm:p-7"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-black">تفاصيل طلب التسجيل</h3>
                  <p className="mt-1 text-xs text-brand-dark/45">
                    مراجعة بيانات اللاعب
                  </p>
                </div>

                <button
                  onClick={() => setSelectedRegistration(null)}
                  aria-label="إغلاق"
                  className="rounded-lg p-2 hover:bg-brand-gray"
                >
                  <X size={19} />
                </button>
              </div>

              <div className="mt-6 grid max-h-[55vh] grid-cols-1 gap-4 overflow-y-auto sm:grid-cols-2">
                {[
                  ["اسم اللاعب", selectedRegistration.name],
                  ["رقم الهاتف", selectedRegistration.phone],
                  [
                    "البريد الإلكتروني",
                    selectedRegistration.email || "غير متوفر",
                  ],
                  ["اللعبة", selectedRegistration.sport],
                  ["الباقة", selectedRegistration.plan],
                  ["تاريخ الميلاد", selectedRegistration.birthDate || "—"],
                  ["النوع", selectedRegistration.gender || "—"],
                  ["اسم ولي الأمر", selectedRegistration.parentName || "—"],
                  ["تاريخ الطلب", selectedRegistration.date],
                  ["ملاحظات", selectedRegistration.notes || "لا توجد ملاحظات"],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-xl bg-brand-gray p-4">
                    <p className="text-[11px] text-brand-dark/45">{label}</p>
                    <p className="mt-2 break-words text-sm font-bold">
                      {value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between">
                <span className="text-xs text-brand-dark/50">حالة الطلب</span>
                <StatusBadge status={selectedRegistration.status} />
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                {selectedRegistration.status === "جديد" && (
                  <>
                    <button
                      disabled={
                        updatingRegistrationId === selectedRegistration.id
                      }
                      onClick={() =>
                        updateRegistration(selectedRegistration.id, "مقبول")
                      }
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3 text-sm font-bold text-white disabled:opacity-50"
                    >
                      <Check size={17} />
                      قبول الطلب
                    </button>

                    <button
                      disabled={
                        updatingRegistrationId === selectedRegistration.id
                      }
                      onClick={() =>
                        updateRegistration(selectedRegistration.id, "مرفوض")
                      }
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-50 py-3 text-sm font-bold text-red-600 disabled:opacity-50"
                    >
                      <XCircle size={17} />
                      رفض الطلب
                    </button>
                  </>
                )}

                <button
                  disabled={deletingId === selectedRegistration.id}
                  onClick={() =>
                    deleteRegistration(selectedRegistration.id)
                  }
                  className="flex items-center justify-center gap-2 rounded-xl border border-red-200 px-4 py-3 text-sm font-bold text-red-600 disabled:opacity-50"
                >
                  <Trash2 size={16} />
                  حذف الطلب
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* إضافة عضو */}
      <AnimatePresence>
        {showAddMember && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/50 p-3"
            onClick={() => setShowAddMember(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              onClick={(event) => event.stopPropagation()}
              className="w-full max-w-md rounded-2xl bg-white p-6"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-black">إضافة عضو جديد</h3>
                <button
                  onClick={() => setShowAddMember(false)}
                  aria-label="إغلاق"
                  className="rounded-lg p-2 hover:bg-brand-gray"
                >
                  <X size={19} />
                </button>
              </div>

              <div className="mt-6 space-y-4">
                <label className="block">
                  <span className="mb-2 block text-xs font-bold">
                    اسم اللاعب
                  </span>
                  <input
                    value={newMemberName}
                    onChange={(event) => setNewMemberName(event.target.value)}
                    placeholder="أدخل اسم اللاعب"
                    className="h-12 w-full rounded-xl border border-brand-dark/10 px-4 text-sm outline-none focus:border-brand-primary"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-xs font-bold">
                    رقم الهاتف
                  </span>
                  <input
                    value={newMemberPhone}
                    onChange={(event) => setNewMemberPhone(event.target.value)}
                    placeholder="01xxxxxxxxx"
                    inputMode="tel"
                    dir="ltr"
                    className="h-12 w-full rounded-xl border border-brand-dark/10 px-4 text-sm outline-none focus:border-brand-primary"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-xs font-bold">
                    اللعبة الرياضية
                  </span>
                  <select
                    value={newMemberSport}
                    onChange={(event) => setNewMemberSport(event.target.value)}
                    className="h-12 w-full rounded-xl border border-brand-dark/10 bg-white px-4 text-sm outline-none focus:border-brand-primary"
                  >
                    {sports.map((sport) => (
                      <option key={sport}>{sport}</option>
                    ))}
                  </select>
                </label>
              </div>

              <button
                onClick={addMember}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-primary py-3.5 text-sm font-bold text-white"
              >
                <Plus size={17} />
                إضافة العضو
              </button>

              <p className="mt-3 text-center text-[11px] leading-5 text-amber-700">
                الإضافة اليدوية لم يتم ربطها بقاعدة البيانات حتى الآن.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* إضافة لعبة */}
      <AnimatePresence>
        {showAddSport && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/50 p-3"
            onClick={() => setShowAddSport(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              onClick={(event) => event.stopPropagation()}
              className="w-full max-w-md rounded-2xl bg-white p-6"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-black">إضافة لعبة رياضية</h3>
                <button
                  onClick={() => setShowAddSport(false)}
                  aria-label="إغلاق"
                  className="rounded-lg p-2 hover:bg-brand-gray"
                >
                  <X size={19} />
                </button>
              </div>

              <label className="mt-6 block">
                <span className="mb-2 block text-xs font-bold">
                  اسم اللعبة
                </span>
                <input
                  value={newSportName}
                  onChange={(event) => setNewSportName(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") addSport();
                  }}
                  placeholder="مثال: التنس"
                  className="h-12 w-full rounded-xl border border-brand-dark/10 px-4 text-sm outline-none focus:border-brand-primary"
                />
              </label>

              <button
                onClick={addSport}
                className="mt-5 w-full rounded-xl bg-brand-primary py-3.5 text-sm font-bold text-white"
              >
                إضافة اللعبة
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}