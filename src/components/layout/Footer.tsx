import { Link } from 'react-router'
import { Logo } from '@/components/brand/Logo'
import { mailtoHref, navigation, site } from '@/content/site'
import { useLanguage } from '@/i18n/useLanguage'
import './Footer.css'

export function Footer() {
  const { t } = useLanguage()
  return (
    <footer className="footer on-dark">
      <div className="container footer__grid">
        <Logo tone="light" />
        <nav aria-label={t.ui.footerNav}>
          {navigation.map((item) => (
            <Link key={item.hash} to={{ pathname: '/', hash: item.hash }}>{t.nav[item.key]}</Link>
          ))}
        </nav>
        <address>
          <a href={site.phone.href}>{site.phone.label}</a>
          <a href={mailtoHref(t.contact.mailSubject)}>{site.email}</a>
          <span>{site.domain}</span>
        </address>
      </div>
      <p className="container footer__legal">© {new Date().getFullYear()} {site.name}. {t.ui.tagline}.</p>
    </footer>
  )
}
