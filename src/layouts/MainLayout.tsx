import { Outlet, ScrollRestoration } from 'react-router'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { useHashScroll } from '@/lib/useHashScroll'
import { useLanguage } from '@/i18n/useLanguage'

export function MainLayout() {
  const { t } = useLanguage()
  useHashScroll()

  return (
    <>
      <a className="skip-link" href="#contenido">{t.ui.skip}</a>
      <Header />
      <main id="contenido">
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
    </>
  )
}
