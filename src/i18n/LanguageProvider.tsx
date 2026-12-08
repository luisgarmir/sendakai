import { useEffect, useState, type ReactNode } from 'react'
import { en } from '@/content/en'
import { es } from '@/content/es'
import { LanguageContext } from './context'
import { detectLanguage, STORAGE_KEY, type Language } from './detectLanguage'

const dictionaries = { es, en }

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setState] = useState<Language>(detectLanguage)
  const t = dictionaries[language]

  // Solo se guarda cuando la persona elige; la detección no se persiste.
  const setLanguage = (next: Language) => {
    setState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // sin almacenamiento, la elección dura la visita
    }
    const url = new URL(window.location.href)
    if (url.searchParams.has('lang')) {
      url.searchParams.set('lang', next)
      window.history.replaceState(window.history.state, '', url)
    }
  }

  useEffect(() => {
    document.documentElement.lang = language
    document.title = t.meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description)
  }, [language, t])

  return <LanguageContext value={{ language, t, setLanguage }}>{children}</LanguageContext>
}
