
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
    <header className="absolute inset-x-0 top-0 z-50 border-b border-white/10 bg-[#101014]/90 text-white shadow-lg backdrop-blur-xl">
      <div className="mx-auto bg-white flex h-20 max-w-[1600px] items-center justify-between gap-3 px-4 lg:px-7 2xl:px-12">

        {/* Logo */}
        <NavLink to="/" className="flex shrink-0 items-center">
          <img
            src={logo}
            alt="ALGRENTA Academy"
            className="h-16 w-auto max-w-[155px] object-contain"
          />
        </NavLink>

        {/* Desktop Navigation */}
        <nav className="hidden  xl:flex flex-1 items-center justify-center gap-3 2xl:gap-5">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `whitespace-nowrap text-[12px] 2xl:text-[13px] font-bold transition-colors duration-300
                ${
                  isActive
                    ? "text-[#F4512A]"
                    : "text-black hover:text-[#F4512A]"
                }`
              }
            >
              {link.title}
            </NavLink>
          ))}
        </nav>

        {/* Register Button */}
        <NavLink
          to="/register"
          className="hidden xl:flex shrink-0 items-center gap-2 bg-[#F4512A] px-4 py-3 text-sm font-extrabold text-white transition duration-300 hover:bg-white hover:text-[#101014]"
        >
          سجّل الآن
          <ArrowLeft size={16} />
        </NavLink>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex text-black xl:hidden h-11 w-11 shrink-0 items-center justify-center border border-white/20 transition hover:border-[#F4512A] hover:text-[#F4512A]"
          aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <nav className="absolute left-0 right-0 top-full max-h-[75vh] overflow-y-auto border-t border-white/10 bg-[#101014] p-5 shadow-2xl xl:hidden">
          <div className="flex flex-col">
            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `border-b border-white/10 py-3 text-sm font-bold transition-colors ${
                    isActive
                      ? "text-[#F4512A]"
                      : "text-white hover:text-[#F4512A]"
                  }`
                }
              >
                {link.title}
              </NavLink>
            ))}

            <NavLink
              to="/register"
              onClick={() => setMenuOpen(false)}
              className="mt-5 bg-[#F4512A] px-5 py-3 text-center font-extrabold text-white transition hover:bg-white hover:text-[#101014]"
            >
              سجّل الآن
            </NavLink>
          </div>
        </nav>
      )}
    </header>
  );
}
