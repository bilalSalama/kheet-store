import { useCallback, useEffect, useState } from 'react'
import { fetchProducts } from '../data/api.js'
import { useLang, localizedProduct } from '../context/LanguageContext.jsx'

/**
 * بيجيب المنتجات حسب الفلاتر، وبيتعامل مع:
 * - حالة تحميل (سكيلتون)
 * - إلغاء الطلب القديم لو الفلتر اتغير بسرعة (AbortController)
 * - خطأ + إعادة محاولة
 */
export function useProducts(params) {
  const { search = '', category = 'all', sort = 'featured', maxPrice = null } = params
  const { lang } = useLang()
  const [state, setState] = useState({ status: 'loading', products: [], error: null })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    setState((current) => ({ ...current, status: 'loading', error: null }))

    fetchProducts({ search, category, sort, maxPrice }, { signal: controller.signal })
      .then((products) =>
        setState({ status: 'ready', products: products.map((item) => localizedProduct(item, lang)), error: null }),
      )
      .catch((error) => {
        if (error.name === 'AbortError') return
        setState({ status: 'error', products: [], error })
      })

    return () => controller.abort()
  }, [search, category, sort, maxPrice, attempt, lang])

  const retry = useCallback(() => setAttempt((value) => value + 1), [])

  return { ...state, retry }
}
