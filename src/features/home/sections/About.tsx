import { Photo } from '@/components/ui/Photo'
import { useLanguage } from '@/i18n/useLanguage'
import './sections.css'

export function About() {
  const { t } = useLanguage()
  return (
    <section className="section" id="nosotros">
      <div className="container split">
        <div>
          <h2>{t.about.title}</h2>
          <p className="lead">{t.about.lead}</p>
          <p>{t.about.text}</p>
        </div>
        <Photo
          name="linea-produccion"
          alt={t.about.alt}
          sizes="(max-width: 56rem) 100vw, 50vw"
          className="media"
        />
      </div>
    </section>
  )
}
