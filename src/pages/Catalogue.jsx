import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { PRICE_CEILING } from '../data/api.js'
import { categoryById, products } from '../data/catalogue.js'
import { useProducts } from '../hooks/useProducts.js'
import { useDebounce } from '../hooks/useDebounce.js'
import FilterBar from '../components/product/FilterBar.jsx'
import ProductGrid from '../components/product/ProductGrid.jsx'
import Button from '../components/ui/Button.jsx'
import { EmptyState, ErrorState } from '../components/ui/StateBlock.jsx'
import { useLang, localizedCategory } from '../context/LanguageContext.jsx'
import styles from './Catalogue.module.css'

export default function Catalogue() {
  const { t, lang } = useLang()
  const [params, setParams] = useSearchParams()
  const search = params.get('q') ?? ''
  const category = params.get('category') ?? 'all'
  const sort = params.get('sort') ?? 'featured'
  const maxPrice = Number(params.get('max') ?? PRICE_CEILING)

  const [term, setTerm] = useState(search)
  const debouncedTerm = useDebounce(term, 260)
  const { status, products: list, retry } = useProducts({ search: debouncedTerm, category, sort, maxPrice })

  /* البحث بيتكتب في الرابط بعد توقف بسيط — فالرابط قابل للمشاركة
     والرجوع بالزرار بيرجّع نفس النتيجة. */
  useEffect(() => {
    if (debouncedTerm === search) return
    const next = new URLSearchParams(params)
    if (debouncedTerm) next.set('q', debouncedTerm)
    else next.delete('q')
    setParams(next, { replace: true })
  }, [debouncedTerm]) // eslint-disable-line react-hooks/exhaustive-deps

  /* لو الرابط اتغيّر من برّه (بحث الهيدر مثلًا) نحدّث الخانة */
  useEffect(() => {
    setTerm(search)
  }, [search])

  function update(key, value) {
    const next = new URLSearchParams(params)
    const isDefault =
      (key === 'category' && value === 'all') ||
      (key === 'sort' && value === 'featured') ||
      (key === 'max' && Number(value) >= PRICE_CEILING)

    if (!value || isDefault) next.delete(key)
    else next.set(key, String(value))
    setParams(next, { replace: true })
  }

  function reset() {
    setTerm('')
    setParams({}, { replace: true })
  }

  const heading = useMemo(() => {
    if (category !== 'all' && categoryById[category]) return localizedCategory(categoryById[category], lang).name
    return t('كل المنتجات')
  }, [category, lang])

  return (
    <div className="shell">
      <header className={styles.head}>
        <span className="kicker">{t('المتجر / {count} قطعة', { count: products.length })}</span>
        <h1 className={styles.title}>{heading}</h1>
        <p className={styles.text}>
          {t('كل قطعة بنعملها بكمية صغيرة. المقاسات اللي مش موجودة بنرجّعها في أول دفعة جديدة.')}
        </p>
      </header>

      <FilterBar
        search={term}
        onSearch={setTerm}
        category={category}
        onCategory={(value) => update('category', value)}
        sort={sort}
        onSort={(value) => update('sort', value)}
        maxPrice={maxPrice}
        onMaxPrice={(value) => update('max', value)}
        resultCount={status === 'ready' ? list.length : 0}
        onReset={reset}
      />

      <section className={styles.results} aria-live="polite" aria-busy={status === 'loading'}>
        {status === 'loading' ? <ProductGrid products={[]} loading skeletonCount={6} /> : null}

        {status === 'error' ? (
          <ErrorState
            title={t('مش قادرين نحمّل المنتجات')}
            description={t('جرّب تاني. لو المشكلة كملت، المشكلة عندنا مش عندك.')}
            onRetry={retry}
          />
        ) : null}

        {status === 'ready' && list.length > 0 ? <ProductGrid products={list} /> : null}

        {status === 'ready' && list.length === 0 ? (
          <EmptyState
            title={t('مفيش نتايج للفلتر ده')}
            description={t('جرّب كلمة أوسع، أو امسح الفلاتر وابدأ من الأول.')}
            action={<Button variant="outline" onClick={reset}>{t('امسح الفلاتر')}</Button>}
          />
        ) : null}
      </section>
    </div>
  )
}
