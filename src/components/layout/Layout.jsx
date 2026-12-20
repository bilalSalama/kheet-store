import { Outlet } from 'react-router-dom'
import Header from './Header.jsx'
import { useLang } from '../../context/LanguageContext.jsx'
import Footer from './Footer.jsx'
import ScrollToTop from './ScrollToTop.jsx'

export default function Layout() {
  const { t } = useLang()
  return (
    <>
      <a className="skip-link" href="#main">
        {t('تخطَّ إلى المحتوى')}
      </a>
      <ScrollToTop />
      <Header />
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
