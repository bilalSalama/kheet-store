import { useLang } from '../../context/LanguageContext.jsx'
import styles from './primitives.module.css'

export default function Rating({ value, count, size = 13 }) {
  const { t } = useLang()
  const rounded = Math.round(value)
  return (
    <span
      className={styles.rating}
      role="img"
      aria-label={t('التقييم {value} من 5', { value })}
    >
      <span className={styles.stars} aria-hidden="true">
        {[1, 2, 3, 4, 5].map((index) => (
          <svg key={index} width={size} height={size} viewBox="0 0 24 24">
            <path
              d="M12 3.6l2.6 5.3 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.7l5.9-.8z"
              fill={index <= rounded ? 'currentColor' : 'none'}
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinejoin="round"
            />
          </svg>
        ))}
      </span>
      <span className={styles.ratingValue} aria-hidden="true">
        {value}
      </span>
      {count ? (
        <span aria-hidden="true" className={styles.ratingValue}>
          · {t('{count} تقييم', { count })}
        </span>
      ) : null}
    </span>
  )
}
