import { Photo } from '@/components/ui/Photo'
import { useLanguage } from '@/i18n/useLanguage'
import './sections.css'

export function Experience() {
  const { t } = useLanguage()
  return (
    <section className="section section--mist" id="experiencia">
      <div className="container">
        <h2 className="statement">{t.experience.title}</h2>
        <Photo
          name="equipo-revision-planta"
          alt={t.experience.alt}
          sizes="(max-width: 80rem) 100vw, 80rem"
          className="media media--wide"
        />
        <div className="split split--top">
          {t.experience.blocks.map((block) => (
            <div key={block.title}>
              <h3>{block.title}</h3>
              <p>{block.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
