import { ButtonLink } from '@/components/ui/ButtonLink'
import { useLanguage } from '@/i18n/useLanguage'

export function NotFoundPage() {
  const { t } = useLanguage()
  return (
    <section className="section">
      <div className="container">
        <h1>{t.notFound.title}</h1>
        <p className="lead">{t.notFound.text}</p>
        <ButtonLink to="/">{t.notFound.back}</ButtonLink>
      </div>
    </section>
  )
}
