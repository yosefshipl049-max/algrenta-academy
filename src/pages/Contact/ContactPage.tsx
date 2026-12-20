
import { Link } from "react-router-dom";
import { ArrowRight, Mail, Phone, MapPin } from "lucide-react";

export default function ContactPage() {
  return (
    <section
      dir="rtl"
      className="flex min-h-screen items-center bg-brand-gray px-3 pb-20 pt-36 min-[576px]:px-4 md:px-[18px] min-[993px]:px-5"
    >
      <div className="mx-auto grid w-full max-w-6xl gap-12 lg:grid-cols-2">
        <div>
          <span className="font-bold text-brand-primary">
            تواصل مع الأكاديمية
          </span>

          <h1 className="mt-5 text-5xl font-black leading-tight text-brand-dark">
            نحن هنا
            <span className="block text-brand-primary">من أجلك.</span>
          </h1>

          <p className="mt-6 leading-9 text-brand-dark/60">
            يسعدنا استقبال استفساراتك والتواصل معك بخصوص البرامج والأنشطة
            الرياضية.
          </p>

          <div className="mt-10 space-y-6">
            {[
              { icon: Phone, title: "رقم الهاتف", value: "يُضاف لاحقًا" },
              { icon: Mail, title: "البريد الإلكتروني", value: "يُضاف لاحقًا" },
              { icon: MapPin, title: "العنوان", value: "يُضاف لاحقًا" },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.title} className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center bg-brand-primary text-brand-gray">
                    <Icon size={21} />
                  </div>

                  <div>
                    <h3 className="font-bold text-brand-dark">{item.title}</h3>
                    <p className="mt-1 text-sm text-brand-dark/60">{item.value}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col justify-center bg-brand-gray p-8 shadow-sm sm:p-10">
          <h2 className="text-2xl font-black text-brand-dark">تواصل معنا</h2>

          <p className="mt-3 text-sm text-brand-dark/60">
            سيتم ربط نموذج التواصل بالخادم لاحقًا.
          </p>

          <Link
            to="/"
            className="mt-8 flex items-center justify-center gap-2 bg-brand-primary px-6 py-4 font-bold text-brand-gray transition hover:bg-brand-dark"
          >
            العودة للرئيسية
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
