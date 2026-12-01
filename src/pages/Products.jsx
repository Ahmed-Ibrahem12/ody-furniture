import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ArrowUpDown, Search, X } from "lucide-react";
import furnitureProducts, {
  ROOM_KEYS,
  getEffectivePrice,
  getProductText,
} from "@/data/furnituredata";
import ProductCard from "@/components/ProductCard";
import SectionTitle from "@/components/SectionTitle";
import { useI18n } from "@/i18n/context";

const ITEMS_PER_PAGE = 16;
const SORT_OPTIONS = ["default", "priceAsc", "priceDesc", "newest"];
const ROOMS = ["all", ...ROOM_KEYS];

const roomCounts = furnitureProducts.reduce(
  (acc, p) => ({ ...acc, [p.room]: (acc[p.room] || 0) + 1 }),
  { all: furnitureProducts.length },
);

// الشبكة لوحدها عشان "عرض المزيد" يرجع من الأول لما الفلتر يتغير (بالـ key)
const ProductGrid = ({ products }) => {
  const { t } = useI18n();
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const visible = products.slice(0, visibleCount);
  const remaining = products.length - visible.length;

  return (
    <>
      <p className="text-gray-600 text-sm mb-5" aria-live="polite">
        {t("products.showing", { shown: visible.length, total: products.length })}
      </p>

      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
        {visible.map((product) => (
          <div
            key={product.id}
            style={{ contentVisibility: "auto", containIntrinsicSize: "0 340px" }}
          >
            <ProductCard product={product} showCartButton />
          </div>
        ))}
      </div>

      {remaining > 0 && (
        <div className="flex justify-center mt-10">
          <button
            type="button"
            onClick={() => setVisibleCount((prev) => prev + ITEMS_PER_PAGE)}
            className="bg-ink text-white px-8 py-3 rounded-xl font-medium hover:bg-brand-ink transition-colors duration-150"
          >
            {t("products.loadMore", { count: remaining })}
          </button>
        </div>
      )}
    </>
  );
};

const Products = () => {
  const { lang, t } = useI18n();
  const [searchParams, setSearchParams] = useSearchParams();

  // الفلاتر محفوظة في الرابط، فتقدر تشارك رابط "غرف النوم" مثلاً وزرار الرجوع يشتغل
  const roomParam = searchParams.get("room");
  const activeRoom = ROOMS.includes(roomParam) ? roomParam : "all";
  const sortParam = searchParams.get("sort");
  const sortBy = SORT_OPTIONS.includes(sortParam) ? sortParam : "default";
  const query = searchParams.get("q") ?? "";

  const updateParam = (key, value, defaultValue) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === defaultValue) next.delete(key);
    else next.set(key, value);
    setSearchParams(next, { replace: key === "q" });
  };

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    let result = furnitureProducts.filter((p) => {
      if (activeRoom !== "all" && p.room !== activeRoom) return false;
      if (!q) return true;
      // البحث في الاسم بالعربي والإنجليزي الاتنين
      return ["ar", "en"].some((l) =>
        getProductText(p, l).title?.toLowerCase().includes(q),
      );
    });

    if (sortBy === "priceAsc") {
      result = [...result].sort((a, b) => getEffectivePrice(a) - getEffectivePrice(b));
    } else if (sortBy === "priceDesc") {
      result = [...result].sort((a, b) => getEffectivePrice(b) - getEffectivePrice(a));
    } else if (sortBy === "newest") {
      result = [...result].reverse();
    }
    return result;
  }, [activeRoom, sortBy, query]);

  return (
    <div className="py-12 md:py-16 bg-gray-50 px-4 md:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <SectionTitle as="h1" center>
          {t("products.title")}
        </SectionTitle>
        <p className="text-gray-600 text-center mt-4 mb-10 max-w-lg mx-auto">
          {t("products.subtitle")}
        </p>

        {/* فلتر الأقسام: سطر واحد بيتعمله سكرول على الموبايل */}
        <div className="-mx-4 px-4 overflow-x-auto mb-8 [scrollbar-width:none]">
          <div className="flex md:flex-wrap md:justify-center gap-2 w-max md:w-auto mx-auto">
            {ROOMS.map((room) => {
              const active = activeRoom === room;
              return (
                <button
                  key={room}
                  type="button"
                  onClick={() => updateParam("room", room, "all")}
                  aria-pressed={active}
                  className={`shrink-0 px-5 py-2.5 text-sm font-medium rounded-full transition-colors duration-150 flex items-center gap-1.5 ${
                    active
                      ? "bg-ink text-white"
                      : "bg-white text-gray-700 hover:text-gray-900 border border-gray-200"
                  }`}
                >
                  {t(`rooms.${room}`)}
                  <span
                    className={`text-[11px] px-1.5 py-0.5 rounded-full ${
                      active ? "bg-white/20 text-white" : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {roomCounts[room] || 0}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* البحث والترتيب */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <label htmlFor="product-search" className="sr-only">
              {t("products.search")}
            </label>
            <Search
              size={17}
              className="absolute top-1/2 -translate-y-1/2 start-4 text-gray-400 pointer-events-none"
            />
            <input
              id="product-search"
              type="search"
              value={query}
              onChange={(e) => updateParam("q", e.target.value, "")}
              placeholder={t("products.search")}
              className="w-full bg-white border border-gray-200 rounded-xl text-sm ps-11 pe-10 py-3 focus:outline-none focus:border-brand focus:ring-4 focus:ring-brand/15 [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button
                type="button"
                onClick={() => updateParam("q", "", "")}
                className="absolute top-1/2 -translate-y-1/2 end-3 w-7 h-7 flex items-center justify-center rounded-full text-gray-500 hover:bg-gray-100"
                aria-label={t("products.clearSearch")}
              >
                <X size={15} />
              </button>
            )}
          </div>

          <div className="relative">
            <ArrowUpDown
              size={15}
              className="absolute top-1/2 -translate-y-1/2 start-3.5 text-gray-400 pointer-events-none"
            />
            <label htmlFor="product-sort" className="sr-only">
              {t("products.sort.default")}
            </label>
            <select
              id="product-sort"
              value={sortBy}
              onChange={(e) => updateParam("sort", e.target.value, "default")}
              className="w-full sm:w-auto appearance-none bg-white border border-gray-200 rounded-xl text-sm text-gray-800 ps-10 pe-5 py-3 focus:outline-none focus:border-brand focus:ring-4 focus:ring-brand/15 cursor-pointer"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {t(`products.sort.${option}`)}
                </option>
              ))}
            </select>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-600">
              {query ? t("products.noResults") : t("products.empty")}
            </p>
            {query && (
              <button
                type="button"
                onClick={() => updateParam("q", "", "")}
                className="mt-4 text-brand-ink font-medium text-sm hover:underline"
              >
                {t("products.clearSearch")}
              </button>
            )}
          </div>
        ) : (
          <ProductGrid
            key={`${activeRoom}|${sortBy}|${query}|${lang}`}
            products={filteredProducts}
          />
        )}
      </div>
    </div>
  );
};

export default Products;
