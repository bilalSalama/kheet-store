# خيط — KHEET

متجر ملابس عربي (RTL) بـ React 19 وVite، بواجهة تحريرية وسلة شراء كاملة من غير سيرفر.
A small Arabic-first (RTL) clothing store built with React 19 and Vite. Catalogue, filters, product pages, cart, checkout with validation, and order confirmation — all client-side, no backend.

![الصفحة الرئيسية](docs/screenshots/01-home-desktop.png)

---

## التشغيل

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # يطلع مجلد dist
npm run preview    # يشغّل نسخة البناء
```

المشروع بيشتغل من غير مفاتيح ولا سيرفر: البيانات في `src/data/catalogue.js`، وصور المنتجات JPG في `public/products/`، والخطوط متحمّلة من `@fontsource`، فبعد أول بناء الموقع شغال أوفلاين.

نسخة شغالة: https://bilalsalama.github.io/kheet-store/

---

## اللي موجود

| الصفحة | المسار | فيها إيه |
| --- | --- | --- |
| الرئيسية | `#/` | هيرو، أقسام، 6 منتجات مختارة، بانر خصم |
| كل المنتجات | `#/shop` | بحث، فلتر قسم، ترتيب، نطاق سعر |
| المنتج | `#/product/:slug` | ألوان، مقاسات متاحة، مواصفات، منتجات مشابهة |
| السلة | `#/cart` | تعديل كمية، حذف، كود خصم، ملخص |
| الدفع | `#/checkout` | فورم بتحقق كامل، طريقة دفع، مراجعة |
| تأكيد الطلب | `#/order/:id` | رقم الطلب، التفاصيل، تاريخ التوصيل |
| 404 | `*` | صفحة مش موجودة |

- **الفلاتر في الـ URL** — `#/shop?q=هودي&category=hoodies&sort=price-asc`. اللينك ينفع يتبعت لحد، وزرار الرجوع بيشتغل.
- **السلة بتفضل بعد الريفريش** — `localStorage` بمفتاح `kheet.cart.v1`. النسخة في اسم المفتاح عشان لو شكل البيانات اتغير، السلة القديمة تتلغى بدل ما الصفحة تقع.
- **كود خصم `KHEET15`** — 15%، وشحن مجاني فوق 1,200 ج.م، و55 ج.م تحتها.
- **تحقق من الفورم** — اسم، موبايل مصري (010/011/012/015)، محافظة من 27، عنوان، طريقة دفع. الأخطاء بتظهر تحت الحقل.
- **حالات فاضية وأخطاء** — سكيليتون أثناء التحميل، «مفيش نتايج» لما الفلتر يفضي، وشاشة خطأ بزر «جرّب تاني». تقدر تجبر الخطأ بـ `#/shop?error=1`.
- **موبايل** — من 360px، من غير سكرول أفقي.
- **أكسسبيليتي** — labels لكل حقل، `aria-live` لعدّاد السلة والتوست، skip link، فوكس واضح، `alt` لكل صورة.

---

## الهيكل

```
src/
├── data/          ← الكتالوج (catalogue.js) وطبقة النداءات (api.js)
├── context/       ← CartContext (reducer + localStorage) وToastContext
├── hooks/         ← useProducts / useProduct / useDebounce
├── lib/           ← format, validation, storage, orders
├── components/
│   ├── ui/        ← Button, Field, Price, Rating, QuantityStepper, Skeleton, StateBlock, Icon
│   ├── layout/    ← Header, Footer, Layout, ScrollToTop
│   ├── product/   ← ProductCard, ProductGrid, FilterBar
│   └── cart/      ← CartLine, OrderSummary
├── pages/         ← صفحة لكل مسار + CSS Module جنبها
└── styles/        ← tokens.css (ألوان ومسافات وخطوط) و base.css
```

**الكتالوج في ملف واحد.** `catalogue.js` فيه `shop` (الاسم، الشحن، كود الخصم) و`categories` و`products`. عشان تحوّل المتجر لأي حاجة تانية، تعدّل الملف ده وبس.

