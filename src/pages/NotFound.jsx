import { Link } from "react-router-dom";
import { m } from "framer-motion";
import { Home, Search } from "lucide-react";
import { useI18n } from "@/i18n/context";

const NotFound = () => {
  const { t } = useI18n();

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center gap-6 px-4 py-16 text-center bg-white">
      <m.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative"
      >
        <span
          className="text-[120px] md:text-[160px] font-bold text-gray-100 leading-none select-none"
          aria-hidden="true"
        >
          404
        </span>
        <h1 className="absolute inset-0 flex items-center justify-center text-2xl md:text-3xl font-bold text-gray-900">
          {t("notFound.title")}
        </h1>
      </m.div>

      <p className="text-gray-600 max-w-md">{t("notFound.text")}</p>

      <div className="flex flex-col sm:flex-row gap-3 mt-2">
        <Link
          to="/"
          className="flex items-center justify-center gap-2 bg-ink text-white px-6 py-3 rounded-xl font-medium hover:bg-brand-ink transition-colors duration-300"
        >
          <Home size={18} />
          {t("notFound.home")}
        </Link>
        <Link
          to="/products"
          className="flex items-center justify-center gap-2 bg-white border-2 border-gray-200 text-gray-800 px-6 py-3 rounded-xl font-medium hover:border-brand hover:text-brand-ink transition-colors duration-300"
        >
          <Search size={18} />
          {t("notFound.products")}
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
