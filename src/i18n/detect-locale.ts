import { locales, type Locale } from './config'

export function detectLocaleFromAcceptLanguage(header: string): Locale | null {
  const candidates = header
    .split(',')
    .map((entry) => {
      const [lang, q] = entry.trim().split(';q=')
      return { lang: lang.trim().toLowerCase(), q: q ? parseFloat(q) : 1 }
    })
    .sort((a, b) => b.q - a.q)

  for (const { lang } of candidates) {
    const exact = locales.find((l) => l === lang)
    if (exact) return exact
    const base = lang.split('-')[0]
    const baseMatch = locales.find((l) => l === base)
    if (baseMatch) return baseMatch
  }
  return null
}

export function resolveLocale(
  cookieLocale: string | undefined,
  acceptLanguage: string,
  fallback: Locale,
): Locale {
  if (cookieLocale && locales.includes(cookieLocale as Locale)) {
    return cookieLocale as Locale
  }
  return detectLocaleFromAcceptLanguage(acceptLanguage) || fallback
}
