import { m } from "framer-motion";
import { Link } from "react-router-dom";
import { useI18n } from "@/i18n/context";
import heroLarge from "../assets/d5-render--_eNaluvWv0-unsplash.jpg?w=1920&format=webp";
import heroSmall from "../assets/d5-render--_eNaluvWv0-unsplash.jpg?w=828&format=webp";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: "easeOut" },
});

const Hero = () => {
  const { t } = useI18n();

  return (
    // الارتفاع = الشاشة ناقص الهيدر، و svh عشان شريط العنوان في الموبايل
    <section className="relative w-full h-[calc(100svh-65px)] md:h-[calc(100svh-73px)] min-h-[520px] max-h-[900px] flex items-end md:items-center overflow-hidden bg-ink">
      <img
        src={heroLarge}
        srcSet={`${heroSmall} 828w, ${heroLarge} 1920w`}
        sizes="100vw"
        alt=""
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover object-[35%_center] md:object-center"
      />

      {/* موبايل: التدرج من تحت. كمبيوتر: من ناحية الكلام (يمين في العربي، شمال في الإنجليزي) */}
      <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/45 to-black/10 md:rtl:bg-linear-to-l md:ltr:bg-linear-to-r md:from-black/75 md:via-black/40 md:to-black/5" />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 pb-14 md:pb-0 text-white">
        <div className="max-w-xl">
          <m.span
            {...fadeUp(0)}
            className="inline-block text-xs md:text-sm font-medium text-[#E5C98F] tracking-wide mb-3 md:mb-4"
          >
            {t("hero.eyebrow")}
          </m.span>

          <m.h1
            {...fadeUp(0.1)}
            className="text-[2rem] leading-[1.25] sm:text-4xl md:text-5xl md:leading-[1.2] font-bold"
          >
            {t("hero.title")}
          </m.h1>

          <m.p
            {...fadeUp(0.2)}
            className="mt-4 text-[15px] sm:text-base md:text-lg leading-relaxed text-white/85"
          >
            {t("hero.subtitle")}
          </m.p>

          <m.div {...fadeUp(0.3)} className="mt-7 flex flex-col sm:flex-row gap-3">
            <Link
              to="/products"
              className="text-center bg-brand hover:bg-brand-hover text-ink font-bold rounded-xl text-sm px-7 py-3.5 transition-colors duration-300 focus:outline-none focus:ring-4 focus:ring-brand/40"
            >
              {t("hero.cta")}
            </Link>
            <Link
              to="/about"
              className="text-center border border-white/40 hover:border-white hover:bg-white/10 text-white font-medium rounded-xl text-sm px-7 py-3.5 transition-colors duration-300"
            >
              {t("hero.secondary")}
            </Link>
          </m.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
