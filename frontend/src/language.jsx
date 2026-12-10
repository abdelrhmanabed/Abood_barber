import { createContext, useContext, useEffect, useState } from 'react'
import { translations } from './translations.js'

const LanguageContext = createContext(null)

export function useLanguage() {
  return useContext(LanguageContext)
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    try {
      const saved = localStorage.getItem('abood-barber-language')
      if (Object.hasOwn(translations, saved)) return saved
    } catch { /* Storage may be disabled. */ }
    return 'ar'
  })
  const t = translations[language]

  useEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr'
    document.title = t.brand + ' ' + t.brandEnd
    document.querySelector('meta[name=description]').content = t.storyOne
    try { localStorage.setItem('abood-barber-language', language) } catch { /* Keep the active choice in memory. */ }
  }, [language, t])

  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>
}
