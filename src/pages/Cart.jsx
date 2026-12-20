import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { piecesLabel } from '../lib/format.js'
import CartLine from '../components/cart/CartLine.jsx'
import OrderSummary from '../components/cart/OrderSummary.jsx'
import Button from '../components/ui/Button.jsx'
import { EmptyState } from '../components/ui/StateBlock.jsx'
import Icon from '../components/ui/Icon.jsx'
import { useLang } from '../context/LanguageContext.jsx'
import styles from './Cart.module.css'

export default function Cart() {
  const { t } = useLang()
  const { items, count } = useCart()

  return (
    <div className="shell">
      <header className={styles.head}>
        <span className="kicker">{t('الخطوة 1 من 2')}</span>
        <h1 className={styles.title}>{t('السلة')}</h1>
        <p className={styles.text}>
          {count > 0 ? t('{count} في السلة — الأسعار شاملة الضريبة.', { count: piecesLabel(count) }) : t('لسه محتاج تضيف حاجة قبل ما تكمل.')}
        </p>
      </header>

      {items.length === 0 ? (
        <EmptyState
          title={t('السلة فاضية')}
          description={t('لسه مفيش حاجة في السلة. ابدأ من المجموعة واختار اللي يناسبك.')}
          action={
            <Button to="/shop">
              {t('اتفرج على المجموعة')}
              <Icon name="arrowLeft" size={16} />
            </Button>
          }
        />
      ) : (
        <div className={styles.layout}>
          <div>
            <div className={styles.lines}>
              {items.map((item) => (
                <CartLine key={item.id} item={item} />
              ))}
            </div>
            <Link to="/shop" className={styles.continue}>
              <Icon name="arrowRight" size={15} />
              {t('أكمل التسوق')}
            </Link>
          </div>

          <OrderSummary />
        </div>
      )}
    </div>
  )
}
