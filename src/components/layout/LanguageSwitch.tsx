import { languages } from '@/i18n/detectLanguage'
import { useLanguage } from '@/i18n/useLanguage'

export function LanguageSwitch() {
  const { language, setLanguage, t } = useLanguage()

  return (
    <div className="lang" role="group" aria-label={t.ui.language}>
      {languages.map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-label={code === 'es' ? 'Español' : 'English'}
          aria-pressed={language === code}
          onClick={() => setLanguage(code)}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  )
}
