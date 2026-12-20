import { Link } from 'react-router-dom'
import { categories } from '../../data/catalogue.js'
import { formatPrice } from '../../lib/format.js'
import { useCart } from '../../context/CartContext.jsx'
import QuantityStepper from '../ui/QuantityStepper.jsx'
import Icon from '../ui/Icon.jsx'
import { useLang, localizedCategory, localizedProduct } from '../../context/LanguageContext.jsx'
import styles from './CartLine.module.css'

export default function CartLine({ item }) {
  const { t, lang } = useLang()
  const { setQty, setSize, removeItem } = useCart()
  const { product, qty, size } = item
  const shown = localizedProduct(product, lang)
  const category = categories.find((entry) => entry.id === product.category)
  const categoryName = category ? localizedCategory(category, lang).name : shown.name

  return (
    <div className={styles.line}>
      <Link to={`/product/${product.slug}`} className={styles.media} tabIndex={-1} aria-hidden="true">
        <img src={product.image} alt="" width="200" height="200" />
      </Link>

      <div className={styles.info}>
        <span className={styles.cat}>{categoryName}</span>
        <h3 className={styles.name}>
          <Link to={`/product/${product.slug}`}>{shown.name}</Link>
        </h3>

        <div className={styles.variant}>
          <span className={styles.variantLabel}>{t('المقاس')}</span>
          <div className={styles.sizes}>
            {product.sizesInStock.map((option) => (
              <button
                key={option}
                type="button"
                className={`${styles.size} ${size === option ? styles.sizeActive : ''}`}
                onClick={() => setSize(product.id, option)}
                aria-pressed={size === option}
                aria-label={t('المقاس {size}', { size: option })}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.actions}>
          <QuantityStepper
            value={qty}
            min={1}
            max={product.stock}
            size="sm"
            onChange={(next) => setQty(product.id, next)}
            label={t('كمية {name}', { name: shown.name })}
          />
          <button type="button" className={styles.remove} onClick={() => removeItem(product.id)}>
            <Icon name="trash" size={15} />
            {t('شيل من السلة')}
          </button>
        </div>
      </div>

      <div className={styles.total}>
        <span className={styles.lineTotal}>{formatPrice(item.lineTotal)}</span>
        <span className={styles.unit}>
          {formatPrice(product.price)} {t('للقطعة')}
        </span>
      </div>
    </div>
  )
}
