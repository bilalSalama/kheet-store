import { useEffect, useState } from 'react'

/** بيرجّع القيمة بعد ما المستخدم يبطّل يكتب شوية — بيقلل إعادة الفلترة */
export function useDebounce(value, delay = 280) {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])

  return debounced
}