**صور المنتجات من Pexels** برخصة Pexels (استخدام تجاري مجاني، مفيش إلزام بذكر المصدر). كل صورة مصغّرة على 900px ومضغوطة، والمصدر والرخصة مكتوبين صورة صورة تحت في قسم «الأصول». المنتجات والماركة والأسعار تجريبية — الصور بتاعة ملابس عادية من ستوك، مش منتجات خيط.

---

## قرارات تستحق النقاش

1. **الفلاتر في الـ URL مش في `useState`.** اللينك بقى قابل للمشاركة، والرجوع في المتصفح بيشتغل، والريفريش مش بيضيّع الفلتر. التكلفة إن كل تغيير بيعمل navigation، فالبحث عليه debounce 250ms عشان مايتعملش history entry لكل حرف.

2. **`api.js` طبقة وهمية عن قصد.** الصفحات بتنادي `fetchProducts()` مش `catalogue.js`، والطبقة بتحاكي تأخير 340ms وبتدعم `AbortController`. لما ييجي باك إند حقيقي، التغيير في ملف واحد، والـ hooks أصلاً متعاملين مع loading/error/abort.

3. **السلة بـ `useReducer`.** كل العمليات أفعال واضحة على state واحد، والمجاميع بتتحسب من العناصر مش بتتخزن، فمستحيل يحصل تعارض بين «الإجمالي» و«العناصر».

4. **الـ persistence في مكان واحد.** الـ reducer بيحفظ بعد كل تغيير، وأول تحميل بيتحقق من شكل البيانات قبل ما يستخدمها.

5. **التحقق مستقل عن الـ UI.** `validation.js` دالة بترجع كائن أخطاء، مش مرتبطة بـ React. سهلة تتست، وتشتغل زي ما هي لو الفورم اتحوّل لـ React Hook Form.

6. **CSS Modules + tokens، من غير مكتبة UI.** الألوان والمسافات في `tokens.css`، وستايل كل كومبوننت في ملفه. عشان الشكل يبقى مقصود وحجم الـ CSS يفضل صغير.

7. **خصائص منطقية (`margin-inline-start` بدل `left`).** المشروع كله RTL. لو حد ضاف نسخة إنجليزية، بيغيّر `dir` وبس.

8. **أرقام لاتينية مع `Intl`.** الأرقام العربية-الهندية بتلخبط ترتيب النص جانب «ج.م»، فكل الأسعار بأرقام لاتينية، والنطاقات زي «2–4» معزولة بـ `dir="ltr"` عشان ما تتقلبش.

9. **HashRouter.** الموقع بيتبني ملفات ستاتيك (`base: './'`)، فالـ hash بيشتغل على GitHub Pages من غير rewrite rules. لو الاستضافة بتدعم rewrites، التحويل لـ BrowserRouter سطر واحد في `App.jsx`.

---

## اللي متعمد إنه مبسّط

- **مفيش باك إند ولا دفع حقيقي.** الدفع «عند الاستلام» أو «إنستاباي» بشكل شكلي، والأوردر بيتخزن في `localStorage`. أي بوابة دفع حقيقية محتاجة سيرفر ومفاتيح.
- **مفيش حسابات.** يعني مفيش «طلباتي» ولا عناوين محفوظة.
- **صورة واحدة لكل منتج.** مفيش معرض صور من زوايا مختلفة ولا صور لكل لون؛ لما تختار لون تاني بيظهر نفس صورة المنتج (أو صورة المنتج التوأم لو موجود).
- **مفيش tests آلية في الريبو.** اللي اتعمل سكربت متصفح بيتأكد من الفلترة والسلة والفاليديشن وحالات الخطأ. أول حاجة هتتضاف: Vitest للـ reducer والفاليديشن، وبعدها Playwright للـ flows.
- **الشحن أرقام ثابتة** (2–4 أيام، 55 ج.م) مش محسوبة من عنوان أو وزن.
- **عربي بس.** الهيكل جاهز للـ i18n لأن النصوص في الكومبوننتس والبيانات في ملف واحد.

