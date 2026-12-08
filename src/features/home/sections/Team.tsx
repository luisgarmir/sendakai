import { useLanguage } from '@/i18n/useLanguage'
import './sections.css'

export function Team() {
  const { t } = useLanguage()
  return (
    <section className="section" id="equipo">
      <div className="container">
        <h2>{t.team.title}</h2>
        <ul className="split split--top team">
          {t.team.people.map((person) => (
            <li key={person.name}>
              <h3>{person.name}</h3>
              <p>{person.bio}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
