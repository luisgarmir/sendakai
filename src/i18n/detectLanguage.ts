export const languages = ['es', 'en'] as const
export type Language = (typeof languages)[number]

export const STORAGE_KEY = 'senda-kai:lang'

const parse = (value?: string | null): Language | undefined => {
  const code = value?.slice(0, 2).toLowerCase()
  return languages.find((language) => language === code)
}

const stored = () => {
  try {
    return localStorage.getItem(STORAGE_KEY)
  } catch {
    return null // almacenamiento bloqueado
  }
}

/**
 * Orden: ?lang= en la URL, elección guardada, idiomas del navegador.
 * Si ninguno es español ni inglés, queda en español.
 */
export function detectLanguage(): Language {
  return (
    parse(new URLSearchParams(window.location.search).get('lang')) ??
    parse(stored()) ??
    navigator.languages.map(parse).find(Boolean) ??
    'es'
  )
}
