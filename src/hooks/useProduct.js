import { useCallback, useEffect, useState } from 'react'
import { fetchProduct } from '../data/api.js'
import { useLang, localizedProduct } from '../context/LanguageContext.jsx'

export function useProduct(slug) {
  const { lang } = useLang()
  const [state, setState] = useState({ status: 'loading', product: null, error: null })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    setState({ status: 'loading', product: null, error: null })

    fetchProduct(slug, { signal: controller.signal })
      .then((product) => setState({ status: 'ready', product: localizedProduct(product, lang), error: null }))
      .catch((error) => {
        if (error.name === 'AbortError') return
        setState({ status: error.code === 'NOT_FOUND' ? 'not-found' : 'error', product: null, error })
      })

    return () => controller.abort()
  }, [slug, attempt])

  const retry = useCallback(() => setAttempt((value) => value + 1), [])

  return { ...state, retry }
}
