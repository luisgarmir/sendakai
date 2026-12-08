import { Photo } from '@/components/ui/Photo'
import { useLanguage } from '@/i18n/useLanguage'
import './sections.css'

const photos = ['ingenieros-recorrido', 'equipo-trabajando-prensa']

export function NextSteps() {
  const { t } = useLanguage()
  return (
    <section className="section section--mist" id="siguientes-pasos">
      <div className="container">
        <h2>{t.nextSteps.title}</h2>
        <ol className="split split--top steps">
          {t.nextSteps.steps.map((step, index) => (
            <li key={step.title}>
              <Photo name={photos[index]} alt={step.alt} sizes="(max-width: 56rem) 100vw, 50vw" className="media media--step" />
              <h3>{index + 1}. {step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
