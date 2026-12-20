
import { Link } from "react-router-dom";
import {
  Camera,
  Globe,
  Video,
  MapPin,
  Phone,
  Mail,
  ArrowUpLeft,
} from "lucide-react";

import logo from "../../assets/images/algrenta-logo.png";

const socialLinks = [
  { name: "إنستجرام", Icon: Camera },
  { name: "فيسبوك", Icon: Globe },
  { name: "يوتيوب", Icon: Video },
];

const footerLinks = [
  { title: "عن الأكاديمية", path: "/about" },
  { title: "الألعاب الرياضية", path: "/sports" },
  { title: "المدربون", path: "/team" },
  { title: "الاشتراكات", path: "/subscriptions" },
  { title: "مواعيد التدريب", path: "/schedule" },
  { title: "معرض الصور", path: "/gallery" },
  { title: "اتصل بنا", path: "/contact" },
];

export default function Footer() {
  return (
    <footer dir="rtl" className="bg-brand-dark text-brand-gray">
      <div className="mx-auto grid w-full max-w-[1500px] gap-12 px-3 py-16 min-[576px]:px-4 md:grid-cols-2 md:px-[18px] lg:grid-cols-4 min-[993px]:px-5">

        {/* معلومات الأكاديمية */}
        <div>
          <Link to="/" className="mb-5 inline-flex items-center">
            <img
              src={logo}
              alt="شعار أكاديمية القريتا"
              className="h-16 w-auto max-w-[180px] object-contain"
            />
          </Link>

          <p className="max-w-xs text-sm leading-8 text-brand-gray/55">
            أكاديمية القريتا الرياضية، نعمل على اكتشاف المواهب
            وتطوير المهارات وبناء جيل يحب الرياضة ويؤمن بقوة
            العمل الجماعي.
          </p>

          <div className="mt-6 flex gap-3">
            {socialLinks.map(({ name, Icon }) => (
              <a
                key={name}
                href="#"
                aria-label={name}
                className="flex h-10 w-10 items-center justify-center border border-brand-gray/15 transition hover:border-brand-primary hover:bg-brand-primary"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        {/* روابط الموقع */}
        <div>
          <h3 className="mb-6 text-lg font-bold">
            روابط سريعة
          </h3>

          <div className="flex flex-col gap-4">
            {footerLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="flex items-center gap-2 text-sm text-brand-gray/55 transition hover:text-brand-primary"
              >
                <ArrowUpLeft size={14} />
                {link.title}
              </Link>
            ))}
          </div>
        </div>

        {/* اكتشف الأكاديمية */}
        <div>
          <h3 className="mb-6 text-lg font-bold">
            اكتشف الأكاديمية
          </h3>

          <p className="text-sm leading-8 text-brand-gray/55">
            اكتشف الألعاب الرياضية المتاحة، وتعرّف على برامج
            التدريب والخدمات التي تقدمها أكاديمية القريتا.
          </p>

          <Link
            to="/sports"
            className="mt-5 inline-flex items-center gap-2 font-bold text-brand-primary"
          >
            اكتشف الألعاب
            <ArrowUpLeft size={17} />
          </Link>
        </div>

        {/* معلومات التواصل */}
        <div>
          <h3 className="mb-6 text-lg font-bold">
            تواصل معنا
          </h3>

          <div className="flex flex-col gap-5 text-sm text-brand-gray/55">
            <div className="flex items-center gap-3">
              <MapPin
                className="shrink-0 text-brand-primary"
                size={19}
              />
              <span>يُضاف عنوان الأكاديمية</span>
            </div>

            <div className="flex items-center gap-3">
              <Phone
                className="shrink-0 text-brand-primary"
                size={19}
              />
              <span>يُضاف رقم التواصل</span>
            </div>

            <div className="flex items-center gap-3">
              <Mail
                className="shrink-0 text-brand-primary"
                size={19}
              />
              <span>يُضاف البريد الإلكتروني</span>
            </div>
          </div>
        </div>
      </div>

      {/* حقوق النشر */}
      <div className="border-t border-brand-gray/10 px-3 py-6 text-center text-xs text-brand-gray/40 min-[576px]:px-4 md:px-[18px] min-[993px]:px-5">
        © {new Date().getFullYear()} أكاديمية القريتا الرياضية. جميع الحقوق محفوظة.
      </div>
    </footer>
  );
}
