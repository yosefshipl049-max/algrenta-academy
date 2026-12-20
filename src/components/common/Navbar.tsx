
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X, ArrowLeft } from "lucide-react";
import logo from "../../assets/images/algrenta-logo.png";

const links = [
  { title: "الرئيسية", path: "/" },
  { title: "عن النادي", path: "/about" },
  { title: "الألعاب الرياضية", path: "/sports" },
  { title: "المدربون", path: "/team" },
  { title: "الاشتراكات", path: "/subscriptions" },
  { title: "المواعيد", path: "/schedule" },
  { title: "الأخبار", path: "/news" },
  { title: "معرض الصور", path: "/gallery" },
  { title: "اتصل بنا", path: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-0 z-50 border-b border-brand-gray/10 bg-brand-dark/90 text-brand-gray shadow-lg backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-[1600px] items-center justify-between gap-3 bg-brand-gray px-3 min-[576px]:px-4 md:px-[18px] min-[993px]:px-5">

        <NavLink
          to="/"
          onClick={() => setMenuOpen(false)}
          className="flex shrink-0 items-center"
        >
          <img
            src={logo}
            alt="ALGRENTA Academy"
            className="h-16 w-auto max-w-[155px] object-contain"
          />
        </NavLink>

        <nav className="hidden flex-1 items-center justify-center gap-3 xl:flex 2xl:gap-5">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `whitespace-nowrap text-[12px] font-bold transition-colors duration-300 2xl:text-[13px] ${
                  isActive
                    ? "text-brand-primary"
                    : "text-brand-dark hover:text-brand-primary"
                }`
              }
            >
              {link.title}
            </NavLink>
          ))}
        </nav>

        <NavLink
          to="/register"
          className="hidden shrink-0 items-center gap-2 bg-brand-primary px-4 py-3 text-sm font-extrabold text-brand-gray transition duration-300 hover:bg-brand-dark xl:flex"
        >
          سجّل الآن
          <ArrowLeft size={16} />
        </NavLink>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-11 w-11 shrink-0 items-center justify-center border border-brand-dark/20 text-brand-dark transition hover:border-brand-primary hover:text-brand-primary xl:hidden"
          aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      {menuOpen && (
        <nav className="absolute left-0 right-0 top-full max-h-[75vh] overflow-y-auto border-t border-brand-gray/10 bg-brand-dark p-5 shadow-2xl xl:hidden">
          <div className="flex flex-col">
            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `border-b border-brand-gray/10 py-3 text-sm font-bold transition-colors ${
                    isActive
                      ? "text-brand-primary"
                      : "text-brand-gray hover:text-brand-primary"
                  }`
                }
              >
                {link.title}
              </NavLink>
            ))}

            <NavLink
              to="/register"
              onClick={() => setMenuOpen(false)}
              className="mt-5 bg-brand-primary px-5 py-3 text-center font-extrabold text-brand-gray transition hover:bg-brand-gray hover:text-brand-dark"
            >
              سجّل الآن
            </NavLink>
          </div>
        </nav>
      )}
    </header>
  );
}
