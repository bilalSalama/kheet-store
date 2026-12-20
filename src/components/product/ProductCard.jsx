import { Link } from 'react-router-dom'
import { getCategoryName } from '../../data/catalogue.js'
import { discountPercent } from '../../lib/format.js'
import { useCart } from '../../context/CartContext.jsx'
import { useToast } from '../../context/ToastContext.jsx'
import Price from '../ui/Price.jsx'
import { useLang, localizedCategory } from '../../context/LanguageContext.jsx'
import styles from './ProductCard.module.css'

export default function ProductCard({ product }) {
  const { t, lang } = useLang()
  const { addItem } = useCart()
  const { show } = useToast()
  const off = discountPercent(product.price, product.oldPrice)

  function handleAdd() {
    addItem(product.id, 1, product.sizesInStock[0] ?? null)
    show(t('أضفناه للسلة: {name}', { name: product.name }))
  }

  return (
    <article className={styles.card}>
      <Link to={`/product/${product.slug}`} className={styles.media} tabIndex={-1} aria-hidden="true">
        <img src={product.image} alt="" width="800" height="800" loading="lazy" />
        {product.badge ? <span className={styles.badge}>{t(product.badge)}</span> : null}
        {off ? <span className={styles.sale}>−{off}%</span> : null}
      </Link>

      <div className={styles.body}>
        <span className={styles.cat}>{localizedCategory({ id: product.category, name: getCategoryName(product.category) }, lang).name}</span>
        <h3 className={styles.name}>
          <Link to={`/product/${product.slug}`}>{product.name}</Link>
        </h3>
        <div className={styles.row}>
          <Price price={product.price} oldPrice={product.oldPrice} size="sm" />
          <span className={styles.dots} aria-hidden="true">
            {product.colors.slice(0, 3).map((color) => (
              <span key={color.hex} className={styles.dot} style={{ background: color.hex }} />
            ))}
          </span>
        </div>
        <button type="button" className={styles.add} onClick={handleAdd}>
          {t('أضف للسلة')}
        </button>
      </div>
    </article>
  )
}
