import dark from '@/assets/brand/logo-oscuro.png'
import light from '@/assets/brand/logo-claro.png'
import { useLanguage } from '@/i18n/useLanguage'

export function Logo({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const { t } = useLanguage()
  return (
    <img
      className="logo"
      src={tone === 'dark' ? dark : light}
      alt={t.ui.logoAlt}
      width={720}
      height={128}
    />
  )
}
