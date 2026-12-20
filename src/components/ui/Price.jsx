import { discountPercent, formatPrice } from '../../lib/format.js'
import styles from './primitives.module.css'

export default function Price({ price, oldPrice, size = 'md', light = false }) {
  const off = discountPercent(price, oldPrice)
  const sizeClass = size === 'sm' ? styles.pSm : size === 'lg' ? styles.pLg : styles.pMd
  return (
    <span className={`${styles.price} ${sizeClass} ${light ? styles.priceLight : ''}`}>
      <span className={styles.now}>{formatPrice(price)}</span>
      {oldPrice ? <s className={styles.was}>{formatPrice(oldPrice)}</s> : null}
      {off ? <span className={styles.save}>−{off}%</span> : null}
    </span>
  )
}
