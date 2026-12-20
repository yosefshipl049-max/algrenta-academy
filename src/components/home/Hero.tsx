
import { Link } from "react-router-dom";
import { ArrowLeft, Play } from "lucide-react";
import heroImage from "../../assets/images/hero.png";

export default function Hero() {
  return (
    <section
      dir="rtl"
      className="relative flex min-h-[720px] items-center overflow-hidden bg-brand-dark text-brand-gray lg:min-h-screen"
      style={{
        backgroundImage: `url(${heroImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-l from-brand-dark/95 via-brand-dark/75 to-brand-dark/20" />

      <div
        className="absolute -left-20 top-0 hidden h-full w-[30%] bg-brand-primary/80 lg:block"
        style={{
          clipPath: "polygon(55% 0, 100% 0, 45% 100%, 0 100%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1500px] px-3 pb-16 pt-36 min-[576px]:px-4 md:px-[18px] min-[993px]:px-5 lg:pt-28">
        <div className="max-w-3xl">
          <div className="mb-7 flex items-center gap-3">
            <span className="h-[2px] w-12 bg-brand-primary" />
            <span className="text-sm font-bold tracking-widest text-brand-gray">
              اكادمية القريتا
            </span>
          </div>

          <h1 className="text-5xl font-black leading-[1.35] sm:text-5xl lg:text-7xl lg:leading-[1.2]">
            اصنع قوتك.
            <br />
            <span className="text-brand-primary">اكتشف بطلك.</span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-9 text-brand-gray/80 sm:text-lg">
            ابدأ رحلتك الرياضية، اكتشف موهبتك، وطوّر مهاراتك من خلال مجموعة
            متنوعة من الألعاب والبرامج التدريبية.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              to="/register"
              className="flex items-center gap-3 bg-brand-primary px-7 py-4 font-bold text-brand-gray transition hover:bg-brand-gray hover:text-brand-dark"
            >
              ابدأ رحلتك الآن
              <ArrowLeft size={19} />
            </Link>

            <Link
              to="/sports"
              className="flex items-center gap-3 border border-brand-gray/50 px-7 py-4 font-bold text-brand-gray transition hover:border-brand-primary hover:text-brand-gray"
            >
              <Play size={17} />
              اكتشف الألعاب
            </Link>
          </div>
        </div>

        <div className="mt-20 flex items-center gap-4 text-xs font-semibold tracking-widest text-brand-gray/60">
          <span className="h-px w-12 bg-brand-primary" />
          PLAY. DEVELOP. EXCEL.
        </div>
      </div>

      <div className="absolute bottom-0 right-0 h-2 w-1/3 bg-brand-primary" />
    </section>
  );
}
