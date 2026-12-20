import Button from './Button.jsx'
import Icon from './Icon.jsx'
import { useLang } from '../../context/LanguageContext.jsx'
import styles from './primitives.module.css'

export function EmptyState({ title, description, action }) {
  return (
    <div className={styles.state}>
      <span className={styles.stateIcon} aria-hidden="true">
        <Icon name="box" size={22} />
      </span>
      <h3 className={styles.stateTitle}>{title}</h3>
      {description ? <p className={styles.stateText}>{description}</p> : null}
      {action ? <div className={styles.stateActions}>{action}</div> : null}
    </div>
  )
}

export function ErrorState({ title = 'حصلت مشكلة', description, onRetry }) {
  const { t } = useLang()
  return (
    <div className={styles.state} role="alert">
      <span className={`${styles.stateIcon} ${styles.stateIconDanger}`} aria-hidden="true">
        <Icon name="alert" size={22} />
      </span>
      <h3 className={styles.stateTitle}>{title}</h3>
      {description ? <p className={styles.stateText}>{description}</p> : null}
      {onRetry ? (
        <div className={styles.stateActions}>
          <Button variant="outline" onClick={onRetry}>
            <Icon name="refresh" size={16} />
            {t('جرّب تاني')}
          </Button>
        </div>
      ) : null}
    </div>
  )
}
