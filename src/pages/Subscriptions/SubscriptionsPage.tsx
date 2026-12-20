import { CreditCard } from "lucide-react";

export default function SubscriptionsPage() {
  return (
    <section dir="rtl" className="flex min-h-screen items-center justify-center bg-brand-gray px-6 pt-28">
      <div className="text-center">
        <CreditCard size={48} className="mx-auto text-brand-orange" />
        <h1 className="mt-6 text-4xl font-black">الاشتراكات</h1>
        <p className="mt-4 text-gray-500">تفاصيل برامج واشتراكات النادي ستُعرض هنا.</p>
      </div>
    </section>
  );
}