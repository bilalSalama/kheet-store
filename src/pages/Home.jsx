import { Link } from 'react-router-dom'
import { categories, countByCategory, products, shop } from '../data/catalogue.js'
import { formatPrice } from '../lib/format.js'
import Button from '../components/ui/Button.jsx'
import Icon from '../components/ui/Icon.jsx'
import Price from '../components/ui/Price.jsx'
import ProductGrid from '../components/product/ProductGrid.jsx'
import { useLang, localizedCategory, localizedProduct } from '../context/LanguageContext.jsx'
import styles from './Home.module.css'

const featured = [...products]
  .sort((a, b) => Number(Boolean(b.badge)) - Number(Boolean(a.badge)) || b.rating - a.rating)
  .slice(0, 6)

const heroProduct = products.find((product) => product.id === 'tee-black') ?? products[0]

const materials = [
  {
    title: 'قطن عضوي بوزن محسوب',
    text: '180 جرام للتيشيرت و400 للهودي — أوزان بتفرق في الإحساس وفي عمر القطعة.',
  },
  {
    title: 'كتان بيتنفّس',
    text: 'قمصان كتان 100% بتتبرّد في الصيف وتدفّي في الشتا، وبتتحسن مع الغسيل.',
  },
  {
    title: 'كميات صغيرة',
    text: 'بنعمل كل مقاس بكمية محدودة، عشان مفيش فايض ولا مخزون بيتباع في التخفيضات.',
  },
]

