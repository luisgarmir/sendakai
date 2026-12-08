import { Photo } from '@/components/ui/Photo'
import { useLanguage } from '@/i18n/useLanguage'
import './sections.css'

export function WhyUs() {
  const { t } = useLanguage()
  return (
    <section className="section" id="por-que-nosotros">
      <div className="container split">
        <Photo
          name="reunion-equipo-planta"
          alt={t.why.alt}
          sizes="(max-width: 56rem) 100vw, 50vw"
          className="media media--tall"
        />
        <div>
          <h2>{t.why.title}</h2>
          <p className="lead">{t.why.lead}</p>
          <p>{t.why.text}</p>
          <ul className="pillars">
            {t.why.pillars.map((pillar) => (
              <li key={pillar}>{pillar}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
