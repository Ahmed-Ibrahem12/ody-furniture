// صورة صغيرة (500px) للكروت، وصورة أكبر (900px) لصفحة المنتج بس
const thumbs = import.meta.glob("../assets/products/*/*.{jpg,jpeg,png,webp}", {
  eager: true,
  import: "default",
  query: { w: 500, format: "webp" },
});
const larges = import.meta.glob("../assets/products/*/*.{jpg,jpeg,png,webp}", {
  eager: true,
  import: "default",
  query: { w: 900, format: "webp" },
});

const images = (folder) =>
  Object.keys(thumbs)
    .filter((path) => path.includes(`/products/${folder}/`))
    .sort()
    .map((path) => ({ thumbnail: thumbs[path], image: larges[path] }));

// كل نص له نسخة عربي وإنجليزي { ar, en }
const woodTypes = [
  { ar: "خشب البلوط", en: "Oak wood" },
  { ar: "خشب الجوز", en: "Walnut wood" },
  { ar: "خشب الصنوبر", en: "Pine wood" },
  { ar: "خشب الساج", en: "Teak wood" },
  { ar: "خشب الزان", en: "Beech wood" },
];
const finishes = [
  { ar: "تشطيب مطفي", en: "Matte finish" },
  { ar: "تشطيب لامع", en: "Glossy finish" },
  { ar: "تشطيب طبيعي", en: "Natural finish" },
  { ar: "تشطيب رمادي عصري", en: "Modern grey finish" },
];

const pick = (items, index) => items[index % items.length];

// أرقام ثابتة مبنية على الـ id بدل Math.random عشان السعر ميتغيرش مع كل ريفرش
const seeded = (seed) => {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return ((h >>> 0) % 10000) / 10000;
};
const fixedPrice = (seed, min, max) =>
  Math.round(seeded(seed) * (max - min) + min);
const fixedDiscount = (seed) =>
  seeded(seed + "-d") > 0.55
    ? [5, 10, 15, 20, 25][Math.floor(seeded(seed + "-p") * 5)]
    : 0;

const sectionsConfig = [
  {
    images: images("bedroom"),
    key: "bedroom",
    room: "bedroom",
    priceRange: [499, 1899],
    types: [
      { ar: "سرير مزدوج", en: "Double bed" },
      { ar: "سرير مفرد", en: "Single bed" },
      { ar: "دولاب ملابس", en: "Wardrobe" },
      { ar: "كومودينو بأدراج", en: "Nightstand with drawers" },
      { ar: "تسريحة أنيقة", en: "Elegant dresser" },
      { ar: "صندوق سرير خشبي", en: "Wooden storage bed" },
    ],
    modifiers: [
      { ar: "فاخر", en: "Luxury" },
      { ar: "عصري", en: "Modern" },
      { ar: "كلاسيك", en: "Classic" },
      { ar: "بسيط وأنيق", en: "Minimal" },
      { ar: "بتصميم إيطالي", en: "Italian-style" },
      { ar: "بلمسة ذهبية", en: "Gold-accented" },
    ],
  },
  {
    images: images("decor"),
    key: "decor",
    room: "decor",
    priceRange: [79, 599],
    types: [
      { ar: "لمبة أرضية", en: "Floor lamp" },
      { ar: "لمبة مكتب", en: "Desk lamp" },
      { ar: "ثريا معلقة", en: "Pendant chandelier" },
      { ar: "مرآة دائرية", en: "Round mirror" },
      { ar: "مرآة أرضية", en: "Floor mirror" },
      { ar: "لوحة ديكور", en: "Wall art" },
      { ar: "شمعدان معدني", en: "Metal candle holder" },
    ],
    modifiers: [
      { ar: "ذهبية اللون", en: "Gold" },
      { ar: "بتصميم مودرن", en: "Modern" },
      { ar: "فاخرة", en: "Luxury" },
      { ar: "بإطار خشبي", en: "Wood-framed" },
      { ar: "بلمسة معدنية", en: "Metal-accented" },
    ],
  },
  {
    images: images("desks"),
    key: "desk",
    room: "office",
    priceRange: [249, 899],
    types: [
      { ar: "مكتب عمل", en: "Work desk" },
      { ar: "مكتب زاوية", en: "Corner desk" },
      { ar: "مكتب كمبيوتر", en: "Computer desk" },
      { ar: "مكتب كتابة", en: "Writing desk" },
    ],
    modifiers: [
      { ar: "عصري", en: "Modern" },
      { ar: "بتصميم بسيط", en: "Minimal" },
      { ar: "بأدراج جانبية", en: "with side drawers" },
      { ar: "فاخر بمساحة تخزين", en: "Luxury storage" },
    ],
  },
  {
    images: images("chairs"),
    key: "chair",
    room: "dining",
    priceRange: [99, 449],
    types: [
      { ar: "كرسي طعام", en: "Dining chair" },
      { ar: "كرسي مكتب", en: "Office chair" },
      { ar: "كرسي بذراعين", en: "Armchair" },
      { ar: "كرسي هزاز", en: "Rocking chair" },
    ],
    modifiers: [
      { ar: "جلد طبيعي", en: "Genuine leather" },
      { ar: "قماش مبطن", en: "Upholstered" },
      { ar: "خشبي كلاسيك", en: "Classic wooden" },
      { ar: "بتصميم عصري", en: "Modern" },
    ],
  },
  {
    images: images("livingroom"),
    key: "livingroom",
    room: "living",
    priceRange: [149, 799],
    types: [
      { ar: "طاولة قهوة", en: "Coffee table" },
      { ar: "طاولة تلفزيون", en: "TV table" },
      { ar: "رف كتب مفتوح", en: "Open bookshelf" },
      { ar: "وحدة تلفزيون", en: "TV unit" },
      { ar: "طاولة جانبية", en: "Side table" },
    ],
    modifiers: [
      { ar: "زجاجية", en: "Glass" },
      { ar: "خشبية", en: "Wooden" },
      { ar: "بتصميم مينيمال", en: "Minimal" },
      { ar: "فاخرة", en: "Luxury" },
    ],
  },
  {
    images: images("tables"),
    key: "table",
    room: "dining",
    priceRange: [349, 1299],
    types: [
      { ar: "طاولة طعام مستطيلة", en: "Rectangular dining table" },
      { ar: "طاولة طعام دائرية", en: "Round dining table" },
      { ar: "طاولة بار", en: "Bar table" },
    ],
    modifiers: [
      { ar: "خشب بلوط", en: "Oak" },
      { ar: "بتصميم عصري", en: "Modern" },
      { ar: "فاخرة لـ 6 أشخاص", en: "Luxury 6-seater" },
    ],
  },
  {
    images: [...images("sofa"), ...images("kanab")],
    key: "sofa",
    room: "living",
    priceRange: [699, 2299],
    types: [
      { ar: "كنبة قماش", en: "Fabric sofa" },
      { ar: "كنبة جلد", en: "Leather sofa" },
      { ar: "كنبة زاوية", en: "Corner sofa" },
      { ar: "كنبة ثنائية", en: "Two-seater sofa" },
      { ar: "كنبة ثلاثية", en: "Three-seater sofa" },
    ],
    modifiers: [
      { ar: "رمادية مودرن", en: "Modern grey" },
      { ar: "بنية كلاسيك", en: "Classic brown" },
      { ar: "بيج فاخرة", en: "Luxury beige" },
      { ar: "زاوية كبيرة مريحة", en: "Large comfy" },
    ],
  },
];

