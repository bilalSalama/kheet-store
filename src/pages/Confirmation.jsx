import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getOrder } from '../lib/orders.js'
import { formatDate, formatPrice } from '../lib/format.js'
import Button from '../components/ui/Button.jsx'
import Icon from '../components/ui/Icon.jsx'
import { EmptyState } from '../components/ui/StateBlock.jsx'
import { useLang } from '../context/LanguageContext.jsx'
import styles from './Confirmation.module.css'

export default function Confirmation() {
  const { t } = useLang()
  const { id } = useParams()
  const order = useMemo(() => getOrder(id), [id])

  if (!order) {
    return (
      <div className="shell" style={{ paddingBlock: '50px' }}>
        <EmptyState
          title={t('مش لاقيين الطلب ده')}
          description={t('الطلبات بتتحفظ على الجهاز اللي اتعمل عليه الطلب. لو مسحت بيانات المتصفح، الطلب مش هيتلاقى.')}
          action={<Button to="/shop">{t('ارجع للمتجر')}</Button>}
        />
      </div>
    )
  }

  const paymentLabel = order.customer.payment === 'cod' ? 'دفع عند الاستلام' : 'تحويل / إنستاباي'

  return (
    <div className="shell">
      <div className={styles.wrap}>
        <div className={styles.hero}>
          <span className={styles.mark} aria-hidden="true">
            <Icon name="check" size={26} />
          </span>
          <span className="kicker">{t('تم الطلب')}</span>
          <h1 className={styles.title}>وصلنا طلبك، {order.customer.fullName.split(' ')[0]}.</h1>
          <p className={styles.text}>
            ده ملخص الطلب. في النسخة الحقيقية كنت هتستلم إيميل تأكيد على {order.customer.email}، ومندوب بيتصل
            قبل التوصيل.
          </p>
        </div>

        <div className={styles.ticket}>
          <div className={styles.ticketHead}>
            <div>
              <span className={styles.ticketLabel}>{t('رقم الطلب')}</span>
              <strong className={styles.number}>{order.number}</strong>
            </div>
            <div className={styles.ticketMeta}>
              <span>{formatDate(order.createdAt)}</span>
              <span className={styles.dot}>·</span>
              <span>{paymentLabel}</span>
            </div>
          </div>

          <ul className={styles.items}>
            {order.items.map((item) => (
              <li key={`${item.id}-${item.size}`} className={styles.item}>
                <img src={item.image} alt="" width="64" height="64" />
                <div className={styles.itemInfo}>
                  <span className={styles.itemName}>{item.name}</span>
                  <span className={styles.itemMeta}>
                    {item.size ? `مقاس ${item.size} · ` : ''}
                    {item.qty} × {formatPrice(item.price)}
                  </span>
                </div>
                <span className={styles.itemTotal}>{formatPrice(item.price * item.qty)}</span>
              </li>
            ))}
          </ul>

          <dl className={styles.totals}>
            <div>
              <dt>{t('المجموع الفرعي')}</dt>
              <dd>{formatPrice(order.totals.subtotal)}</dd>
            </div>
            {order.totals.discount > 0 ? (
              <div>
                <dt>خصم {order.totals.promo}</dt>
                <dd>− {formatPrice(order.totals.discount)}</dd>
              </div>
            ) : null}
            <div>
              <dt>{t('الشحن')}</dt>
              <dd>{order.totals.shipping === 0 ? 'مجاني' : formatPrice(order.totals.shipping)}</dd>
            </div>
            <div className={styles.grand}>
              <dt>{t('الإجمالي')}</dt>
              <dd>{formatPrice(order.totals.total)}</dd>
            </div>
          </dl>

          <div className={styles.delivery}>
            <div>
              <span className={styles.ticketLabel}>{t('التوصيل المتوقع')}</span>
              <strong>{formatDate(order.estimatedDelivery)}</strong>
            </div>
            <div>
              <span className={styles.ticketLabel}>{t('العنوان')}</span>
              <span className={styles.address}>
                {order.customer.address} — {order.customer.governorate}
              </span>
            </div>
            <div>
              <span className={styles.ticketLabel}>{t('الموبايل')}</span>
              <span className={styles.address}>{order.customer.phone}</span>
            </div>
          </div>
        </div>

        <div className={styles.actions}>
          <Button to="/shop" size="lg">
            {t('كمّل تسوق')}
            <Icon name="arrowLeft" size={16} />
          </Button>
          <Link to="/" className={styles.link}>
            {t('ارجع للرئيسية')}
          </Link>
        </div>
      </div>
    </div>
  )
}
