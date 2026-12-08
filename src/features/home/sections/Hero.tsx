import { ButtonLink } from '@/components/ui/ButtonLink'
import { Photo } from '@/components/ui/Photo'
import { useLanguage } from '@/i18n/useLanguage'
import './Hero.css'

export function Hero() {
  const { t } = useLanguage()
  return (
    <section className="hero on-dark">
      <Photo name="equipo-trabajando-prensa" alt="" className="hero__photo" priority />
      <div className="container hero__content">
        <h1>{t.hero.title}</h1>
        <p className="lead">{t.hero.lead}</p>
        <div className="actions">
          <ButtonLink to={{ pathname: '/', hash: '#contacto' }}>{t.ui.schedule}</ButtonLink>
          <ButtonLink to={{ pathname: '/', hash: '#que-hacemos' }} variant="ghost">{t.hero.secondary}</ButtonLink>
        </div>
      </div>
      <ul className="hero__outcomes">
        {t.hero.outcomes.map((outcome) => (
          <li key={outcome}>{outcome}</li>
        ))}
      </ul>
    </section>
  )
}
