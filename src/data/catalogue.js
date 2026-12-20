/* ==================================================================
   كل بيانات المتجر في ملف واحد: الاسم، العملة، الأقسام، والمنتجات.
   عشان تحوّل المتجر لنوع تاني (إلكترونيات، كتب، أي حاجة) تعدّل
   الملف ده بس — مفيش مكوّن أو صفحة بتعرف حاجة عن "ملابس".
   ================================================================== */

export const shop = {
  name: 'خيط',
  nameLatin: 'KHEET',
  tagline: 'هدوم بسيطة، خامات تعيش معاك',
  currency: 'ج.م',
  phone: '0100 000 0000',
  email: 'hello@kheet.example',
  freeShippingThreshold: 1200,
  shippingFee: 55,
  deliveryDays: 3,
  promoCode: 'KHEET15',
  promoPercent: 15,
}

export const categories = [
  { id: 'tees', name: 'تيشيرتات', latin: 'Tees' },
  { id: 'hoodies', name: 'هوديز', latin: 'Hoodies' },
  { id: 'shirts', name: 'قمصان', latin: 'Shirts' },
  { id: 'pants', name: 'بناطيل', latin: 'Pants' },
  { id: 'accessories', name: 'إكسسوارات', latin: 'Accessories' },
]

export const sizes = ['S', 'M', 'L', 'XL', 'XXL']

