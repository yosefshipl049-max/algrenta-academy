import { Link } from "react-router-dom";
import { ArrowLeft, Play } from "lucide-react";
import heroImage from "../../assets/images/hero.png";
export default function Hero() {
  return (
    <section
      className="relative flex min-h-[720px] items-center overflow-hidden bg-[#101014] text-white lg:min-h-screen"
      style={{
        backgroundImage: `url(${heroImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* طبقة التعتيم */}
      <div className="absolute inset-0 bg-gradient-to-l from-[#101014]/95 via-[#101014]/75 to-[#101014]/20" />

      {/* لمسة لونية */}
      <div
        className="absolute -left-20 top-0 hidden h-full w-[30%] bg-[#F4512A]/80 lg:block"
        style={{
          clipPath: "polygon(55% 0, 100% 0, 45% 100%, 0 100%)",
        }}
      />

      {/* المحتوى */}
      <div className="relative z-10 mx-auto w-full max-w-[1500px] px-6 pb-16 pt-36 lg:px-16 lg:pt-28">
        <div className="max-w-3xl">
          <div className="mb-7 flex items-center gap-3">
            <span className="h-[2px] w-12 bg-[#F4512A]" />
            <span className="text-sm font-bold tracking-widest text-[#F4512A]">
              ALGRENTA SPORTS ACADEMY
            </span>
          </div>

          <h1 className="text-5xl font-black leading-[1.35] sm:text-6xl lg:text-8xl lg:leading-[1.2]">
            اصنع قوتك.
            <br />
            <span className="text-[#F4512A]">اكتشف بطلك.</span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-9 text-white/80 sm:text-lg">
            ابدأ رحلتك الرياضية، اكتشف موهبتك، وطوّر مهاراتك من خلال مجموعة
            متنوعة من الألعاب والبرامج التدريبية.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              to="/register"
              className="flex items-center gap-3 bg-[#F4512A] px-7 py-4 font-bold transition hover:bg-white hover:text-[#101014]"
            >
              ابدأ رحلتك الآن
              <ArrowLeft size={19} />
            </Link>

            <Link
              to="/sports"
              className="flex items-center gap-3 border border-white/50 px-7 py-4 font-bold transition hover:border-[#F4512A] hover:text-[#F4512A]"
            >
              <Play size={17} />
              اكتشف الألعاب
            </Link>
          </div>
        </div>

        <div className="mt-20 flex items-center gap-4 text-xs font-semibold tracking-widest text-white/60">
          <span className="h-px w-12 bg-[#F4512A]" />
          MOVE FORWARD. BE STRONGER.
        </div>
      </div>

      <div className="absolute bottom-0 right-0 h-2 w-1/3 bg-[#F4512A]" />
    </section>
  );
}
