import { useLanguage } from '@/i18n/useLanguage'
import './Services.css'

export function Services() {
  const { t } = useLanguage()
  return (
    <section className="section section--mist" id="que-hacemos">
      <div className="container">
        <h2>{t.services.title}</h2>
        <p className="lead">{t.services.lead}</p>

        <div className="services">
          {t.services.list.map((service, index) => (
            <details key={service.slug} className="service" name="servicio" open={index === 0}>
              <summary>
                <h3>{service.name}</h3>
              </summary>
              <div className="service__body">
                {service.path && <p className="service__path">{service.path}</p>}
                <ul>
                  {service.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
