import { useRef } from 'react'
import { useScrollProgress } from '@/lib/useScrollProgress'
import { useLanguage } from '@/i18n/useLanguage'
import './Methodology.css'

export function Methodology() {
  const { t } = useLanguage()
  const route = useRef<HTMLOListElement>(null)
  useScrollProgress(route)

  return (
    <section className="section method on-dark" id="metodologia">
      <div className="container split method__layout">
        <div className="method__intro">
          <h2>{t.method.title}</h2>
          <p className="lead">{t.method.lead}</p>
          <p>{t.method.text}</p>
        </div>
        <ol className="route" ref={route}>
          {t.method.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </div>
    </section>
  )
}
