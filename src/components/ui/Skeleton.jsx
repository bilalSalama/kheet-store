import styles from './primitives.module.css'

export function ProductCardSkeleton() {
  return (
    <div className={styles.skelCard} aria-hidden="true">
      <div className={styles.skelMedia} />
      <div className={styles.skelLine} style={{ width: '38%' }} />
      <div className={styles.skelLine} style={{ width: '82%' }} />
      <div className={styles.skelLine} style={{ width: '52%' }} />
    </div>
  )
}

export function LineSkeleton({ width = '100%' }) {
  return <div className={styles.skelLine} style={{ width }} aria-hidden="true" />
}
