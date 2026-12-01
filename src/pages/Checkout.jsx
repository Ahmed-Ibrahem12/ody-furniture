import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { m } from "framer-motion";
import {
  MapPin,
  Phone,
  User,
  ShoppingBag,
  Mail,
  Truck,
  ShieldCheck,
  Banknote,
  Plus,
  Minus,
  Trash2,
  CheckCircle2,
  MessageCircle,
  NotebookPen,
  Building2,
  ChevronDown,
} from "lucide-react";
import {
  clearCart,
  incrementQty,
  decrementQty,
  removeFromCart,
} from "@/redux/slices/cartSlice";
import { getEffectivePrice, getProductText } from "@/data/furnituredata";
import { useI18n } from "@/i18n/context";

const WHATSAPP_NUMBER = "201153025370";
const CONTACT_EMAIL = "ahmedibrahem8642@gmail.com";

const GOVERNORATES = [
  { ar: "القاهرة", en: "Cairo" },
  { ar: "الجيزة", en: "Giza" },
  { ar: "الإسكندرية", en: "Alexandria" },
  { ar: "دمياط", en: "Damietta" },
  { ar: "الدقهلية", en: "Dakahlia" },
  { ar: "الشرقية", en: "Sharqia" },
  { ar: "القليوبية", en: "Qalyubia" },
  { ar: "كفر الشيخ", en: "Kafr El Sheikh" },
  { ar: "الغربية", en: "Gharbia" },
  { ar: "المنوفية", en: "Monufia" },
  { ar: "البحيرة", en: "Beheira" },
  { ar: "الإسماعيلية", en: "Ismailia" },
  { ar: "بورسعيد", en: "Port Said" },
  { ar: "السويس", en: "Suez" },
  { ar: "شمال سيناء", en: "North Sinai" },
  { ar: "جنوب سيناء", en: "South Sinai" },
  { ar: "الفيوم", en: "Faiyum" },
  { ar: "بني سويف", en: "Beni Suef" },
  { ar: "المنيا", en: "Minya" },
  { ar: "أسيوط", en: "Asyut" },
  { ar: "سوهاج", en: "Sohag" },
  { ar: "قنا", en: "Qena" },
  { ar: "الأقصر", en: "Luxor" },
  { ar: "أسوان", en: "Aswan" },
  { ar: "البحر الأحمر", en: "Red Sea" },
  { ar: "الوادي الجديد", en: "New Valley" },
  { ar: "مطروح", en: "Matrouh" },
];

const formatNumber = (value) =>
  value.toLocaleString("en-US", { maximumFractionDigits: 2 });

// بيحوّل الأرقام العربية (٠١٢...) لأرقام إنجليزي ويشيل أي حاجة مش رقم
const normalizePhone = (value) =>
  value
    .replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d))
    .replace(/\D/g, "")
    .slice(0, 11);

// بيرجع مفتاح رسالة الخطأ (مش النص) عشان الرسالة تتغير لو اللغة اتغيرت
const validateField = (field, value) => {
  const v = value.trim();
  switch (field) {
    case "name":
      if (!v) return "nameRequired";
      if (v.length < 3) return "nameShort";
      return null;
    case "phone":
      if (!v) return "phoneRequired";
      if (!/^01[0125][0-9]{8}$/.test(v)) return "phoneInvalid";
      return null;
    case "city":
      return v ? null : "cityRequired";
    case "address":
      if (!v) return "addressRequired";
      if (v.length < 10) return "addressShort";
      return null;
    default:
      return null;
  }
};

const REQUIRED_FIELDS = ["name", "phone", "city", "address"];

const makeOrderId = () => Date.now().toString().slice(-6);
const navigateTo = (url) => window.location.assign(url);

const inputClass = (hasError) =>
  `w-full rounded-xl border bg-gray-50 py-3 ps-11 pe-4 text-sm text-gray-900 placeholder:text-gray-500 transition-colors duration-200 focus:bg-white focus:outline-none focus:ring-4 ${
    hasError
      ? "border-red-400 focus:border-red-500 focus:ring-red-100"
      : "border-gray-200 hover:border-gray-300 focus:border-brand focus:ring-brand/20"
  }`;

