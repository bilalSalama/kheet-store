import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/** أي تنقل بين الصفحات يبدأ من فوق، إلا لو الرابط فيه #قسم */
export default function ScrollToTop() {
  const { pathname, search } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' })
  }, [pathname, search])

  return null
}
