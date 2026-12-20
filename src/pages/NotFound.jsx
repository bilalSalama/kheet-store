import Button from '../components/ui/Button.jsx'
import { useLang } from '../context/LanguageContext.jsx'
import styles from './NotFound.module.css'

export default function NotFound() {
  const { t } = useLang()
  return (
    <div className={`shell ${styles.wrap}`}>
      <span className={styles.code}>404</span>
      <h1 className={styles.title}>{t('الصفحة دي مش موجودة')}</h1>
      <p className={styles.text}>
        {t('يمكن الرابط اتغيّر أو الصفحة اتشالت. متقلقش، المجموعة كلها لسه موجودة.')}
      </p>
      <Button to="/shop" size="lg">
        {t('شوف كل المنتجات')}
      </Button>
    </div>
  )
}
