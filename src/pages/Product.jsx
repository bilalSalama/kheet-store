import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getCategoryName, getRelatedProducts, products } from '../data/catalogue.js'
import { useProduct } from '../hooks/useProduct.js'
import { useCart } from '../context/CartContext.jsx'
import { useToast } from '../context/ToastContext.jsx'
import { formatPrice } from '../lib/format.js'
import Button from '../components/ui/Button.jsx'
import Icon from '../components/ui/Icon.jsx'
import Price from '../components/ui/Price.jsx'
import Rating from '../components/ui/Rating.jsx'
import QuantityStepper from '../components/ui/QuantityStepper.jsx'
import ProductGrid from '../components/product/ProductGrid.jsx'
import { EmptyState, ErrorState } from '../components/ui/StateBlock.jsx'
import { LineSkeleton } from '../components/ui/Skeleton.jsx'
import { useLang, localizedCategory, localizedProduct, colorName } from '../context/LanguageContext.jsx'
import styles from './Product.module.css'

/** بيرجّع صورة منتج تاني بنفس اللون لو موجودة — عشان اختيار اللون يغيّر الصورة */
function imageForColor(product, hex) {
  if (product.colors[0]?.hex === hex) return product.image
  const twin = products.find(
    (item) => item.id !== product.id && item.category === product.category && item.colors[0]?.hex === hex,
  )
  return twin?.image ?? product.image
}

