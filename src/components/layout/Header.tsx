import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { Logo } from '@/components/brand/Logo'
import { LanguageSwitch } from '@/components/layout/LanguageSwitch'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { navigation } from '@/content/site'
import { useLanguage } from '@/i18n/useLanguage'
import './Header.css'

export function Header() {
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="header">
      <div className="container header__bar">
        <Link to="/" className="header__brand" onClick={() => { close(); window.scrollTo(0, 0) }}>
          <Logo />
        </Link>

        <button
          type="button"
          className="header__toggle"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? t.ui.close : t.ui.menu}
        </button>

        <nav id="menu" className="header__nav" data-open={open} aria-label={t.ui.mainNav}>
          {navigation.map((item) => (
            <Link key={item.hash} to={{ pathname: '/', hash: item.hash }} onClick={close}>
              {t.nav[item.key]}
            </Link>
          ))}
          <ButtonLink to={{ pathname: '/', hash: '#contacto' }} onClick={close}>
            {t.ui.schedule}
          </ButtonLink>
        </nav>

        <LanguageSwitch />
      </div>
    </header>
  )
}
