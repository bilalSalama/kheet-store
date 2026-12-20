import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { categories, countByCategory } from '../../data/catalogue.js'
import { useCart } from '../../context/CartContext.jsx'
import { useLang, localizedCategory } from '../../context/LanguageContext.jsx'
import Icon from '../ui/Icon.jsx'
import styles from './Header.module.css'

const tickerItems = [
  'شحن مجاني على الطلبات فوق 1,200 ج.م',
  'استرجاع خلال 14 يوم',
  'مخيّط في القاهرة',
  'قطن عضوي وكتان طبيعي',
]

export default function Header() {
  const { count } = useCart()
  const { t, toggle, isAr, lang } = useLang()
  const navigate = useNavigate()
  const location = useLocation()
  const onShop = location.pathname === '/shop'
  const activeCategory = new URLSearchParams(location.search).get('category') ?? 'all'
  const [term, setTerm] = useState('')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function onSubmit(event) {
    event.preventDefault()
    const value = term.trim()
    navigate(value ? `/shop?q=${encodeURIComponent(value)}` : '/shop')
  }

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.ticker} aria-hidden="true">
        <div className={styles.tickerTrack}>
          {[0, 1].map((copy) => (
            <div className={styles.tickerGroup} key={copy}>
              {tickerItems.map((item) => (
                <span key={item} className={styles.tickerItem}>
                  {t(item)}
                  <span className={styles.tickerDot}>✳</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className={`shell ${styles.bar}`}>
        <Link to="/" className={`${styles.brand} ${isAr ? '' : styles.brandEn}`} aria-label={t('خيط — الصفحة الرئيسية')}>
          <span className={styles.brandArabic}>خيط</span>
          <span className={styles.brandLatin}>KHEET</span>
        </Link>

        <form className={styles.search} role="search" onSubmit={onSubmit}>
          <label htmlFor="header-search" className="sr-only">
            {t('ابحث في المنتجات')}
          </label>
          <Icon name="search" size={18} />
          <input
            id="header-search"
            type="search"
            value={term}
            onChange={(event) => setTerm(event.target.value)}
            placeholder={t('ابحث عن تيشيرت، هودي، بنطلون…')}
            autoComplete="off"
          />
        </form>

        <div className={styles.actions}>
          <Link to="/shop" className={styles.textLink}>
            {t('المتجر')}
          </Link>
          <button type="button" className={styles.textLink} onClick={toggle}>
            {isAr ? 'English' : 'العربية'}
          </button>
          <Link to="/cart" className={styles.cart} aria-label={t('السلة — {count} قطعة', { count })}>
            <Icon name="cart" size={19} />
            <span className={styles.cartCount}>{count}</span>
          </Link>
        </div>
      </div>

      <nav className={styles.nav} aria-label={t('الأقسام')}>
        <div className={`shell ${styles.navInner}`}>
          <Link
            to="/shop"
            aria-current={onShop && activeCategory === 'all' ? 'page' : undefined}
            className={`${styles.navLink} ${onShop && activeCategory === 'all' ? styles.navActive : ''}`}
          >
            {t('كل المنتجات')}
          </Link>
          {categories.map((category) => {
            const isActive = onShop && activeCategory === category.id
            return (
              <Link
                key={category.id}
                to={`/shop?category=${category.id}`}
                aria-current={isActive ? 'page' : undefined}
                className={`${styles.navLink} ${isActive ? styles.navActive : ''}`}
              >
                {localizedCategory(category, lang).name}
                <span className={styles.navCount}>{countByCategory(category.id)}</span>
              </Link>
            )
          })}
        </div>
      </nav>
    </header>
  )
}
