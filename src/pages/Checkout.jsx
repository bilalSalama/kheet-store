import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { createOrder } from '../lib/orders.js'
import { emptyCheckout, governorates, hasErrors, validateCheckout } from '../lib/validation.js'
import { formatPrice } from '../lib/format.js'
import { Input, Select, Textarea } from '../components/ui/Field.jsx'
import Button from '../components/ui/Button.jsx'
import Icon from '../components/ui/Icon.jsx'
import OrderSummary from '../components/cart/OrderSummary.jsx'
import { EmptyState } from '../components/ui/StateBlock.jsx'
import { useLang } from '../context/LanguageContext.jsx'
import styles from './Checkout.module.css'

export default function Checkout() {
  const { t } = useLang()
  const { items, subtotal, discount, shipping, total, promo, clearCart } = useCart()
  const navigate = useNavigate()
  const [values, setValues] = useState(emptyCheckout)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  if (items.length === 0 && !submitting) {
    return (
      <div className="shell" style={{ paddingBlock: '50px' }}>
        <EmptyState
          title={t('مفيش حاجة تتشحن')}
          description={t('السلة فاضية، فمفيش بيانات شحن ناخدها.')}
          action={<Button to="/shop">{t('اتفرج على المجموعة')}</Button>}
        />
      </div>
    )
  }

  function setField(name, value) {
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => {
      if (!current[name]) return current
      const next = { ...current }
      delete next[name]
      return next
    })
  }

  function onSubmit(event) {
    event.preventDefault()
    const found = validateCheckout(values)
    setErrors(found)

    if (hasErrors(found)) {
      const first = document.getElementById(Object.keys(found)[0])
      first?.focus()
      return
    }

    setSubmitting(true)
    const order = createOrder({
      items: items.map((item) => ({
        id: item.product.id,
        name: item.product.name,
        price: item.product.price,
        qty: item.qty,
        size: item.size,
        image: item.product.image,
      })),
      totals: { subtotal, discount, shipping, total, promo: promo?.code ?? null },
      customer: { ...values, phone: values.phone.replace(/[\s-]/g, '') },
    })

    clearCart()
    navigate(`/order/${order.id}`, { replace: true })
  }

  return (
    <div className="shell">
      <header className={styles.head}>
        <span className="kicker">{t('الخطوة 2 من 2')}</span>
        <h1 className={styles.title}>{t('بيانات الشحن')}</h1>
        <p className={styles.text}>
          {t('كل البيانات دي بتتحفظ على جهازك بس في النسخة التجريبية — مفيش سيرفر بيستقبلها.')}
        </p>
      </header>

      <div className={styles.layout}>
        <form id="checkout-form" className={styles.form} onSubmit={onSubmit} noValidate>
          <fieldset className={styles.group}>
            <legend className={styles.legend}>{t('مين هيستلم؟')}</legend>
            <div className={styles.two}>
              <Input
                id="fullName"
                label={t('الاسم الكامل')}
                required
                value={values.fullName}
                onChange={(event) => setField('fullName', event.target.value)}
                error={errors.fullName}
                autoComplete="name"
                placeholder={t('مثال: أحمد محمود')}
              />
              <Input
                id="phone"
                label={t('رقم الموبايل')}
                required
                inputMode="tel"
                value={values.phone}
                onChange={(event) => setField('phone', event.target.value)}
                error={errors.phone}
                hint={t('11 رقم يبدأ بـ 010 أو 011 أو 012 أو 015')}
                autoComplete="tel"
                placeholder="01xxxxxxxxx"
              />
            </div>
            <Input
              id="email"
              label={t('الإيميل')}
              type="email"
              required
              value={values.email}
              onChange={(event) => setField('email', event.target.value)}
              error={errors.email}
              hint={t('هنبعت عليه تأكيد الطلب')}
              autoComplete="email"
              placeholder="you@example.com"
            />
          </fieldset>

          <fieldset className={styles.group}>
            <legend className={styles.legend}>{t('العنوان')}</legend>
            <Select
              id="governorate"
              label={t('المحافظة')}
              required
              value={values.governorate}
              onChange={(event) => setField('governorate', event.target.value)}
              error={errors.governorate}
            >
              <option value="">{t('اختار المحافظة')}</option>
              {governorates.map((governorate) => (
                <option key={governorate} value={governorate}>
                  {t(governorate)}
                </option>
              ))}
            </Select>
            <Textarea
              id="address"
              label={t('العنوان بالتفصيل')}
              required
              value={values.address}
              onChange={(event) => setField('address', event.target.value)}
              error={errors.address}
              hint={t('الشارع، رقم العمارة، الدور، وأي علامة مميزة')}
              autoComplete="street-address"
              placeholder={t('مثال: 15 شارع الجيش، عمارة 3، الدور الرابع، المعادي')}
            />
            <Textarea
              id="notes"
              label={t('ملاحظات للتوصيل (اختياري)')}
              value={values.notes}
              onChange={(event) => setField('notes', event.target.value)}
              error={errors.notes}
              hint={`${values.notes.length}/300`}
              maxLength={320}
            />
          </fieldset>

          <fieldset className={styles.group}>
            <legend className={styles.legend}>{t('الدفع')}</legend>
            <div className={styles.payments}>
              <label className={`${styles.payment} ${values.payment === 'cod' ? styles.paymentActive : ''}`}>
                <input
                  type="radio"
                  name="payment"
                  value="cod"
                  checked={values.payment === 'cod'}
                  onChange={() => setField('payment', 'cod')}
                />
                <Icon name="cash" size={20} />
                <span>
                  <strong>{t('دفع عند الاستلام')}</strong>
                  <small>{t('تدفع للمندوب لما يوصلك')}</small>
                </span>
              </label>
              <label className={`${styles.payment} ${values.payment === 'transfer' ? styles.paymentActive : ''}`}>
                <input
                  type="radio"
                  name="payment"
                  value="transfer"
                  checked={values.payment === 'transfer'}
                  onChange={() => setField('payment', 'transfer')}
                />
                <Icon name="card" size={20} />
                <span>
                  <strong>{t('تحويل / إنستاباي')}</strong>
                  <small>{t('هنبعتلك رقم التحويل على الإيميل')}</small>
                </span>
              </label>
            </div>
            {errors.payment ? <p className={styles.paymentError}>{errors.payment}</p> : null}
          </fieldset>

          <div className={styles.footNote}>
            <Icon name="shield" size={16} />
            {t('بياناتك بتتحفظ محليًا في المتصفح بس، ومش بتتبعت لأي سيرفر في النسخة دي.')}
          </div>

          <Button type="submit" size="lg" full disabled={submitting} className={styles.submit}>
            {submitting ? t('جاري تأكيد الطلب…') : t('أكّد الطلب — {price}', { price: formatPrice(total) })}
          </Button>
        </form>

        <div>
          <OrderSummary
            showPromo
            note={t('الأسعار شاملة الضريبة. هيتواصل معاك المندوب قبل التوصيل.')}
            cta={
              <Button type="submit" form="checkout-form" size="lg" full disabled={submitting}>
                {t('أكّد الطلب')}
              </Button>
            }
          />
          <Link to="/cart" className={styles.back}>
            <Icon name="arrowRight" size={15} />
            {t('ارجع للسلة')}
          </Link>
        </div>
      </div>
    </div>
  )
}
