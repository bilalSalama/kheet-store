import { SORT_OPTIONS } from '../../data/api.js'
import { categories, countByCategory, products } from '../../data/catalogue.js'
import { formatPrice, piecesLabel } from '../../lib/format.js'
import Icon from '../ui/Icon.jsx'
import { useLang, localizedCategory } from '../../context/LanguageContext.jsx'
import styles from './FilterBar.module.css'

const ceiling = Math.max(...products.map((product) => product.price))

export default function FilterBar({
  search,
  onSearch,
  category,
  onCategory,
  sort,
  onSort,
  maxPrice,
  onMaxPrice,
  resultCount,
  onReset,
}) {
  const { t, lang } = useLang()
  const dirty = search || (category && category !== 'all') || sort !== 'featured' || maxPrice !== ceiling

  return (
    <div className={styles.bar}>
      <div className={styles.top}>
        <div className={styles.search}>
          <Icon name="search" size={17} />
          <label htmlFor="catalogue-search" className="sr-only">
            {t('ابحث في المنتجات')}
          </label>
          <input
            id="catalogue-search"
            type="search"
            value={search}
            onChange={(event) => onSearch(event.target.value)}
            placeholder={t('ابحث بالاسم أو بالخامة…')}
          />
          {search ? (
            <button type="button" onClick={() => onSearch('')} aria-label={t('امسح البحث')} className={styles.clear}>
              <Icon name="close" size={15} />
            </button>
          ) : null}
        </div>

        <div className={styles.sort}>
          <label htmlFor="catalogue-sort" className={styles.sortLabel}>
            {t('الترتيب')}
          </label>
          <div className={styles.selectWrap}>
            <select id="catalogue-sort" value={sort} onChange={(event) => onSort(event.target.value)}>
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {t(option.label)}
                </option>
              ))}
            </select>
            <Icon name="chevronDown" size={16} />
          </div>
        </div>
      </div>

      <div className={styles.filters}>
        <div className={styles.chips} role="group" aria-label={t('الأقسام')}>
          <button
            type="button"
            className={`${styles.chip} ${category === 'all' ? styles.chipActive : ''}`}
            onClick={() => onCategory('all')}
            aria-pressed={category === 'all'}
          >
            {t('الكل')}
            <span className={styles.chipCount}>{products.length}</span>
          </button>
          {categories.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`${styles.chip} ${category === item.id ? styles.chipActive : ''}`}
              onClick={() => onCategory(item.id)}
              aria-pressed={category === item.id}
            >
              {localizedCategory(item, lang).name}
              <span className={styles.chipCount}>{countByCategory(item.id)}</span>
            </button>
          ))}
        </div>

        <div className={styles.price}>
          <label htmlFor="catalogue-price" className={styles.priceLabel}>
            {t('أقصى سعر:')} <strong>{formatPrice(maxPrice)}</strong>
          </label>
          <input
            id="catalogue-price"
            type="range"
            min="400"
            max={ceiling}
            step="50"
            value={maxPrice}
            onChange={(event) => onMaxPrice(Number(event.target.value))}
          />
        </div>
      </div>

      <div className={styles.meta}>
        <span>{resultCount === 0 ? t('مفيش نتايج') : lang === 'ar' ? `${piecesLabel(resultCount)} متاحة` : piecesLabel(resultCount)}</span>
        {dirty ? (
          <button type="button" onClick={onReset} className={styles.reset}>
            امسح الفلاتر
          </button>
        ) : null}
      </div>
    </div>
  )
}
