import { Trophy } from "lucide-react";

export default function SportsPage() {
  return (
    <section dir="rtl" className="flex min-h-screen items-center justify-center bg-brand-gray px-6 pt-28">
      <div className="text-center">
        <Trophy size={48} className="mx-auto text-brand-orange" />
        <h1 className="mt-6 text-4xl font-black">الألعاب الرياضية</h1>
        <p className="mt-4 text-gray-500">اكتشف الألعاب والأنشطة الرياضية المتاحة في النادي.</p>
      </div>
    </section>
  );
}