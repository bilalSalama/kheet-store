import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { translate } from '../i18n/ui.js'
import { setLocale } from '../lib/format.js'
import { categoriesEn, productsEn, shopEn, colorsEn } from '../i18n/en.js'

const STORAGE_KEY = 'kheet.lang.v1'

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  
  const [lang, setLangState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved === 'ar' || saved === 'en') return saved
    } catch {
      /* التخزين ممكن يكون مقفول — نكمل بالعربي */
    }
    return 'ar'
  })

  setLocale(lang)

  useEffect(() => {
    const root = document.documentElement
    root.lang = lang
    root.dir = lang === 'ar' ? 'rtl' : 'ltr'
    document.title = translate('خيط | هدوم بسيطة، خامات تعيش معاك', null, lang)
    setLocale(lang)
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      /* مش مشكلة */
    }
  }, [lang])

  const setLang = useCallback((next) => setLangState(next === 'en' ? 'en' : 'ar'), [])
  const toggle = useCallback(() => setLangState((current) => (current === 'ar' ? 'en' : 'ar')), [])
  const t = useCallback((text, params) => translate(text, params, lang), [lang])

  const value = useMemo(
    () => ({ lang, isAr: lang === 'ar', setLang, toggle, t }),
    [lang, setLang, toggle, t],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLang() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLang must be used inside <LanguageProvider>')
  return context
}

/* النصوص الإنجليزية للكتالوج جوه en.js، وبنرجّع النسخة اللي تناسب اللغة */
export function localizedProduct(product, lang) {
  if (lang === 'ar') return product
  const en = productsEn[product.id]
  if (!en) return product
  return {
    ...product,
    name: en.name,
    summary: en.summary,
    description: en.description,
    features: en.features,
    specs: en.specs,
    badge: product.badge === 'الأكثر مبيعًا' ? 'Best seller' : product.badge,
  }
}

export function localizedCategory(category, lang) {
  if (lang === 'ar') return category
  return { ...category, name: categoriesEn[category.id] ?? category.name, latin: '' }
}

export function localizedShop(lang) {
  return lang === 'ar' ? null : shopEn
}

export function colorName(name, lang) {
  if (lang === 'ar') return name
  return colorsEn[name] ?? name
}
