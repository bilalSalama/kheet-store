import { useState } from 'react'
import { Link } from 'react-router-dom'
import { shop } from '../../data/catalogue.js'
import { formatPrice } from '../../lib/format.js'
import { useCart } from '../../context/CartContext.jsx'
import { useToast } from '../../context/ToastContext.jsx'
import Button from '../ui/Button.jsx'
import Icon from '../ui/Icon.jsx'
import { useLang } from '../../context/LanguageContext.jsx'
import styles from './OrderSummary.module.css'

export default function OrderSummary({ showPromo = true, cta, note }) {
  const { t } = useLang()
  const { subtotal, discount, shipping, total, promo, applyPromo, removePromo, remainingForFreeShipping } =
    useCart()
  const { show } = useToast()
  const [code, setCode] = useState('')
  const [error, setError] = useState('')

  function handlePromo(event) {
    event.preventDefault()
    const clean = code.trim().toUpperCase()
    if (!clean) return
    if (clean === shop.promoCode) {
      applyPromo(clean)
      setError('')
      setCode('')
      show('اتطبّق كود الخصم')
    } else {
      setError('الكود مش صح أو انتهت صلاحيته')
    }
  }

  return (
    <aside className={styles.summary} aria-label={t('ملخص الطلب')}>
      <div className={styles.head}>
        <h2 className={styles.title}>{t('ملخص الطلب')}</h2>
        <span className={styles.stamp}>KHEET</span>
      </div>

      {showPromo ? (
        <div className={styles.promoBlock}>
          {promo ? (
            <div className={styles.promoApplied}>
              <span>
                {t('{code} شغّال — خصم {percent}%', { code: promo.code, percent: promo.percent })}
              </span>
              <button type="button" onClick={removePromo} className={styles.promoRemove}>
                {t('شيله')}
              </button>
            </div>
          ) : (
            <form onSubmit={handlePromo} className={styles.promo}>
              <label htmlFor="promo" className="sr-only">
                {t('كود الخصم')}
              </label>
              <input
                id="promo"
                value={code}
                onChange={(event) => {
                  setCode(event.target.value)
                  setError('')
                }}
                placeholder={t('كود الخصم')}
                aria-invalid={error ? 'true' : undefined}
                aria-describedby={error ? 'promo-error' : undefined}
              />
              <button type="submit">{t('تطبيق')}</button>
            </form>
          )}
          {error ? (
            <p id="promo-error" className={styles.promoError}>
              {error}
            </p>
          ) : null}
        </div>
      ) : null}

      <dl className={styles.rows}>
        <div className={styles.row}>
          <dt>{t('المجموع الفرعي')}</dt>
          <dd>{formatPrice(subtotal)}</dd>
        </div>
        {discount > 0 ? (
          <div className={`${styles.row} ${styles.discount}`}>
            <dt>{t('خصم {code}', { code: promo?.code })}</dt>
            <dd>− {formatPrice(discount)}</dd>
          </div>
        ) : null}
        <div className={styles.row}>
          <dt>{t('الشحن')}</dt>
          <dd>{shipping === 0 ? <span className={styles.free}>{t('مجاني')}</span> : formatPrice(shipping)}</dd>
        </div>
        <div className={`${styles.row} ${styles.totalRow}`}>
          <dt>{t('الإجمالي')}</dt>
          <dd>{formatPrice(total)}</dd>
        </div>
      </dl>

      {remainingForFreeShipping > 0 ? (
        <p className={styles.hint}>
          {t('باقي {amount} وتاخد شحن مجاني.', { amount: formatPrice(remainingForFreeShipping) })}
        </p>
      ) : (
        <p className={styles.hint}>
          <Icon name="check" size={14} /> {t('الشحن مجاني على الطلب ده.')}
        </p>
      )}

      {cta ?? (
        <Button to="/checkout" variant="solid" full size="lg" className={styles.cta}>
          {t('كمّل الطلب')}
        </Button>
      )}

      <p className={styles.note}>{note ?? t('الأسعار شاملة الضريبة. الدفع عند الاستلام متاح.')}</p>

      <Link to="/shop" className={styles.continue}>
        <Icon name="arrowRight" size={15} />
        {t('أكمل التسوق')}
      </Link>
    </aside>
  )
}
