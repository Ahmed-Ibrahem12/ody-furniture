import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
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

const WHATSAPP_NUMBER = "201153025370";
const CONTACT_EMAIL = "ahmedibrahem8642@gmail.com";

const GOVERNORATES = [
  "القاهرة",
  "الجيزة",
  "الإسكندرية",
  "دمياط",
  "الدقهلية",
  "الشرقية",
  "القليوبية",
  "كفر الشيخ",
  "الغربية",
  "المنوفية",
  "البحيرة",
  "الإسماعيلية",
  "بورسعيد",
  "السويس",
  "شمال سيناء",
  "جنوب سيناء",
  "الفيوم",
  "بني سويف",
  "المنيا",
  "أسيوط",
  "سوهاج",
  "قنا",
  "الأقصر",
  "أسوان",
  "البحر الأحمر",
  "الوادي الجديد",
  "مطروح",
];

const getItemPrice = (item) =>
  item.discountPercentage > 0
    ? item.price - (item.price * item.discountPercentage) / 100
    : item.price;

const formatPrice = (value) =>
  value.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });

// بيحوّل الأرقام العربية (٠١٢...) لأرقام إنجليزي ويشيل أي حاجة مش رقم
const normalizePhone = (value) =>
  value
    .replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d))
    .replace(/\D/g, "")
    .slice(0, 11);

const validateField = (field, value) => {
  const v = value.trim();
  switch (field) {
    case "name":
      if (!v) return "من فضلك أدخل الاسم";
      if (v.length < 3) return "الاسم قصير جداً";
      return null;
    case "phone":
      if (!v) return "من فضلك أدخل رقم الهاتف";
      if (!/^01[0125][0-9]{8}$/.test(v))
        return "رقم غير صحيح — لازم يبدأ بـ 010 أو 011 أو 012 أو 015 ويكون 11 رقم";
      return null;
    case "city":
      return v ? null : "من فضلك اختر المحافظة";
    case "address":
      if (!v) return "من فضلك أدخل العنوان";
      if (v.length < 10) return "اكتب العنوان بتفصيل أكتر عشان نوصلك بسهولة";
      return null;
    default:
      return null;
  }
};

const REQUIRED_FIELDS = ["name", "phone", "city", "address"];

const makeOrderId = () => Date.now().toString().slice(-6);
const navigateTo = (url) => window.location.assign(url);

const inputClass = (hasError) =>
  `w-full rounded-xl border bg-gray-50/70 py-3 pr-11 pl-4 text-sm text-gray-900 placeholder:text-gray-400 transition-colors duration-200 focus:bg-white focus:outline-none focus:ring-4 ${
    hasError
      ? "border-red-300 focus:border-red-400 focus:ring-red-100"
      : "border-gray-200 hover:border-gray-300 focus:border-[#CBA65E] focus:ring-[#CBA65E]/15"
  }`;

const Field = ({ id, label, icon: Icon, error, optional, children }) => (
  <div className="flex flex-col gap-1.5">
    <label htmlFor={id} className="text-sm font-medium text-gray-700">
      {label}
      {optional ? (
        <span className="text-gray-400 font-normal"> (اختياري)</span>
      ) : (
        <span className="text-[#CBA65E]"> *</span>
      )}
    </label>
    <div className="relative">
      <Icon
        size={17}
        className={`pointer-events-none absolute right-4 top-3.5 ${
          error ? "text-red-400" : "text-gray-400"
        }`}
      />
      {children}
    </div>
    {error && (
      <p id={`${id}-error`} className="text-xs text-red-500">
        {error}
      </p>
    )}
  </div>
);

const SectionTitle = ({ number, title, subtitle }) => (
  <div className="flex items-center gap-3 mb-5">
    <span className="w-8 h-8 shrink-0 rounded-full bg-[#111111] text-white text-sm font-bold flex items-center justify-center">
      {number}
    </span>
    <div>
      <h2 className="font-bold text-gray-900">{title}</h2>
      {subtitle && <p className="text-xs text-gray-500 mt-0.5">{subtitle}</p>}
    </div>
  </div>
);