const ROOM_NAMES = {
  living: { ar: "صالون", en: "living room" },
  bedroom: { ar: "غرفة نوم", en: "bedroom" },
  dining: { ar: "غرفة سفرة", en: "dining room" },
  office: { ar: "مكتب", en: "office" },
  decor: { ar: "إضاءة وديكور", en: "space" },
};

const buildProducts = (config) =>
  config.images.map(({ thumbnail, image }, index) => {
    const id = `${config.key}-${index + 1}`;
    const type = pick(config.types, index);
    const modifier = pick(config.modifiers, Math.floor(index / config.types.length));
    const wood = pick(woodTypes, index);
    const finish = pick(finishes, index + 1);
    const roomName = ROOM_NAMES[config.room];

    // الإنجليزي: الصفة قبل الاسم إلا لو بتبدأ بـ "with"
    const enTitle = modifier.en.startsWith("with")
      ? `${type.en} ${modifier.en}`
      : `${modifier.en} ${type.en.charAt(0).toLowerCase()}${type.en.slice(1)}`;

    return {
      id,
      room: config.room,
      category: config.key,
      price: fixedPrice(id, config.priceRange[0], config.priceRange[1]),
      discountPercentage: fixedDiscount(id),
      thumbnail,
      image,
      text: {
        ar: {
          title: `${type.ar} ${modifier.ar}`,
          description: `${type.ar} ${modifier.ar} مصنوع من ${wood.ar} بجودة عالية، ${finish.ar}، مثالي لإضافة لمسة من الفخامة إلى ${roomName.ar}.`,
          wood_type: wood.ar,
          finish: finish.ar,
        },
        en: {
          title: enTitle,
          description: `A ${enTitle.toLowerCase()} crafted from high-quality ${wood.en.toLowerCase()} with a ${finish.en.toLowerCase()} — perfect for adding a touch of luxury to your ${roomName.en}.`,
          wood_type: wood.en,
          finish: finish.en,
        },
      },
    };
  });

const furnitureProducts = sectionsConfig.flatMap(buildProducts);

// ترتيب الأقسام في الفلاتر
export const ROOM_KEYS = ["living", "bedroom", "dining", "office", "decor"];

// نصوص المنتج باللغة المطلوبة
export const getProductText = (product, lang) =>
  product.text?.[lang] ?? product.text?.ar ?? {};

export const getEffectivePrice = (product) =>
  product.discountPercentage > 0
    ? product.price - (product.price * product.discountPercentage) / 100
    : product.price;

export default furnitureProducts;
