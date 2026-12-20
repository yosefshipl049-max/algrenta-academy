import { Users } from "lucide-react";

export default function TeamPage() {
  return (
    <section dir="rtl" className="flex min-h-screen items-center justify-center bg-white px-6 pt-28">
      <div className="text-center">
        <Users size={48} className="mx-auto text-brand-orange" />
        <h1 className="mt-6 text-4xl font-black">المدربون والفريق</h1>
        <p className="mt-4 text-gray-500">تعرّف على فريق التدريب والإشراف الرياضي.</p>
      </div>
    </section>
  );
}