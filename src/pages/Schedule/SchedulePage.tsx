import { CalendarDays } from "lucide-react";

export default function SchedulePage() {
  return (
    <section dir="rtl" className="flex min-h-screen items-center justify-center bg-white px-6 pt-28">
      <div className="text-center">
        <CalendarDays size={48} className="mx-auto text-brand-orange" />
        <h1 className="mt-6 text-4xl font-black">مواعيد التدريب</h1>
        <p className="mt-4 text-gray-500">جدول مواعيد التمارين والأنشطة الرياضية.</p>
      </div>
    </section>
  );
}