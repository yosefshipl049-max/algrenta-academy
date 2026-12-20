import { Images } from "lucide-react";

export default function GalleryPage() {
  return (
    <section dir="rtl" className="flex min-h-screen items-center justify-center bg-white px-6 pt-28">
      <div className="text-center">
        <Images size={48} className="mx-auto text-brand-orange" />
        <h1 className="mt-6 text-4xl font-black">معرض الصور</h1>
        <p className="mt-4 text-gray-500">لحظات وذكريات من الأنشطة الرياضية.</p>
      </div>
    </section>
  );
}