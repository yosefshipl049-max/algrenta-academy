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

const socialLinks = [
  { name: "Instagram", Icon: Camera },
  { name: "Facebook", Icon: Globe },
  { name: "YouTube", Icon: Video },
];

const footerLinks = [
  { title: "عن النادي", path: "/about" },
  { title: "الألعاب الرياضية", path: "/sports" },
  { title: "المدربون", path: "/team" },
  { title: "الاشتراكات", path: "/subscriptions" },
  { title: "مواعيد التدريب", path: "/schedule" },
  { title: "اتصل بنا", path: "/contact" },
];

export default function Footer() {
  return (
    <footer dir="rtl" className="bg-brand-dark text-white">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-6 py-16 md:grid-cols-2 lg:grid-cols-4 lg:px-12">
        <div>
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center bg-brand-orange font-display text-2xl font-bold">
              A
            </div>

            <div>
              <h2 className="text-xl font-extrabold">ALGRENTA</h2>
              <p className="text-[10px] tracking-[3px] text-white/50">
                SPORTS ACADEMY
              </p>
            </div>
          </div>

          <p className="max-w-xs text-sm leading-8 text-white/55">
            مساحة رياضية لاكتشاف المواهب وتطوير المهارات وبناء جيل يحب الرياضة
            ويؤمن بقوة العمل الجماعي.
          </p>

          <div className="mt-6 flex gap-3">
            {socialLinks.map(({ name, Icon }) => (
              <a
                key={name}
                href="#"
                aria-label={name}
                className="flex h-10 w-10 items-center justify-center border border-white/15 transition hover:border-brand-orange hover:bg-brand-orange"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-6 text-lg font-bold">روابط سريعة</h3>

          <div className="flex flex-col gap-4">
            {footerLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="flex items-center gap-2 text-sm text-white/55 transition hover:text-brand-orange"
              >
                <ArrowUpLeft size={14} />
                {link.title}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-6 text-lg font-bold">اكتشف النادي</h3>

          <p className="text-sm leading-8 text-white/55">
            اكتشف الألعاب الرياضية المتاحة، وتعرّف على برامج التدريب والخدمات
            التي يقدمها النادي.
          </p>

          <Link
            to="/sports"
            className="mt-5 inline-flex items-center gap-2 font-bold text-brand-orange"
          >
            اكتشف الألعاب
            <ArrowUpLeft size={17} />
          </Link>
        </div>

        <div>
          <h3 className="mb-6 text-lg font-bold">تواصل معنا</h3>

          <div className="flex flex-col gap-5 text-sm text-white/55">
            <div className="flex items-center gap-3">
              <MapPin className="shrink-0 text-brand-orange" size={19} />
              <span>أضف عنوان النادي هنا</span>
            </div>

            <div className="flex items-center gap-3">
              <Phone className="shrink-0 text-brand-orange" size={19} />
              <span>أضف رقم التواصل هنا</span>
            </div>

            <div className="flex items-center gap-3">
              <Mail className="shrink-0 text-brand-orange" size={19} />
              <span>أضف البريد الإلكتروني هنا</span>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 px-6 py-6 text-center text-xs text-white/40">
        © {new Date().getFullYear()} ALGRENTA ACADEMY. جميع الحقوق محفوظة.
      </div>
    </footer>
  );
}