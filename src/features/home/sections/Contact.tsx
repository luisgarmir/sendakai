import { useState } from 'react'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { Photo } from '@/components/ui/Photo'
import { mailtoHref, site } from '@/content/site'
import { useLanguage } from '@/i18n/useLanguage'
import './Contact.css'

export function Contact() {
  const { t } = useLanguage()
  const [status, setStatus] = useState<'copied' | 'copyError' | null>(null)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
      setStatus('copied')
    } catch {
      setStatus('copyError')
    }
  }

  return (
    <section className="contact on-dark" id="contacto">
      <div className="contact__content">
        <h2>{t.contact.title}</h2>
        <p className="lead">{t.contact.lead}</p>
        <p>{t.contact.text}</p>
        <div className="actions">
          <ButtonLink href={mailtoHref(t.contact.mailSubject)}>{t.contact.write}</ButtonLink>
          <ButtonLink href={site.phone.href} variant="ghost">{t.contact.call} {site.phone.label}</ButtonLink>
        </div>
        <p className="contact__email">
          {site.email}{' '}
          <button type="button" onClick={copyEmail}>{t.contact.copy}</button>
        </p>
        <p role="status" className="contact__status">{status && t.contact[status]}</p>
      </div>
      <Photo
        name="llamada-oficina"
        alt={t.contact.alt}
        sizes="(max-width: 56rem) 100vw, 45vw"
        className="contact__photo"
      />
    </section>
  )
}
