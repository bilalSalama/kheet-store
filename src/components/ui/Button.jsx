import { Link } from 'react-router-dom'
import styles from './primitives.module.css'

const variants = {
  solid: styles.solid,
  clay: styles.clay,
  outline: styles.outline,
  ghost: styles.ghost,
}

export default function Button({
  to,
  href,
  variant = 'solid',
  size = 'md',
  full = false,
  className = '',
  children,
  ...rest
}) {
  const classes = [styles.btn, variants[variant] ?? styles.solid, styles[size], full ? styles.full : '', className]
    .filter(Boolean)
    .join(' ')

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    )
  }
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  )
}
