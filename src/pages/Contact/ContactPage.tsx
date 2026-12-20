import { Link } from "react-router-dom";
import { ArrowRight, Mail, Phone, MapPin } from "lucide-react";

export default function ContactPage() {
  return (
    <section
      dir="rtl"
      className="flex min-h-screen items-center bg-brand-gray px-6 pb-20 pt-36"
    >
      <div className="mx-auto grid w-full max-w-6xl gap-12 lg:grid-cols-2">
        <div>
          <span className="font-bold text-brand-orange">
            CONTACT ALGRENTA
          </span>

          <h1 className="mt-5 text-5xl font-black leading-tight">
            نحن هنا
            <span className="block text-brand-orange">لأجلك.</span>
          </h1>

          <p className="mt-6 leading-9 text-gray-500">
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
                  <div className="flex h-12 w-12 items-center justify-center bg-brand-orange text-white">
                    <Icon size={21} />
                  </div>

                  <div>
                    <h3 className="font-bold">{item.title}</h3>
                    <p className="mt-1 text-sm text-gray-500">{item.value}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col justify-center bg-white p-8 shadow-sm sm:p-10">
          <h2 className="text-2xl font-black">تواصل معنا</h2>

          <p className="mt-3 text-sm text-gray-500">
            نموذج التواصل سيتم ربطه بالخادم لاحقًا.
          </p>

          <Link
            to="/"
            className="mt-8 flex items-center justify-center gap-2 bg-brand-orange px-6 py-4 font-bold text-white transition hover:bg-brand-dark"
          >
            العودة للرئيسية
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}