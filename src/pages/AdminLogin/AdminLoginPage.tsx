
import { Link } from "react-router-dom";
import { ArrowRight, LockKeyhole } from "lucide-react";

export default function AdminLoginPage() {
  return (
    <main
      dir="rtl"
      className="flex min-h-screen items-center justify-center bg-brand-dark px-3 min-[576px]:px-4 md:px-[18px] min-[993px]:px-5"
    >
      <div className="w-full max-w-md bg-brand-gray p-8 sm:p-10">
        <div className="mb-8 flex h-14 w-14 items-center justify-center bg-brand-primary text-brand-gray">
          <LockKeyhole size={26} />
        </div>

        <h1 className="text-3xl font-black text-brand-dark">دخول الإدارة</h1>

        <p className="mt-3 text-sm leading-7 text-brand-dark/60">
          صفحة دخول الإدارة سيتم ربطها بنظام تسجيل الدخول لاحقًا.
        </p>

        <Link
          to="/"
          className="mt-8 flex items-center gap-2 font-bold text-brand-primary"
        >
          <ArrowRight size={18} />
          العودة للموقع
        </Link>
      </div>
    </main>
  );
}
