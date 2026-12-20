import { Link } from 'react-router-dom'
import { categories, shop } from '../../data/catalogue.js'
import Icon from '../ui/Icon.jsx'
import { useLang, localizedCategory } from '../../context/LanguageContext.jsx'
import styles from './Footer.module.css'

export default function Footer() {
  const { t, lang } = useLang()
  return (
    <footer className={styles.footer}>
      <div className={`shell ${styles.grid}`}>
        <div className={styles.brandCol}>
          <span className={styles.brand}>خيط</span>
          <p className={styles.about}>{t('براند مصري بيعمل هدوم بسيطة بخامات كويسة وسعر عادل. كل قطعة بتتقص وتتخيط في ورش القاهرة، بكميات صغيرة عشان مفيش فايض ولا هدر.')}</p>
          <div className={styles.contact}>
            <Icon name="pin" size={16} />
            {t('القاهرة، مصر')}
          </div>
        </div>

        <div>
          <h4 className={styles.colTitle}>{t('المتجر')}</h4>
          <ul className={styles.list}>
            {categories.map((category) => (
              <li key={category.id}>
                <Link to={`/shop?category=${category.id}`}>{localizedCategory(category, lang).name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className={styles.colTitle}>{t('المساعدة')}</h4>
          <ul className={styles.list}>
            <li>
              <Link to="/shop">{t('دليل المقاسات')}</Link>
            </li>
            <li>
              <Link to="/shop">{t('الشحن والاسترجاع')}</Link>
            </li>
            <li>
              <Link to="/cart">{t('سلة الشراء')}</Link>
            </li>
            <li>
              <a href={`mailto:${shop.email}`}>{shop.email}</a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className={styles.colTitle}>{t('الدفع والتوصيل')}</h4>
          <ul className={styles.list}>
            <li>{t('دفع عند الاستلام')}</li>
            <li>{t('فيزا / ماستركارد')}</li>
            <li>{t('إنستاباي')}</li>
            <li>{t('توصيل')} <span dir="ltr">2–4</span> {t('أيام عمل')}</li>
          </ul>
        </div>
      </div>

      <div className={`shell ${styles.bottom}`}>
        <span>{t('© 2026 خيط — كل الحقوق محفوظة')}</span>
        <span className={styles.note}>{t('مشروع بورتفوليو: الدفع والتوصيل وهميين، مفيش طلبات حقيقية.')}</span>
      </div>
    </footer>
  )
}