const Field = ({ id, label, icon: Icon, error, optional, children }) => {
  const { t } = useI18n();
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-gray-800">
        {label}
        {optional ? (
          <span className="text-gray-500 font-normal"> {t("checkout.optional")}</span>
        ) : (
          <span className="text-brand-ink" aria-hidden="true"> *</span>
        )}
      </label>
      <div className="relative">
        <Icon
          size={17}
          className={`pointer-events-none absolute start-4 top-3.5 ${
            error ? "text-red-500" : "text-gray-400"
          }`}
        />
        {children}
      </div>
      {error && (
        <p id={`${id}-error`} className="text-xs text-red-600">
          {t(`checkout.errors.${error}`)}
        </p>
      )}
    </div>
  );
};

const StepTitle = ({ number, title, subtitle }) => (
  <div className="flex items-center gap-3 mb-5">
    <span className="w-8 h-8 shrink-0 rounded-full bg-ink text-white text-sm font-bold flex items-center justify-center">
      {number}
    </span>
    <div>
      <h2 className="font-bold text-gray-900">{title}</h2>
      {subtitle && <p className="text-xs text-gray-600 mt-0.5">{subtitle}</p>}
    </div>
  </div>
);

const Checkout = () => {
  const dispatch = useDispatch();
  const { lang, t, formatPrice } = useI18n();
  const { items } = useSelector((state) => state.cart);

  const [form, setForm] = useState({ name: "", phone: "", city: "", address: "", notes: "" });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(null);

  const subtotal = items.reduce((sum, i) => sum + getEffectivePrice(i) * i.quantity, 0);
  const originalTotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const savings = originalTotal - subtotal;
  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);

  const handleChange = (field) => (e) => {
    const value = field === "phone" ? normalizePhone(e.target.value) : e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }));
    }
  };

  const handleBlur = (field) => () => {
    if (!REQUIRED_FIELDS.includes(field)) return;
    setErrors((prev) => ({ ...prev, [field]: validateField(field, form[field]) }));
  };

  const validate = () => {
    const newErrors = {};
    REQUIRED_FIELDS.forEach((field) => {
      const error = validateField(field, form[field]);
      if (error) newErrors[field] = error;
    });
    setErrors(newErrors);
    const firstInvalid = REQUIRED_FIELDS.find((f) => newErrors[f]);
    if (firstInvalid) document.getElementById(`checkout-${firstInvalid}`)?.focus();
    return !firstInvalid;
  };

  // الرسالة بتتبعت لصاحب المحل، فبتفضل بالعربي مهما كانت لغة الموقع
  const buildOrderMessage = (orderId) => {
    const city = GOVERNORATES.find((g) => g.ar === form.city)?.ar ?? form.city;
    const lines = [
      `طلب جديد #${orderId} — أوريليان هيريتيج`,
      "",
      `الاسم: ${form.name.trim()}`,
      `الهاتف: ${form.phone}`,
      `المحافظة: ${city}`,
      `العنوان: ${form.address.trim()}`,
    ];
    if (form.notes.trim()) lines.push(`ملاحظات: ${form.notes.trim()}`);
    if (lang !== "ar") lines.push("لغة العميل: English");
    lines.push("", "تفاصيل الطلب:");
    items.forEach((item, i) => {
      lines.push(
        `${i + 1}. ${getProductText(item, "ar").title} × ${item.quantity} = ${formatNumber(
          getEffectivePrice(item) * item.quantity,
        )} ج.م`,
      );
    });
    lines.push("", `الإجمالي: ${formatNumber(subtotal)} ج.م`, "الدفع: عند الاستلام");
    return lines.join("\n");
  };

  const submitOrder = (method) => {
    if (items.length === 0 || !validate()) return;

    const orderId = makeOrderId();
    const message = buildOrderMessage(orderId);

    if (method === "whatsapp") {
      window.open(
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
        "_blank",
        "noopener,noreferrer",
      );
    } else {
      const subject = encodeURIComponent(
        `طلب جديد #${orderId} من ${form.name.trim()} - أوريليان هيريتيج`,
      );
      navigateTo(`mailto:${CONTACT_EMAIL}?subject=${subject}&body=${encodeURIComponent(message)}`);
    }

    setSubmitted({ orderId, method, total: subtotal, name: form.name.trim() });
    dispatch(clearCart());
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  /* ===== بعد إرسال الطلب ===== */
  if (submitted) {
    return (
      <div className="min-h-[70vh] bg-gray-50 flex items-center justify-center px-4 py-16">
        <m.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 md:p-10 max-w-md w-full text-center"
          role="status"
        >
          <div className="w-16 h-16 mx-auto rounded-full bg-brand/15 flex items-center justify-center mb-5">
            <CheckCircle2 size={34} className="text-brand-ink" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">
            {t("checkout.successTitle", { name: submitted.name.split(" ")[0] })}
          </h1>
          <p className="text-gray-600 mt-3 leading-relaxed text-sm">
            {t(
              submitted.method === "whatsapp"
                ? "checkout.successWhatsapp"
                : "checkout.successEmail",
              { id: `#${submitted.orderId}` },
            )}
          </p>
          <div className="mt-6 rounded-xl bg-gray-50 py-4 flex items-center justify-between px-5 text-sm">
            <span className="text-gray-600">{t("checkout.orderTotal")}</span>
            <span className="font-bold text-gray-900">{formatPrice(submitted.total)}</span>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 mt-6">
            <Link
              to="/products"
              className="flex-1 bg-ink hover:bg-brand-ink text-white py-3 rounded-xl font-medium text-sm transition-colors duration-300"
            >
              {t("checkout.continue")}
            </Link>
            <Link
              to="/"
              className="flex-1 border border-gray-200 hover:border-brand hover:text-brand-ink text-gray-800 py-3 rounded-xl font-medium text-sm transition-colors duration-300"
            >
              {t("checkout.home")}
            </Link>
          </div>
        </m.div>
      </div>
    );
  }

  /* ===== السلة فاضية ===== */
  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] bg-gray-50 flex flex-col items-center justify-center gap-4 px-4 py-16 text-center">
        <div className="w-20 h-20 rounded-full bg-white border border-gray-100 shadow-sm flex items-center justify-center">
          <ShoppingBag size={34} strokeWidth={1.5} className="text-gray-400" />
        </div>
        <h1 className="text-xl font-bold text-gray-900">{t("checkout.emptyTitle")}</h1>
        <p className="text-gray-600 text-sm max-w-xs">{t("checkout.emptyText")}</p>
        <Link
          to="/products"
          className="mt-2 bg-ink hover:bg-brand-ink text-white px-8 py-3 rounded-xl font-medium text-sm transition-colors duration-300"
        >
          {t("checkout.emptyButton")}
        </Link>
      </div>
    );
  }

  /* ===== صفحة إتمام الشراء ===== */
  return (
    <div className="bg-gray-50 py-12 md:py-16 px-4 md:px-8 lg:px-16">
      <div className="max-w-6xl mx-auto">
        <m.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-10"
        >
          <nav aria-label="breadcrumb" className="flex items-center gap-2 text-xs text-gray-500 mb-3">
            <Link to="/" className="hover:text-brand-ink">{t("nav.home")}</Link>
            <span aria-hidden="true">/</span>
            <Link to="/products" className="hover:text-brand-ink">{t("nav.products")}</Link>
            <span aria-hidden="true">/</span>
            <span className="text-gray-800" aria-current="page">{t("checkout.title")}</span>
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">{t("checkout.title")}</h1>
          <p className="text-gray-600 mt-2 text-sm md:text-base">{t("checkout.subtitle")}</p>
        </m.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* ===== الفورم ===== */}
          <m.form
            noValidate
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            onSubmit={(e) => {
              e.preventDefault();
              submitOrder("whatsapp");
            }}
            className="lg:col-span-7 flex flex-col gap-6"
          >
            <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-7">
              <StepTitle number="1" title={t("checkout.contactTitle")} subtitle={t("checkout.contactSub")} />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Field id="checkout-name" label={t("checkout.name")} icon={User} error={errors.name}>
                  <input
                    id="checkout-name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={handleChange("name")}
                    onBlur={handleBlur("name")}
                    placeholder={t("checkout.namePlaceholder")}
                    aria-required="true"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "checkout-name-error" : undefined}
                    className={inputClass(errors.name)}
                  />
                </Field>

                <Field id="checkout-phone" label={t("checkout.phone")} icon={Phone} error={errors.phone}>
                  <input
                    id="checkout-phone"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={handleChange("phone")}
                    onBlur={handleBlur("phone")}
                    placeholder="01xxxxxxxxx"
                    aria-required="true"
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? "checkout-phone-error" : undefined}
                    className={`${inputClass(errors.phone)} tracking-wider`}
                  />
                </Field>
              </div>
            </section>

            <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-7">
              <StepTitle number="2" title={t("checkout.addressTitle")} subtitle={t("checkout.addressSub")} />
              <div className="flex flex-col gap-4">
                <Field id="checkout-city" label={t("checkout.city")} icon={Building2} error={errors.city}>
                  <select
                    id="checkout-city"
                    value={form.city}
                    onChange={handleChange("city")}
                    onBlur={handleBlur("city")}
                    aria-required="true"
                    aria-invalid={!!errors.city}
                    aria-describedby={errors.city ? "checkout-city-error" : undefined}
                    className={`${inputClass(errors.city)} appearance-none cursor-pointer ${
                      form.city ? "" : "text-gray-500"
                    }`}
                  >
                    <option value="" disabled>
                      {t("checkout.cityPlaceholder")}
                    </option>
                    {GOVERNORATES.map((g) => (
                      <option key={g.ar} value={g.ar} className="text-gray-900">
                        {g[lang]}
                      </option>
                    ))}
                  </select>
                  <ChevronDown size={16} className="pointer-events-none absolute end-4 top-3.5 text-gray-400" />
                </Field>

                <Field id="checkout-address" label={t("checkout.address")} icon={MapPin} error={errors.address}>
                  <textarea
                    id="checkout-address"
                    rows={3}
                    autoComplete="street-address"
                    value={form.address}
                    onChange={handleChange("address")}
                    onBlur={handleBlur("address")}
                    placeholder={t("checkout.addressPlaceholder")}
                    aria-required="true"
                    aria-invalid={!!errors.address}
                    aria-describedby={errors.address ? "checkout-address-error" : undefined}
                    className={`${inputClass(errors.address)} resize-none leading-relaxed`}
                  />
                </Field>

                <Field id="checkout-notes" label={t("checkout.notes")} icon={NotebookPen} optional>
                  <textarea
                    id="checkout-notes"
                    rows={2}
                    value={form.notes}
                    onChange={handleChange("notes")}
                    placeholder={t("checkout.notesPlaceholder")}
                    className={`${inputClass(false)} resize-none leading-relaxed`}
                  />
                </Field>
              </div>
            </section>

            <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-7">
              <StepTitle number="3" title={t("checkout.payTitle")} />

              <div className="flex items-center gap-3 rounded-xl border-2 border-brand bg-brand/5 p-4 mb-6">
                <span className="w-10 h-10 shrink-0 rounded-full bg-brand text-ink flex items-center justify-center">
                  <Banknote size={20} />
                </span>
                <div className="flex-1">
                  <p className="font-bold text-gray-900 text-sm">{t("checkout.codTitle")}</p>
                  <p className="text-xs text-gray-600 mt-0.5">{t("checkout.codText")}</p>
                </div>
                <CheckCircle2 size={20} className="text-brand-ink shrink-0" />
              </div>

              <div className="flex flex-col gap-3">
                <button
                  type="submit"
                  className="w-full flex flex-wrap items-center justify-center gap-x-2 gap-y-1 bg-ink hover:bg-brand-ink text-white py-4 px-4 rounded-xl font-bold text-sm transition-colors duration-300 focus:outline-none focus:ring-4 focus:ring-brand/30"
                >
                  <MessageCircle size={19} />
                  {t("checkout.submitWhatsapp")}
                  <span className="opacity-80 font-medium">· {formatPrice(subtotal)}</span>
                </button>

                <button
                  type="button"
                  onClick={() => submitOrder("email")}
                  className="w-full flex items-center justify-center gap-2 bg-white border border-gray-300 hover:border-ink text-gray-800 py-3.5 rounded-xl font-medium text-sm transition-colors duration-300 focus:outline-none focus:ring-4 focus:ring-brand/20"
                >
                  <Mail size={18} />
                  {t("checkout.submitEmail")}
                </button>
              </div>
            </section>
          </m.form>

          {/* ===== ملخص الطلب ===== */}
          <m.aside
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="lg:col-span-5 order-first lg:order-none lg:sticky lg:top-24"
            aria-label={t("checkout.summary")}
          >
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
                <h2 className="font-bold text-gray-900">{t("checkout.summary")}</h2>
                <span className="text-xs font-medium text-gray-700 bg-gray-100 rounded-full px-2.5 py-1">
                  {t("checkout.pieces", { n: totalItems })}
                </span>
              </div>

              <ul className="divide-y divide-gray-100 max-h-[22rem] overflow-y-auto">
                {items.map((item) => {
                  const title = getProductText(item, lang).title;
                  return (
                    <li key={item.id} className="flex gap-3 px-6 py-4">
                      <img
                        src={item.thumbnail}
                        alt=""
                        className="w-16 h-16 object-cover rounded-xl bg-gray-100 shrink-0"
                      />
                      <div className="flex-1 min-w-0 flex flex-col gap-2">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-sm font-bold text-gray-900 truncate">{title}</p>
                          <button
                            type="button"
                            onClick={() => dispatch(removeFromCart(item.id))}
                            className="text-gray-400 hover:text-red-600 transition-colors shrink-0 p-1 -m-1"
                            aria-label={t("checkout.remove", { title })}
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center rounded-lg border border-gray-200">
                            <button
                              type="button"
                              onClick={() => dispatch(incrementQty(item.id))}
                              className="w-8 h-8 flex items-center justify-center text-gray-600 hover:text-brand-ink"
                              aria-label={t("cart.increase")}
                            >
                              <Plus size={14} />
                            </button>
                            <span className="w-6 text-center text-sm font-medium">{item.quantity}</span>
                            <button
                              type="button"
                              onClick={() => dispatch(decrementQty(item.id))}
                              disabled={item.quantity <= 1}
                              className="w-8 h-8 flex items-center justify-center text-gray-600 hover:text-brand-ink disabled:opacity-30"
                              aria-label={t("cart.decrease")}
                            >
                              <Minus size={14} />
                            </button>
                          </div>
                          <p className="text-sm font-bold text-gray-900 whitespace-nowrap">
                            {formatPrice(getEffectivePrice(item) * item.quantity)}
                          </p>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <dl className="px-6 py-5 bg-gray-50 border-t border-gray-100 flex flex-col gap-3 text-sm">
                <div className="flex items-center justify-between text-gray-700">
                  <dt>{t("checkout.subtotal")}</dt>
                  <dd>{formatPrice(originalTotal)}</dd>
                </div>
                {savings > 0 && (
                  <div className="flex items-center justify-between text-green-800">
                    <dt>{t("checkout.discount")}</dt>
                    <dd>− {formatPrice(savings)}</dd>
                  </div>
                )}
                <div className="flex items-center justify-between text-gray-700">
                  <dt>{t("checkout.delivery")}</dt>
                  <dd className="text-green-800 font-medium">{t("checkout.free")}</dd>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                  <dt className="font-bold text-gray-900">{t("checkout.total")}</dt>
                  <dd className="text-xl font-bold text-ink">{formatPrice(subtotal)}</dd>
                </div>
              </dl>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-4">
              <div className="flex items-center gap-2 bg-white rounded-xl border border-gray-100 p-3 text-xs text-gray-700">
                <Truck size={18} className="text-brand-ink shrink-0" />
                {t("product.freeDelivery")}
              </div>
              <div className="flex items-center gap-2 bg-white rounded-xl border border-gray-100 p-3 text-xs text-gray-700">
                <ShieldCheck size={18} className="text-brand-ink shrink-0" />
                {t("product.warranty")}
              </div>
            </div>
          </m.aside>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
