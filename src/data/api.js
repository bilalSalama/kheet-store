/* ==================================================================
   طبقة البيانات (data layer).
   في مشروع حقيقي الدوال دي بتبقى fetch('/api/products'). هنا بتقرأ من
   ملف الكتالوج المحلي، بس بتحاكي اللي بيحصل في الشبكة فعلًا: تأخير،
   إلغاء طلب (AbortController)، واحتمال فشل — وده اللي بيخلّي حالات
   التحميل والخطأ حقيقية مش ديكور.

   عشان تشوف حالة الخطأ بنفسك: افتح  #/shop?error=1
   ================================================================== */
import { products as allProducts, getProductBySlug } from './catalogue.js'

const LATENCY_MS = 340

function wait(ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException('aborted', 'AbortError'))
      return
    }
    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', onAbort)
      resolve()
    }, ms)
    function onAbort() {
      clearTimeout(timer)
      reject(new DOMException('aborted', 'AbortError'))
    }
    signal?.addEventListener('abort', onAbort, { once: true })
  })
}

/** true لو الرابط فيه ?error=1 — طريقة مقصودة لعرض حالة الخطأ */
function isForcedError() {
  const hash = window.location.hash
  const query = hash.includes('?') ? hash.slice(hash.indexOf('?') + 1) : ''
  return new URLSearchParams(query).get('error') === '1'
}

function normalize(text) {
  return text
    .toLowerCase()
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/[\u064B-\u0652]/g, '')
    .trim()
}

const sorters = {
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
  rating: (a, b) => b.rating - a.rating,
  newest: (a, b) => new Date(b.addedAt) - new Date(a.addedAt),
}

export const SORT_OPTIONS = [
  { value: 'featured', label: 'المختار' },
  { value: 'newest', label: 'الأحدث' },
  { value: 'price-asc', label: 'السعر: من الأقل' },
  { value: 'price-desc', label: 'السعر: من الأعلى' },
  { value: 'rating', label: 'الأعلى تقييمًا' },
]

/**
 * بيرجّع المنتجات بعد البحث والفلترة والترتيب.
 * @param {{search?: string, category?: string, sort?: string, maxPrice?: number|null}} params
 */
export async function fetchProducts(params = {}, { signal } = {}) {
  const { search = '', category = 'all', sort = 'featured', maxPrice = null } = params
  await wait(LATENCY_MS, signal)

  if (isForcedError()) {
    throw new Error('مش قادرين نحمّل المنتجات دلوقتي')
  }

  let result = [...allProducts]

  const term = normalize(search)
  if (term) {
    result = result.filter((product) =>
      normalize(`${product.name} ${product.summary} ${product.description}`).includes(term),
    )
  }
  if (category && category !== 'all') {
    result = result.filter((product) => product.category === category)
  }
  if (typeof maxPrice === 'number' && Number.isFinite(maxPrice)) {
    result = result.filter((product) => product.price <= maxPrice)
  }

  if (sort === 'featured') {
    result.sort((a, b) => Number(Boolean(b.badge)) - Number(Boolean(a.badge)) || b.rating - a.rating)
  } else {
    result.sort(sorters[sort] ?? sorters.newest)
  }

  return result
}

export async function fetchProduct(slug, { signal } = {}) {
  await wait(LATENCY_MS, signal)
  if (isForcedError()) throw new Error('مش قادرين نحمّل المنتج دلوقتي')
  const product = getProductBySlug(slug)
  if (!product) {
    const error = new Error('المنتج مش موجود')
    error.code = 'NOT_FOUND'
    throw error
  }
  return product
}

export const PRICE_CEILING = Math.max(...allProducts.map((product) => product.price))
