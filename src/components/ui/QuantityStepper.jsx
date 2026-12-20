import Icon from './Icon.jsx'
import { useLang } from '../../context/LanguageContext.jsx'
import styles from './primitives.module.css'

export default function QuantityStepper({ value, onChange, min = 1, max = 99, label = 'الكمية', size = 'md' }) {
  const { t } = useLang()
  return (
    <div className={`${styles.stepper} ${size === 'sm' ? styles.stepperSm : ''}`} role="group" aria-label={label}>
      <button
        type="button"
        className={styles.stepperBtn}
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label={t('قلّل الكمية')}
      >
        <Icon name="minus" size={15} />
      </button>
      <span className={styles.stepperValue}>{value}</span>
      <button
        type="button"
        className={styles.stepperBtn}
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label={t('زوّد الكمية')}
      >
        <Icon name="plus" size={15} />
      </button>
    </div>
  )
}
