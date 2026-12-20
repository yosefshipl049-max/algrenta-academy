import { Newspaper } from "lucide-react";

export default function NewsPage() {
  return (
    <section dir="rtl" className="flex min-h-screen items-center justify-center bg-brand-gray px-6 pt-28">
      <div className="text-center">
        <Newspaper size={48} className="mx-auto text-brand-orange" />
        <h1 className="mt-6 text-4xl font-black">أخبار النادي</h1>
        <p className="mt-4 text-gray-500">تابع آخر الأخبار والفعاليات الرياضية.</p>
      </div>
    </section>
  );
}