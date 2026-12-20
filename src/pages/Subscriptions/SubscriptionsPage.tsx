
import { CreditCard } from "lucide-react";

export default function SubscriptionsPage() {
  return (
    <section
      dir="rtl"
      className="flex min-h-screen items-center justify-center bg-brand-gray px-3 pt-28 min-[576px]:px-4 md:px-[18px] min-[993px]:px-5"
    >
      <div className="text-center">
        <CreditCard size={48} className="mx-auto text-brand-primary" />
        <h1 className="mt-6 text-4xl font-black text-brand-dark">
          الاشتراكات
        </h1>
        <p className="mt-4 text-brand-dark/60">
          تفاصيل برامج واشتراكات النادي ستُعرض هنا.
        </p>
      </div>
    </section>
  );
}
