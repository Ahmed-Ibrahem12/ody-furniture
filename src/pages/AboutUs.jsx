import { m } from "framer-motion";
import heroImg from "../assets/kam-idris-U39FPHKfDu0-unsplash.jpg?w=1400&format=webp";
import storyImg from "../assets/kam-idris-U39FPHKfDu0-unsplash.jpg?w=800&format=webp";
import SectionTitle from "@/components/SectionTitle";
import { useI18n } from "@/i18n/context";

const fadeIn = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay },
});

const AboutUs = () => {
  const { t } = useI18n();
  const values = t("about.values");
  const milestones = t("about.milestones");

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative h-[45vh] min-h-[320px] flex items-center justify-center bg-ink overflow-hidden">
        <img
          src={heroImg}
          alt=""
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <m.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 text-center text-white px-4"
        >
          <h1 className="text-4xl md:text-5xl font-bold">{t("about.title")}</h1>
          <p className="mt-4 text-gray-200 max-w-xl mx-auto">{t("about.subtitle")}</p>
        </m.div>
      </section>

      {/* Story */}
      <section className="bg-white py-16 px-4 md:px-8 lg:px-16">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
          <m.div {...fadeIn()} className="flex-1 flex flex-col gap-4">
            <SectionTitle>{t("about.storyTitle")}</SectionTitle>
            <p className="text-gray-600 leading-relaxed">{t("about.story1")}</p>
            <p className="text-gray-600 leading-relaxed">{t("about.story2")}</p>
          </m.div>
          <m.div {...fadeIn(0.1)} className="flex-1 w-full">
            <img
              src={storyImg}
              alt={t("about.imgAlt")}
              loading="lazy"
              decoding="async"
              className="w-full h-80 md:h-96 object-cover rounded-2xl shadow-lg"
            />
          </m.div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-gray-50 py-16 px-4 md:px-8 lg:px-16">
        <SectionTitle center className="mb-12">
          {t("about.valuesTitle")}
        </SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
          {values.map((v, i) => (
            <m.div
              key={v.title}
              {...fadeIn(i * 0.1)}
              className="bg-white rounded-2xl p-8 text-center shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300"
            >
              <div className="w-12 h-12 rounded-full bg-brand/15 flex items-center justify-center mx-auto mb-4">
                <span className="text-brand-ink font-bold text-xl">{i + 1}</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{v.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{v.desc}</p>
            </m.div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-white py-16 px-4 md:px-8 lg:px-16">
        <SectionTitle center className="mb-12">
          {t("about.journeyTitle")}
        </SectionTitle>
        <ol className="max-w-3xl mx-auto flex flex-col gap-8 relative">
          <span className="absolute start-[7px] top-0 bottom-0 w-0.5 bg-gray-200" aria-hidden="true" />
          {milestones.map((ms, i) => (
            <m.li key={ms.year} {...fadeIn(i * 0.08)} className="relative ps-8">
              <span
                className="absolute start-0 top-1.5 w-4 h-4 rounded-full bg-brand border-4 border-white shadow"
                aria-hidden="true"
              />
              <span className="text-brand-ink font-bold">{ms.year}</span>
              <p className="text-gray-700 mt-1">{ms.text}</p>
            </m.li>
          ))}
        </ol>
      </section>
    </div>
  );
};

export default AboutUs;
