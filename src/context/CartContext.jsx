import { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from 'react'
import { getProductById, shop } from '../data/catalogue.js'
import { readJSON, writeJSON } from '../lib/storage.js'

const STORAGE_KEY = 'kheet.cart.v1'
const CartContext = createContext(null)

function clampQty(product, qty) {
  const max = Math.max(1, product?.stock ?? 1)
  return Math.min(Math.max(1, Math.round(qty)), max)
}

function reducer(state, action) {
  switch (action.type) {
    case 'add': {
      const product = getProductById(action.id)
      if (!product) return state
      const existing = state.lines.find((line) => line.id === action.id)
      const lines = existing
        ? state.lines.map((line) =>
            line.id === action.id ? { ...line, qty: clampQty(product, line.qty + action.qty) } : line,
          )
        : [...state.lines, { id: action.id, qty: clampQty(product, action.qty), size: action.size ?? null }]
      return { ...state, lines }
    }
    case 'setQty': {
      const product = getProductById(action.id)
      if (!product) return state
      return {
        ...state,
        lines: state.lines.map((line) =>
          line.id === action.id ? { ...line, qty: clampQty(product, action.qty) } : line,
        ),
      }
    }
    case 'setSize':
      return {
        ...state,
        lines: state.lines.map((line) => (line.id === action.id ? { ...line, size: action.size } : line)),
      }
    case 'remove':
      return { ...state, lines: state.lines.filter((line) => line.id !== action.id) }
    case 'clear':
      return { lines: [], promo: null }
    case 'applyPromo': {
      const code = String(action.code ?? '').trim().toUpperCase()
      if (code !== shop.promoCode) return state
      return { ...state, promo: { code, percent: shop.promoPercent } }
    }
    case 'removePromo':
      return { ...state, promo: null }
    default:
      return state
  }
}

/* بنتحقق من كل سطر محفوظ: المنتج لسه موجود؟ الكمية رقم صحيح؟
   لو أي سطر تالف أو منتج اتشال من الكتالوج، بنتجاهله بدل ما الصفحة تقع. */
function loadCart() {
  const stored = readJSON(STORAGE_KEY, { lines: [], promo: null })
  const rawLines = Array.isArray(stored?.lines) ? stored.lines : []
  const lines = rawLines.reduce((acc, line) => {
    const product = line && getProductById(line.id)
    const qty = Number(line?.qty)
    if (!product || !Number.isInteger(qty) || qty < 1) return acc
    acc.push({ id: product.id, qty: clampQty(product, qty), size: line.size ?? null })
    return acc
  }, [])
  const promo =
    stored?.promo?.code === shop.promoCode ? { code: shop.promoCode, percent: shop.promoPercent } : null
  return { lines, promo }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadCart)

  useEffect(() => {
    writeJSON(STORAGE_KEY, state)
  }, [state])

  const items = useMemo(
    () =>
      state.lines
        .map((line) => {
          const product = getProductById(line.id)
          if (!product) return null
          return { ...line, product, lineTotal: product.price * line.qty }
        })
        .filter(Boolean),
    [state.lines],
  )

  const count = items.reduce((sum, item) => sum + item.qty, 0)
  const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0)
  const discount = state.promo ? Math.round((subtotal * state.promo.percent) / 100) : 0
  const shipping = subtotal === 0 || subtotal >= shop.freeShippingThreshold ? 0 : shop.shippingFee
  const total = Math.max(0, subtotal - discount + shipping)
  const remainingForFreeShipping = Math.max(0, shop.freeShippingThreshold - subtotal)

  const addItem = useCallback((id, qty = 1, size = null) => dispatch({ type: 'add', id, qty, size }), [])
  const setQty = useCallback((id, qty) => dispatch({ type: 'setQty', id, qty }), [])
  const setSize = useCallback((id, size) => dispatch({ type: 'setSize', id, size }), [])
  const removeItem = useCallback((id) => dispatch({ type: 'remove', id }), [])
  const clearCart = useCallback(() => dispatch({ type: 'clear' }), [])
  const applyPromo = useCallback((code) => dispatch({ type: 'applyPromo', code }), [])
  const removePromo = useCallback(() => dispatch({ type: 'removePromo' }), [])

  const value = useMemo(
    () => ({
      items,
      count,
      subtotal,
      discount,
      shipping,
      total,
      promo: state.promo,
      remainingForFreeShipping,
      addItem,
      setQty,
      setSize,
      removeItem,
      clearCart,
      applyPromo,
      removePromo,
    }),
    [
      items, count, subtotal, discount, shipping, total, state.promo, remainingForFreeShipping,
      addItem, setQty, setSize, removeItem, clearCart, applyPromo, removePromo,
    ],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart لازم يتستخدم جوه <CartProvider>')
  return context
}