const Checkout = () => {
  const dispatch = useDispatch();
  const { items } = useSelector((state) => state.cart);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    city: "",
    address: "",
    notes: "",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(null);

  const subtotal = items.reduce(
    (sum, item) => sum + getItemPrice(item) * item.quantity,
    0,
  );
  const originalTotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const savings = originalTotal - subtotal;
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleChange = (field) => (e) => {
    const value =
      field === "phone" ? normalizePhone(e.target.value) : e.target.value;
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

  const buildOrderMessage = (orderId) => {
    const lines = [
      `طلب جديد #${orderId} — أوريليان هيريتيج`,
      "",
      `الاسم: ${form.name.trim()}`,
      `الهاتف: ${form.phone}`,
      `المحافظة: ${form.city}`,
      `العنوان: ${form.address.trim()}`,
    ];
    if (form.notes.trim()) lines.push(`ملاحظات: ${form.notes.trim()}`);
    lines.push("", "تفاصيل الطلب:");
    items.forEach((item, i) => {
      lines.push(
        `${i + 1}. ${item.title} × ${item.quantity} = ${formatPrice(
          getItemPrice(item) * item.quantity,
        )} ج.م`,
      );
    });
    lines.push(
      "",
      `الإجمالي: ${formatPrice(subtotal)} ج.م`,
      "الدفع: عند الاستلام",
    );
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
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 md:p-10 max-w-md w-full text-center"
        >
          <div className="w-16 h-16 mx-auto rounded-full bg-[#CBA65E]/10 flex items-center justify-center mb-5">
            <CheckCircle2 size={34} className="text-[#CBA65E]" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">
            شكراً يا {submitted.name.split(" ")[0]}!
          </h1>
          <p className="text-gray-500 mt-3 leading-relaxed text-sm">
            طلبك رقم{" "}
            <span className="font-bold text-gray-900">#{submitted.orderId}</span>{" "}
            اتجهز واتبعت{" "}
            {submitted.method === "whatsapp" ? "على واتساب" : "على الإيميل"}.
            لو الرسالة مااتبعتش، ابعتها من{" "}
            {submitted.method === "whatsapp" ? "واتساب" : "الإيميل"} وهنأكد معاك
            في أقرب وقت.
          </p>
          <div className="mt-6 rounded-xl bg-gray-50 py-4 flex items-center justify-between px-5 text-sm">
            <span className="text-gray-500">إجمالي الطلب</span>
            <span className="font-bold text-gray-900">
              {formatPrice(submitted.total)} ج.م
            </span>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 mt-6">
            <Link
              to="/products"
              className="flex-1 bg-[#111111] hover:bg-[#CBA65E] text-white py-3 rounded-xl font-medium text-sm transition-colors duration-300"
            >
              كمّل تسوق
            </Link>
            <Link
              to="/"
              className="flex-1 border border-gray-200 hover:border-[#CBA65E] hover:text-[#CBA65E] text-gray-700 py-3 rounded-xl font-medium text-sm transition-colors duration-300"
            >
              الرئيسية
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  /* ===== السلة فاضية ===== */
  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] bg-gray-50 flex flex-col items-center justify-center gap-4 px-4 py-16 text-center">
        <div className="w-20 h-20 rounded-full bg-white border border-gray-100 shadow-sm flex items-center justify-center">
          <ShoppingBag size={34} strokeWidth={1.5} className="text-gray-300" />
        </div>
        <h1 className="text-xl font-bold text-gray-900">سلتك فاضية</h1>
        <p className="text-gray-500 text-sm max-w-xs">
          أضف بعض القطع من مجموعتنا الأول، وبعدين ارجع هنا تكمّل طلبك
        </p>
        <Link
          to="/products"
          className="mt-2 bg-[#111111] hover:bg-[#CBA65E] text-white px-8 py-3 rounded-xl font-medium text-sm transition-colors duration-300"
        >
          تصفح المنتجات
        </Link>
      </div>
    );
  }

  /* ===== صفحة إتمام الشراء ===== */
  return (
    <div className="bg-gray-50 py-12 md:py-16 px-4 md:px-8 lg:px-16">
      <div className="max-w-6xl mx-auto">
        {/* العنوان */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-10"
        >
          <nav className="flex items-center gap-2 text-xs text-gray-400 mb-3">
            <Link to="/" className="hover:text-[#CBA65E]">
              الرئيسية
            </Link>
            <span>/</span>
            <Link to="/products" className="hover:text-[#CBA65E]">
              المنتجات
            </Link>
            <span>/</span>
            <span className="text-gray-700">إتمام الشراء</span>
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            إتمام الشراء
          </h1>
          <p className="text-gray-500 mt-2 text-sm md:text-base">
            املأ بياناتك وهنجهزلك رسالة فيها كل تفاصيل الطلب، تبعتها لنا ونأكد
            معاك.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* ===== الفورم ===== */}
          <motion.form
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
            {/* بيانات التواصل */}
            <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-7">
              <SectionTitle
                number="1"
                title="بيانات التواصل"
                subtitle="هنكلمك على الرقم ده عشان نأكد الطلب"
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Field
                  id="checkout-name"
                  label="الاسم بالكامل"
                  icon={User}
                  error={errors.name}
                >
                  <input
                    id="checkout-name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={handleChange("name")}
                    onBlur={handleBlur("name")}
                    placeholder="مثال: أحمد محمد"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "checkout-name-error" : undefined}
                    className={inputClass(errors.name)}
                  />
                </Field>

                <Field
                  id="checkout-phone"
                  label="رقم الموبايل"
                  icon={Phone}
                  error={errors.phone}
                >
                  <input
                    id="checkout-phone"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={handleChange("phone")}
                    onBlur={handleBlur("phone")}
                    placeholder="01xxxxxxxxx"
                    dir="ltr"
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? "checkout-phone-error" : undefined}
                    className={`${inputClass(errors.phone)} text-right tracking-wider`}
                  />
                </Field>
              </div>
            </section>

            {/* عنوان التوصيل */}
            <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-7">
              <SectionTitle
                number="2"
                title="عنوان التوصيل"
                subtitle="التوصيل والتركيب مجاناً لكل المحافظات"
              />
              <div className="flex flex-col gap-4">
                <Field
                  id="checkout-city"
                  label="المحافظة"
                  icon={Building2}
                  error={errors.city}
                >
                  <select
                    id="checkout-city"
                    value={form.city}
                    onChange={handleChange("city")}
                    onBlur={handleBlur("city")}
                    aria-invalid={!!errors.city}
                    aria-describedby={errors.city ? "checkout-city-error" : undefined}
                    className={`${inputClass(errors.city)} appearance-none cursor-pointer ${
                      form.city ? "" : "text-gray-400"
                    }`}
                  >
                    <option value="" disabled>
                      اختر المحافظة
                    </option>
                    {GOVERNORATES.map((g) => (
                      <option key={g} value={g} className="text-gray-900">
                        {g}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={16}
                    className="pointer-events-none absolute left-4 top-3.5 text-gray-400"
                  />
                </Field>

                <Field
                  id="checkout-address"
                  label="العنوان بالتفصيل"
                  icon={MapPin}
                  error={errors.address}
                >
                  <textarea
                    id="checkout-address"
                    rows={3}
                    autoComplete="street-address"
                    value={form.address}
                    onChange={handleChange("address")}
                    onBlur={handleBlur("address")}
                    placeholder="المدينة/المنطقة، اسم الشارع، رقم العمارة، الدور، علامة مميزة..."
                    aria-invalid={!!errors.address}
                    aria-describedby={errors.address ? "checkout-address-error" : undefined}
                    className={`${inputClass(errors.address)} resize-none leading-relaxed`}
                  />
                </Field>

                <Field
                  id="checkout-notes"
                  label="ملاحظات"
                  icon={NotebookPen}
                  optional
                >
                  <textarea
                    id="checkout-notes"
                    rows={2}
                    value={form.notes}
                    onChange={handleChange("notes")}
                    placeholder="مثلاً: معاد مناسب للتوصيل، لون معين..."
                    className={`${inputClass(false)} resize-none leading-relaxed`}
                  />
                </Field>
              </div>
            </section>

            {/* طريقة الدفع والإرسال */}
            <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-7">
              <SectionTitle number="3" title="الدفع وإرسال الطلب" />

              <div className="flex items-center gap-3 rounded-xl border-2 border-[#CBA65E] bg-[#CBA65E]/5 p-4 mb-6">
                <span className="w-10 h-10 shrink-0 rounded-full bg-[#CBA65E] text-white flex items-center justify-center">
                  <Banknote size={20} />
                </span>
                <div className="flex-1">
                  <p className="font-bold text-gray-900 text-sm">
                    الدفع عند الاستلام
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    مش هتدفع أي حاجة غير لما القطعة توصلك وتعاينها
                  </p>
                </div>
                <CheckCircle2 size={20} className="text-[#CBA65E] shrink-0" />
              </div>

              <div className="flex flex-col gap-3">
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-[#111111] hover:bg-[#CBA65E] text-white py-4 rounded-xl font-bold text-sm transition-colors duration-300 focus:outline-none focus:ring-4 focus:ring-[#CBA65E]/30"
                >
                  <MessageCircle size={19} />
                  تأكيد الطلب عبر واتساب
                  <span className="opacity-70 font-medium">
                    · {formatPrice(subtotal)} ج.م
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => submitOrder("email")}
                  className="w-full flex items-center justify-center gap-2 bg-white border border-gray-200 hover:border-[#CBA65E] hover:text-[#CBA65E] text-gray-700 py-3.5 rounded-xl font-medium text-sm transition-colors duration-300 focus:outline-none focus:ring-4 focus:ring-[#CBA65E]/20"
                >
                  <Mail size={18} />
                  أو ابعت الطلب على الإيميل
                </button>
              </div>
            </section>
          </motion.form>

          {/* ===== ملخص الطلب ===== */}
          <motion.aside
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="lg:col-span-5 order-first lg:order-none lg:sticky lg:top-24"
          >
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
                <h2 className="font-bold text-gray-900">ملخص الطلب</h2>
                <span className="text-xs font-medium text-gray-500 bg-gray-100 rounded-full px-2.5 py-1">
                  {totalItems} {totalItems === 1 ? "قطعة" : "قطع"}
                </span>
              </div>

              <ul className="divide-y divide-gray-100 max-h-[22rem] overflow-y-auto">
                {items.map((item) => {
                  const price = getItemPrice(item);
                  return (
                    <li key={item.id} className="flex gap-3 px-6 py-4">
                      <img
                        src={item.thumbnail}
                        alt={item.title}
                        className="w-16 h-16 object-cover rounded-xl bg-gray-50 shrink-0"
                      />
                      <div className="flex-1 min-w-0 flex flex-col gap-2">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-sm font-bold text-gray-900 truncate">
                            {item.title}
                          </p>
                          <button
                            type="button"
                            onClick={() => dispatch(removeFromCart(item.id))}
                            className="text-gray-300 hover:text-red-500 transition-colors shrink-0"
                            aria-label={`حذف ${item.title}`}
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center rounded-lg border border-gray-200">
                            <button
                              type="button"
                              onClick={() => dispatch(incrementQty(item.id))}
                              className="w-7 h-7 flex items-center justify-center text-gray-500 hover:text-[#CBA65E]"
                              aria-label="زيادة الكمية"
                            >
                              <Plus size={14} />
                            </button>
                            <span className="w-6 text-center text-sm font-medium">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => dispatch(decrementQty(item.id))}
                              disabled={item.quantity <= 1}
                              className="w-7 h-7 flex items-center justify-center text-gray-500 hover:text-[#CBA65E] disabled:opacity-30 disabled:hover:text-gray-500"
                              aria-label="تقليل الكمية"
                            >
                              <Minus size={14} />
                            </button>
                          </div>
                          <p className="text-sm font-bold text-gray-900 whitespace-nowrap">
                            {formatPrice(price * item.quantity)} ج.م
                          </p>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className="px-6 py-5 bg-gray-50/70 border-t border-gray-100 flex flex-col gap-3 text-sm">
                <div className="flex items-center justify-between text-gray-600">
                  <span>المجموع</span>
                  <span>{formatPrice(originalTotal)} ج.م</span>
                </div>
                {savings > 0 && (
                  <div className="flex items-center justify-between text-green-700">
                    <span>الخصم</span>
                    <span>− {formatPrice(savings)} ج.م</span>
                  </div>
                )}
                <div className="flex items-center justify-between text-gray-600">
                  <span>التوصيل والتركيب</span>
                  <span className="text-green-700 font-medium">مجاناً</span>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                  <span className="font-bold text-gray-900">الإجمالي</span>
                  <span className="text-xl font-bold text-[#111111]">
                    {formatPrice(subtotal)}{" "}
                    <span className="text-sm text-gray-500 font-medium">ج.م</span>
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-4">
              <div className="flex items-center gap-2 bg-white rounded-xl border border-gray-100 p-3 text-xs text-gray-600">
                <Truck size={18} className="text-[#CBA65E] shrink-0" />
                توصيل وتركيب مجاني
              </div>
              <div className="flex items-center gap-2 bg-white rounded-xl border border-gray-100 p-3 text-xs text-gray-600">
                <ShieldCheck size={18} className="text-[#CBA65E] shrink-0" />
                ضمان لمدة سنتين
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
