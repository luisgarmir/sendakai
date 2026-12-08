import { createContext } from 'react'
import type { Dictionary } from '@/content/es'
import type { Language } from './detectLanguage'

export interface LanguageValue {
  language: Language
  t: Dictionary
  setLanguage: (language: Language) => void
}

export const LanguageContext = createContext<LanguageValue | null>(null)