export default function Home() {
  const { t, lang, isAr } = useLang()
  return (
    <>
      <section className={styles.hero}>
        <div className={`shell ${styles.heroGrid}`}>
          <div className={styles.heroCopy}>
            <span className="kicker">{t('مجموعة الشتاء 2026')}</span>
            <h1 className={styles.heroTitle}>
              {t('هدوم بسيطة،')}
              <br />
              <span className={styles.heroAccent}>{t('خامات تعيش معاك.')}</span>
            </h1>
            <p className={styles.heroText}>
              {t('قطن عضوي وكتان طبيعي، قصّات مريحة تنفع كل يوم، ومقاسات من S لـ XXL. مفيش رسومات كبيرة ولا موضة تخلص بعد شهر.')}
            </p>

            <div className={styles.heroActions}>
              <Button to="/shop" size="lg">
                {t('اتفرج على المجموعة')}
                <Icon name="arrowLeft" size={17} />
              </Button>
              <Button to="/shop?category=accessories" variant="outline" size="lg">
                {t('الإكسسوارات')}
              </Button>
            </div>

            <dl className={styles.stats}>
              <div className={styles.stat}>
                <dt>{products.length}</dt>
                <dd>{t('قطعة في المجموعة')}</dd>
              </div>
              <div className={styles.stat}>
                <dt>4.7</dt>
                <dd>{t('متوسط التقييم من 5')}</dd>
              </div>
              <div className={styles.stat}>
                <dt dir="ltr">2–4</dt>
                <dd>{t('أيام توصيل')}</dd>
              </div>
            </dl>
          </div>

          <div className={styles.heroArt}>
            <div className={styles.artPanel}>
              <div className={styles.artFrame}>
                <img src={heroProduct.image} alt={localizedProduct(heroProduct, lang).name} width="800" height="800" />
              </div>
              <div className={styles.artCaption}>
                <span className={styles.artName}>{localizedProduct(heroProduct, lang).name}</span>
                <Price price={heroProduct.price} oldPrice={heroProduct.oldPrice} size="sm" light />
              </div>
            </div>
            <div className={styles.sticker}>
              <span className={styles.stickerBig}>15%</span>
              <span className={styles.stickerSmall}>
                {t('خصم على أول طلب')}
                <br />
                {t('بكود {code}', { code: shop.promoCode })}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.index}>
        <div className="shell">
          <header className={styles.sectionHead}>
            <span className={styles.sectionNo}>01</span>
            <h2 className={styles.sectionTitle}>{t('الأقسام')}</h2>
            <Link to="/shop" className={styles.sectionLink}>
              {t('كل المنتجات')}
              <Icon name="arrowLeft" size={15} />
            </Link>
          </header>

          <ul className={styles.catList}>
            {categories.map((category, index) => (
              <li key={category.id}>
                <Link to={`/shop?category=${category.id}`} className={styles.catRow}>
                  <span className={styles.catNo}>{String(index + 1).padStart(2, '0')}</span>
                  <span className={styles.catName}>{localizedCategory(category, lang).name}</span>
                  <span className={styles.catLatin}>{category.latin}</span>
                  <span className={styles.catCount}>{t('{count} قطعة', { count: countByCategory(category.id) })}</span>
                  <Icon name="arrowLeft" size={17} className={styles.catArrow} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.products}>
        <div className="shell">
          <header className={styles.sectionHead}>
            <span className={styles.sectionNo}>02</span>
            <h2 className={styles.sectionTitle}>{t('مختارات من المجموعة')}</h2>
            <Link to="/shop" className={styles.sectionLink}>
              {t('شوف الـ{count}', { count: products.length })}
              <Icon name="arrowLeft" size={15} />
            </Link>
          </header>
          <ProductGrid products={featured.map((item) => localizedProduct(item, lang))} />
        </div>
      </section>

      <section className={styles.materials}>
        <div className={`shell ${styles.materialsGrid}`}>
          <div>
            <span className={styles.materialsKicker}>{t('الخامة')}</span>
            <h2 className={styles.materialsTitle}>
              {t('بنختار القماش')}
              <br />
              {t('قبل الرسمة.')}
            </h2>
            <p className={styles.materialsText}>
              {t('كل قطعة بتمر على ثلاث مراحل: اختيار القماش، تجربة القصّة على ناس حقيقية، وبعدين الخياطة. لو القماش مش عاجبنا، القطعة مش بتتنفّذ.')}
            </p>
          </div>
          <ol className={styles.materialsList}>
            {materials.map((item, index) => (
              <li key={item.title} className={styles.materialItem}>
                <span className={styles.materialNo}>{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className={styles.materialTitle}>{t(item.title)}</h3>
                  <p className={styles.materialText}>{t(item.text)}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={styles.promoBand}>
        <div className={`shell ${styles.promoInner}`}>
          <div>
            <h2 className={styles.promoTitle}>{t('أول طلب ليك؟')}</h2>
            <p className={styles.promoText}>
              {t('استخدم كود {code} وخد خصم {percent}% على أي قطعة، والشحن مجاني فوق {amount}.', { code: shop.promoCode, percent: shop.promoPercent, amount: formatPrice(shop.freeShippingThreshold) })}
            </p>
          </div>
          <Button to="/shop" variant="clay" size="lg">
            {t('ابدأ التسوق')}
            <Icon name="arrowLeft" size={17} />
          </Button>
        </div>
      </section>

      <section className={styles.trust}>
        <div className={`shell ${styles.trustGrid}`}>
          <div className={styles.trustItem}>
            <Icon name="truck" size={22} />
            <div>
              <strong>
                {isAr ? (
                  <>توصيل <span dir="ltr">2–4</span> أيام</>
                ) : (
                  t('توصيل {days} أيام', { days: '2–4' })
                )}
              </strong>
              <span>{t('لكل محافظات مصر')}</span>
            </div>
          </div>
          <div className={styles.trustItem}>
            <Icon name="return" size={22} />
            <div>
              <strong>{t('استرجاع 14 يوم')}</strong>
              <span>{t('من غير أسئلة')}</span>
            </div>
          </div>
          <div className={styles.trustItem}>
            <Icon name="shield" size={22} />
            <div>
              <strong>{t('خامات مضمونة')}</strong>
              <span>{t('قطن وكتان طبيعي')}</span>
            </div>
          </div>
          <div className={styles.trustItem}>
            <Icon name="cash" size={22} />
            <div>
              <strong>{t('دفع عند الاستلام')}</strong>
              <span>{t('أو فيزا وإنستاباي')}</span>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
