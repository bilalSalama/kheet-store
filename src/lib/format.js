import { shop } from '../data/catalogue.js'

const numberFormatter = new Intl.NumberFormat('en-US')
const dateEnFormatter = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
const dateFormatter = new Intl.DateTimeFormat('ar-EG-u-nu-latn', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

export const formatNumber = (value) => numberFormatter.format(Math.round(value))

/** 1290  ->  "1,290 ج.م" */
let CURRENT_LANG = 'ar'
export function setLocale(lang) {
  CURRENT_LANG = lang === 'en' ? 'en' : 'ar'
}
export const formatPrice = (value) =>
  `${formatNumber(value)} ${CURRENT_LANG === 'en' ? 'EGP' : shop.currency}`

export const formatDate = (date) =>
  (CURRENT_LANG === 'en' ? dateEnFormatter : dateFormatter).format(date instanceof Date ? date : new Date(date))

export function discountPercent(price, oldPrice) {
  if (!oldPrice || oldPrice <= price) return null
  return Math.round((1 - price / oldPrice) * 100)
}

/** 1 -> قطعة واحدة، 2 -> قطعتين، 3-10 -> قطع، 11+ -> قطعة */
export function piecesLabel(count) {
  if (CURRENT_LANG === 'en') return `${count} ${count === 1 ? 'piece' : 'pieces'}`
  if (count === 0) return 'مفيش قطع'
  if (count === 1) return 'قطعة واحدة'
  if (count === 2) return 'قطعتين'
  if (count <= 10) return `${count} قطع`
  return `${count} قطعة`
}

export function addDays(date, days) {
  const next = new Date(date)
  next.setDate(next.getDate() + days)
  return next
}
