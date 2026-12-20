import { readJSON, writeJSON } from './storage.js'
import { shop } from '../data/catalogue.js'
import { addDays } from './format.js'

const ORDERS_KEY = 'kheet.orders.v1'

function makeOrderNumber() {
  const now = new Date()
  const year = String(now.getFullYear()).slice(2)
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const random = Math.floor(1000 + Math.random() * 9000)
  return `KHT-${year}${month}-${random}`
}

function makeId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID()
  return `order-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}

/** في مشروع حقيقي ده POST /api/orders — الرقم والـ id بييجوا من السيرفر. */
export function createOrder({ items, totals, customer }) {
  const createdAt = new Date()
  const order = {
    id: makeId(),
    number: makeOrderNumber(),
    createdAt: createdAt.toISOString(),
    estimatedDelivery: addDays(createdAt, shop.deliveryDays).toISOString(),
    items,
    totals,
    customer,
  }
  const orders = readJSON(ORDERS_KEY, [])
  writeJSON(ORDERS_KEY, [order, ...(Array.isArray(orders) ? orders : [])].slice(0, 20))
  return order
}

export function getOrder(id) {
  const orders = readJSON(ORDERS_KEY, [])
  return Array.isArray(orders) ? orders.find((order) => order.id === id) ?? null : null
}

export function getLatestOrder() {
  const orders = readJSON(ORDERS_KEY, [])
  return Array.isArray(orders) && orders.length ? orders[0] : null
}