export const products = [
  {
    id: 'tee-black',
    slug: 'tee-black',
    name: 'تيشيرت قطن عضوي — أسود',
    category: 'tees',
    price: 690,
    oldPrice: 850,
    rating: 4.7,
    reviews: 128,
    stock: 18,
    badge: 'الأكثر مبيعًا',
    addedAt: '2026-11-28',
    image: './products/tee-black.jpg',
    colors: [
      { name: 'أسود', hex: '#1e1f21' },
      { name: 'كريمي', hex: '#ede4d4' },
      { name: 'زيتي', hex: '#8fa089' },
    ],
    sizesInStock: ['S', 'M', 'L', 'XL'],
    summary:
      'قطن عضوي 180 جرام، قصّة عادية، ورقبة مضلعة مش بتتمط.',
    description:
      'تيشيرت يومي بقطن عضوي 100% ووزن 180 جرام: تقيل عشان ميبقاش شفاف، وبيتنفّس عشان ينفع طول السنة. القصّة عادية مش ضيقة، والرقبة مضلعة ومخيّطة بحيث تفضل ماسكة بعد الغسيل.',
    features: ['قطن عضوي 100%', 'وزن 180 جرام', 'رقبة مضلعة مبطّنة', 'مخيّط في القاهرة'],
    specs: { 'الخامة': 'قطن عضوي 100%', 'الوزن': '180 جم/م²', 'القصّة': 'Regular fit', 'العناية': 'غسيل 30° — ممنوع الكلور' },
  },
  {
    id: 'tee-cream',
    slug: 'tee-cream',
    name: 'تيشيرت قطن عضوي — كريمي',
    category: 'tees',
    price: 690,
    rating: 4.6,
    reviews: 84,
    stock: 22,
    addedAt: '2026-11-28',
    image: './products/tee-cream.jpg',
    colors: [
      { name: 'كريمي', hex: '#ede4d4' },
      { name: 'أسود', hex: '#1e1f21' },
    ],
    sizesInStock: ['S', 'M', 'L', 'XL', 'XXL'],
    summary:
      'نفس التيشيرت بلون كريمي دافي، بيمشي مع أي حاجة.',
    description:
      'نفس التيشيرت بلون كريمي دافي، مش أبيض ساطع. بيمشي مع البنطلون الأسود والجينز والبيج، والقطن العضوي بيتنفّس في الصيف ويدفّي تحت جاكيت في الشتا.',
    features: ['قطن عضوي 100%', 'لون كريمي مش أبيض', 'مقاسات من S لـ XXL', 'مخيّط في القاهرة'],
    specs: { 'الخامة': 'قطن عضوي 100%', 'الوزن': '180 جم/م²', 'القصّة': 'Regular fit', 'العناية': 'غسيل 30°' },
  },
  {
    id: 'tee-sage',
    slug: 'tee-sage',
    name: 'تيشيرت قطن عضوي — زيتي',
    category: 'tees',
    price: 690,
    rating: 4.5,
    reviews: 41,
    stock: 14,
    addedAt: '2026-12-02',
    image: './products/tee-sage.jpg',
    colors: [
      { name: 'زيتي', hex: '#8fa089' },
      { name: 'كريمي', hex: '#ede4d4' },
    ],
    sizesInStock: ['M', 'L', 'XL'],
    summary:
      'لون زيتي هادي، صبغة نباتية على قطن مصري.',
    description:
      'النسخة الزيتية من التيشيرت الأساسي. الصبغة نباتية، وطبيعي تخف شوية مع الغسيل — لو عايز اللون يفضل زي ما هو، اغسله على البارد ومتعرضهوش للشمس.',
    features: ['صبغة نباتية', 'قطن عضوي 100%', 'قصّة عادية', 'مخيّط في القاهرة'],
    specs: { 'الخامة': 'قطن عضوي 100%', 'الصبغة': 'نباتية', 'القصّة': 'Regular fit', 'العناية': 'غسيل بارد' },
  },
  {
    id: 'hoodie-charcoal',
    slug: 'hoodie-charcoal',
    name: 'هودي قطن تقيل — فحمي',
    category: 'hoodies',
    price: 1450,
    oldPrice: 1750,
    rating: 4.8,
    reviews: 96,
    stock: 9,
    badge: 'الأكثر مبيعًا',
    addedAt: '2026-11-20',
    image: './products/hoodie-charcoal.jpg',
    colors: [
      { name: 'فحمي', hex: '#33363a' },
      { name: 'شوفان', hex: '#ded2be' },
    ],
    sizesInStock: ['S', 'M', 'L', 'XL'],
    summary:
      'قطن 400 جرام، كابوشة بطبقتين، وجيب كنغر واسع.',
    description:
      'هودي تقيل بقطن 400 جرام — الوزن اللي بيخليه يقف على الجسم وميبقاش متهدّل بعد أول غسيل. الكابوشة بطبقتين، والجيب واسع يشيل إيدك والموبايل، والأكمام والوسط مضلعة.',
    features: ['قطن 400 جم/م²', 'كابوشة مبطّنة', 'جيب كنغر واسع', 'أكمام ووسط مضلعة'],
    specs: { 'الخامة': 'قطن 100% — 400 جم/م²', 'القصّة': 'Relaxed fit', 'الكابوشة': 'مبطّنة', 'العناية': 'غسيل 30° مقلوب' },
  },
  {
    id: 'hoodie-oat',
    slug: 'hoodie-oat',
    name: 'هودي قطن تقيل — شوفان',
    category: 'hoodies',
    price: 1450,
    rating: 4.7,
    reviews: 58,
    stock: 11,
    addedAt: '2026-11-22',
    image: './products/hoodie-oat.jpg',
    colors: [
      { name: 'شوفان', hex: '#ded2be' },
      { name: 'فحمي', hex: '#33363a' },
    ],
    sizesInStock: ['M', 'L', 'XL', 'XXL'],
    summary:
      'نفس الهودي بلون شوفان فاتح.',
    description:
      'نفس الهودي التقيل بلون شوفان فاتح. الفاتح بيمشي أحسن مع البناطيل الغامقة، واغسله مقلوب عشان اللون ميفتحش من الشمس.',
    features: ['قطن 400 جم/م²', 'لون شوفان فاتح', 'كابوشة مبطّنة', 'قصّة واسعة'],
    specs: { 'الخامة': 'قطن 100% — 400 جم/م²', 'القصّة': 'Relaxed fit', 'اللون': 'شوفان', 'العناية': 'غسيل مقلوب' },
  },
  {
    id: 'shirt-white',
    slug: 'shirt-white',
    name: 'قميص كتان — أبيض',
    category: 'shirts',
    price: 1190,
    rating: 4.6,
    reviews: 52,
    stock: 16,
    addedAt: '2026-10-30',
    image: './products/shirt-white.jpg',
    colors: [
      { name: 'أبيض', hex: '#f4f1ea' },
      { name: 'رملي', hex: '#d9c8ac' },
    ],
    sizesInStock: ['S', 'M', 'L', 'XL'],
    summary:
      'كتان طبيعي، أزرار صدف، وقصّة واسعة شوية.',
    description:
      'قميص كتان 100%، بيتنفّس في الصيف ويدفّي في الشتا. بيتكرمش، وده جزء من شكله، فمش محتاج مكواة كل مرة. أزرار صدف طبيعي، وقصّة واسعة شوية تنفع مفتوح فوق تيشيرت.',
    features: ['كتان طبيعي 100%', 'أزرار صدف', 'قصّة واسعة', 'ينفع مفتوح فوق تيشيرت'],
    specs: { 'الخامة': 'كتان 100%', 'القصّة': 'Relaxed fit', 'الأزرار': 'صدف طبيعي', 'العناية': 'غسيل 30° — كوي بحرارة متوسطة' },
  },
  {
    id: 'shirt-sand',
    slug: 'shirt-sand',
    name: 'قميص كتان — رملي',
    category: 'shirts',
    price: 1190,
    rating: 4.4,
    reviews: 27,
    stock: 12,
    addedAt: '2026-11-05',
    image: './products/shirt-sand.jpg',
    colors: [
      { name: 'رملي', hex: '#d9c8ac' },
      { name: 'أبيض', hex: '#f4f1ea' },
    ],
    sizesInStock: ['M', 'L', 'XL'],
    summary:
      'قميص الكتان بلون رملي، أسهل في اللبس اليومي من الأبيض.',
    description:
      'نفس قميص الكتان بلون رملي. بيمشي مع تيشيرت أبيض وبنطلون أسود، وبيستحمل الغسيل المتكرر أكتر من الأبيض. مناسب للشغل الخفيف وللخروجات.',
    features: ['كتان طبيعي 100%', 'لون رملي', 'قصّة واسعة', 'أزرار صدف'],
    specs: { 'الخامة': 'كتان 100%', 'القصّة': 'Relaxed fit', 'اللون': 'رملي', 'العناية': 'غسيل 30°' },
  },
  {
    id: 'pants-black',
    slug: 'pants-black',
    name: 'بنطلون واسع — أسود',
    category: 'pants',
    price: 1290,
    rating: 4.5,
    reviews: 63,
    stock: 13,
    addedAt: '2026-10-18',
    image: './products/pants-black.jpg',
    colors: [
      { name: 'أسود', hex: '#26282b' },
      { name: 'رملي', hex: '#cfc0a6' },
    ],
    sizesInStock: ['S', 'M', 'L', 'XL'],
    summary:
      'قصّة واسعة من الوسط للكعب، ووسط مطاط بخيط ربط.',
    description:
      'بنطلون واسع من الوسط للكعب: مريح في الحركة وبيبان مرتب مع تيشيرت أو قميص. الوسط مطاط ومخفي بخيط ربط من جوه، وفيه جيبين جانبيين وجيب خلفي.',
    features: ['قصّة واسعة', 'وسط مطاط بخيط ربط', 'جيبين جانبيين وجيب خلفي', 'قطن مع ليكرا خفيفة'],
    specs: { 'الخامة': '98% قطن — 2% إيلاستين', 'القصّة': 'Wide leg', 'الوسط': 'مطاط مخفي', 'العناية': 'غسيل 30°' },
  },
  {
    id: 'pants-sand',
    slug: 'pants-sand',
    name: 'بنطلون واسع — رملي',
    category: 'pants',
    price: 1290,
    rating: 4.3,
    reviews: 38,
    stock: 10,
    addedAt: '2026-11-12',
    image: './products/pants-sand.jpg',
    colors: [
      { name: 'رملي', hex: '#cfc0a6' },
      { name: 'أسود', hex: '#26282b' },
    ],
    sizesInStock: ['M', 'L', 'XL'],
    summary:
      'نفس البنطلون الواسع بلون رملي.',
    description:
      'البنطلون الواسع بلون رملي، خفيف على العين وينفع في الحر. بيتنسّق بسهولة مع تيشيرت أسود أو قميص أبيض، ونفس القصّة الواسعة والوسط المطاط.',
    features: ['قصّة واسعة', 'لون رملي', 'وسط مطاط مخفي', 'قطن مع ليكرا خفيفة'],
    specs: { 'الخامة': '98% قطن — 2% إيلاستين', 'القصّة': 'Wide leg', 'اللون': 'رملي', 'العناية': 'غسيل 30°' },
  },
  {
    id: 'shorts-ink',
    slug: 'shorts-ink',
    name: 'شورت قطن — أسود',
    category: 'pants',
    price: 790,
    rating: 4.2,
    reviews: 44,
    stock: 20,
    addedAt: '2026-09-26',
    image: './products/shorts-ink.jpg',
    colors: [{ name: 'أسود', hex: '#2b2d30' }],
    sizesInStock: ['S', 'M', 'L', 'XL'],
    summary:
      'شورت فوق الركبة، قطن تقيل، ووسط مطاط.',
    description:
      'شورت قطن تقيل بطول فوق الركبة — مش قصير ولا واسع زيادة. الوسط مطاط بخيط ربط وفيه جيبين، وينفع في البيت وفي الخروجات الصيفية.',
    features: ['قطن تقيل', 'طول فوق الركبة', 'وسط مطاط بخيط', 'جيبين جانبيين'],
    specs: { 'الخامة': 'قطن 100%', 'الطول': 'فوق الركبة', 'الوسط': 'مطاط', 'العناية': 'غسيل 30°' },
  },
  {
    id: 'tote-canvas',
    slug: 'tote-canvas',
    name: 'شنطة كتان — طبيعي',
    category: 'accessories',
    price: 540,
    rating: 4.6,
    reviews: 71,
    stock: 30,
    addedAt: '2026-09-10',
    image: './products/tote-canvas.jpg',
    colors: [{ name: 'طبيعي', hex: '#d9cdb6' }],
    sizesInStock: ['ONE'],
    summary:
      'كتان 16 أونصة، تشيل لابتوب 14 بوصة، ومبطّنة من جوه.',
    description:
      'شنطة كتان 16 أونصة، تقيلة كفاية إنها تشيل لابتوب 14 بوصة وكتب من غير ما تتمطّع. مبطّنة بقماش قطن، وفيها جيب داخلي للمفاتيح والموبايل، وحمالات مقوّاة.',
    features: ['كتان 16 أونصة', 'بطانة قطن وجيب داخلي', 'تشيل لابتوب 14 بوصة', 'حمالات مقوّاة'],
    specs: { 'الخامة': 'كتان 16oz', 'المقاس': '38 × 42 سم', 'البطانة': 'قطن 100%', 'العناية': 'غسيل يدوي' },
  },
  {
    id: 'cap-clay',
    slug: 'cap-clay',
    name: 'كاب قطن وشبك — أبيض',
    category: 'accessories',
    price: 420,
    rating: 4.3,
    reviews: 29,
    stock: 24,
    addedAt: '2026-10-08',
    image: './products/cap-clay.jpg',
    colors: [{ name: 'أبيض', hex: '#f2f0ec' }],
    sizesInStock: ['ONE'],
    summary:
      'وش قطن، ضهر شبك، وظلّة منحنية سودة.',
    description:
      'كاب بوش قطن وضهر شبك، عشان الهوا يعدّي في الصيف. الظلّة منحنية ومش طويلة، والقفل اللي في الضهر بيتظبط على أي مقاس من 55 لـ 60 سم.',
    features: ['وش قطن 100%', 'ضهر شبك', 'ظلّة منحنية', 'قفل قابل للتعديل'],
    specs: { 'الخامة': 'قطن + شبك بوليستر', 'المقاس': 'قابل للتعديل 55–60 سم', 'الظلّة': 'منحنية', 'العناية': 'غسيل يدوي' },
  },
]

export const categoryById = Object.fromEntries(categories.map((category) => [category.id, category]))
export const getProductById = (id) => products.find((product) => product.id === id)
export const getProductBySlug = (slug) => products.find((product) => product.slug === slug)
export const getCategoryName = (id) => categoryById[id]?.name ?? 'منتجات'
export const countByCategory = (id) => products.filter((product) => product.category === id).length
export const getRelatedProducts = (product, limit = 4) =>
  products
    .filter((item) => item.id !== product.id && item.category === product.category)
    .concat(products.filter((item) => item.id !== product.id && item.category !== product.category))
    .slice(0, limit)