---

## لو حد سأل: بعد كده إيه

1. Server state بـ TanStack Query بدل الـ hooks المكتوبة يدوي.
2. اختبارات: unit للـ reducer والفاليديشن، e2e للـ checkout.
3. `srcset` + AVIF/WebP للصور، و`loading="lazy"` للصور تحت الشاشة.
4. مراجعة أكسسبيليتي بـ axe وتجربة كيبورد كاملة.
5. Code splitting لكل صفحة بـ `React.lazy` (البنش 330KB قبل gzip، معظمه React نفسه).

---

## لقطات

| | |
| --- | --- |
| ![كل المنتجات](docs/screenshots/02-catalogue-desktop.png) | ![صفحة المنتج](docs/screenshots/03-product-desktop.png) |
| ![السلة](docs/screenshots/04-cart-desktop.png) | ![الدفع](docs/screenshots/05-checkout-desktop.png) |
| ![تأكيد الطلب](docs/screenshots/06-confirmation-desktop.png) | ![حالة خطأ](docs/screenshots/07-error-state.png) |

عربي وإنجليزي على 1280px و390px: الرئيسية والمنتجات وصفحة المنتج والسلة والدفع، في `docs/screenshots/preview/`.

موبايل: [الرئيسية](docs/screenshots/08-home-mobile.png) · [المنتجات](docs/screenshots/09-catalogue-mobile.png) · [المنتج](docs/screenshots/10-product-mobile.png) · [السلة](docs/screenshots/11-cart-mobile.png) · [الدفع](docs/screenshots/12-checkout-mobile.png)

---

## الأصول

- الكود: مفتوح للاستخدام في البورتفوليو.
- صور المنتجات: من [Pexels](https://www.pexels.com/license/) برخصة Pexels. الجدول تحت فيه رابط كل صورة.

### صور المنتجات ومصادرها

كل الصور نزّلت بعرض 900px من Pexels، والرخصة واحدة للكل: [Pexels License](https://www.pexels.com/license/) — استخدام مجاني، تجاري أو شخصي، من غير إلزام بذكر المصدر.

| الملف | المنتج | المصدر |
| --- | --- | --- |
| `tee-black.jpg` | تيشيرت أسود | https://www.pexels.com/photo/8532616/ |
| `tee-cream.jpg` | تيشيرت كريمي | https://www.pexels.com/photo/11671964/ |
| `tee-sage.jpg` | تيشيرت زيتي | https://www.pexels.com/photo/9594692/ |
| `hoodie-charcoal.jpg` | هودي فحمي | https://www.pexels.com/photo/28701960/ |
| `hoodie-oat.jpg` | هودي شوفان | https://www.pexels.com/photo/6311480/ |
| `shirt-white.jpg` | قميص أبيض | https://www.pexels.com/photo/22441297/ |
| `shirt-sand.jpg` | قميص رملي | https://www.pexels.com/photo/22441291/ |
| `pants-black.jpg` | بنطلون أسود | https://www.pexels.com/photo/39457500/ |
| `pants-sand.jpg` | بنطلون رملي | https://www.pexels.com/photo/9464625/ |
| `shorts-ink.jpg` | شورت أسود | https://www.pexels.com/photo/39457524/ |
| `tote-canvas.jpg` | شنطة كانفس | https://www.pexels.com/photo/9869067/ |
| `cap-clay.jpg` | كاب أبيض بشبك | https://www.pexels.com/photo/9558763/ |
- الخطوط: Alexandria وIBM Plex Sans Arabic، رخصة SIL Open Font License، عبر Fontsource.

بيانات الفورم في اللقطات وهمية. المتجر تجريبي: مفيش دفع ولا شحن حقيقي.