export default function Product() {
  const { t, lang, isAr } = useLang()
  const { slug } = useParams()
  const { status, product, retry } = useProduct(slug)
  const { addItem } = useCart()
  const { show } = useToast()

  const [size, setSize] = useState(null)
  const [color, setColor] = useState(null)
  const [qty, setQty] = useState(1)

  const activeColor = color ?? product?.colors[0]?.hex ?? null
  const activeSize = size ?? product?.sizesInStock[0] ?? null
  const image = useMemo(() => (product ? imageForColor(product, activeColor) : null), [product, activeColor])
  const related = useMemo(() => (product ? getRelatedProducts(product, 3) : []), [product])

  if (status === 'loading') {
    return (
      <div className={`shell ${styles.loading}`} aria-busy="true">
        <div className={styles.loadingMedia} />
        <div className={styles.loadingInfo}>
          <LineSkeleton width="30%" />
          <LineSkeleton width="80%" />
          <LineSkeleton width="45%" />
          <LineSkeleton width="100%" />
          <LineSkeleton width="65%" />
        </div>
      </div>
    )
  }

  if (status === 'not-found') {
    return (
      <div className="shell" style={{ paddingBlock: '60px' }}>
        <EmptyState
          title={t('المنتج ده مش موجود')}
          description={t('ممكن يكون اتشال من المجموعة أو الرابط قديم.')}
          action={<Button to="/shop">{t('شوف كل المنتجات')}</Button>}
        />
      </div>
    )
  }

  if (status === 'error' || !product) {
    return (
      <div className="shell" style={{ paddingBlock: '60px' }}>
        <ErrorState title={t('مش قادرين نحمّل المنتج')} onRetry={retry} />
      </div>
    )
  }

  function handleAdd() {
    addItem(product.id, qty, activeSize)
    show(t('أضفناه للسلة: {name}', { name: product.name }))
  }

  return (
    <div className="shell">
      <nav className={styles.crumbs} aria-label={t('مسار التصفح')}>
        <Link to="/">{t('الرئيسية')}</Link>
        <span>/</span>
        <Link to={`/shop?category=${product.category}`}>{localizedCategory({ id: product.category, name: getCategoryName(product.category) }, lang).name}</Link>
        <span>/</span>
        <span className={styles.current}>{product.name}</span>
      </nav>

      <div className={styles.layout}>
        <div className={styles.gallery}>
          <div className={styles.mainImage}>
            <img src={image} alt={`${product.name} — ${colorName(product.colors.find((c) => c.hex === activeColor)?.name ?? '', lang)}`} width="800" height="800" />
            {product.badge ? <span className={styles.badge}>{product.badge}</span> : null}
          </div>
          {product.colors.length > 1 ? (
          <div className={styles.thumbs}>
            {product.colors.map((option) => (
              <button
                key={option.hex}
                type="button"
                className={`${styles.thumb} ${activeColor === option.hex ? styles.thumbActive : ''}`}
                onClick={() => setColor(option.hex)}
                aria-pressed={activeColor === option.hex}
                aria-label={t('لون {name}', { name: colorName(option.name, lang) })}
              >
                <img src={imageForColor(product, option.hex)} alt="" width="120" height="120" />
              </button>
            ))}
          </div>
          ) : null}
        </div>

        <div className={styles.info}>
          <span className="kicker">{localizedCategory({ id: product.category, name: getCategoryName(product.category) }, lang).name}</span>
          <h1 className={styles.title}>{product.name}</h1>
          <div className={styles.ratingRow}>
            <Rating value={product.rating} count={product.reviews} />
            <span className={styles.stock}>
              {product.stock > 6 ? t('متوفر') : t('آخر {count} قطع', { count: product.stock })}
            </span>
          </div>

          <div className={styles.priceRow}>
            <Price price={product.price} oldPrice={product.oldPrice} size="lg" />
          </div>

          <p className={styles.description}>{product.description}</p>

          <div className={styles.option}>
            <div className={styles.optionHead}>
              <span className={styles.optionLabel}>{t('اللون')}</span>
              <span className={styles.optionValue}>
                {colorName(product.colors.find((option) => option.hex === activeColor)?.name, lang)}
              </span>
            </div>
            <div className={styles.colors}>
              {product.colors.map((option) => (
                <button
                  key={option.hex}
                  type="button"
                  className={`${styles.color} ${activeColor === option.hex ? styles.colorActive : ''}`}
                  style={{ background: option.hex }}
                  onClick={() => setColor(option.hex)}
                  aria-pressed={activeColor === option.hex}
                  aria-label={colorName(option.name, lang)}
                />
              ))}
            </div>
          </div>

          <div className={styles.option}>
            <div className={styles.optionHead}>
              <span className={styles.optionLabel}>{t('المقاس')}</span>
              <span className={styles.optionValue}>{t('دليل المقاسات: قصّة عادية')}</span>
            </div>
            <div className={styles.sizes}>
              {['S', 'M', 'L', 'XL', 'XXL'].map((option) => {
                const available = product.sizesInStock.includes(option)
                return (
                  <button
                    key={option}
                    type="button"
                    className={`${styles.size} ${activeSize === option ? styles.sizeActive : ''}`}
                    onClick={() => setSize(option)}
                    disabled={!available}
                    aria-pressed={activeSize === option}
                  >
                    {option}
                  </button>
                )
              })}
            </div>
          </div>

          <div className={styles.buy}>
            <QuantityStepper value={qty} max={product.stock} onChange={setQty} label={t('الكمية')} />
            <Button size="lg" onClick={handleAdd} className={styles.addBtn}>
              <Icon name="cart" size={18} />
              {t('أضف للسلة — {price}', { price: formatPrice(product.price * qty) })}
            </Button>
          </div>

          <ul className={styles.notes}>
            <li>
              <Icon name="truck" size={17} />
              {isAr ? (
                <>يوصل في <span dir="ltr">2–4</span> أيام عمل، والشحن مجاني فوق 1,200 ج.م.</>
              ) : (
                t('يوصل في {days} أيام عمل، والشحن مجاني فوق 1,200 ج.م.', { days: '2–4' })
              )}
            </li>
            <li>
              <Icon name="return" size={17} />
              {t('استرجاع أو تبديل خلال 14 يوم بشرط إن القطعة متلبستش.')}
            </li>
            <li>
              <Icon name="shield" size={17} />
              {product.specs['العناية'] ?? product.specs.Care ?? t('غسيل على 30 درجة')}
            </li>
          </ul>

          <div className={styles.specs}>
            <h2 className={styles.specsTitle}>{t('المواصفات')}</h2>
            <dl>
              {Object.entries(product.specs).map(([key, value]) => (
                <div key={key} className={styles.specRow}>
                  <dt>{key}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      <section className={styles.related}>
        <header className={styles.relatedHead}>
          <h2 className={styles.relatedTitle}>{t('ممكن يعجبك كمان')}</h2>
          <Link to={`/shop?category=${product.category}`} className={styles.relatedLink}>
            {t('كل {category}', { category: localizedCategory({ id: product.category, name: getCategoryName(product.category) }, lang).name })}<
Icon name="arrowLeft" size={15} />
          </Link>
        </header>
        <ProductGrid products={related.map((item) => localizedProduct(item, lang))} />
      </section>
    </div>
  )
}
