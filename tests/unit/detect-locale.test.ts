import { describe, expect, it } from 'vitest'

import {
  detectLocaleFromAcceptLanguage,
  resolveLocale,
} from '@/i18n/detect-locale'

describe('detectLocaleFromAcceptLanguage', () => {
  it('matches an exact locale', () => {
    expect(detectLocaleFromAcceptLanguage('es')).toBe('es')
    expect(detectLocaleFromAcceptLanguage('en')).toBe('en')
  })

  it('matches the base language of a regional variant', () => {
    expect(detectLocaleFromAcceptLanguage('es-MX')).toBe('es')
    expect(detectLocaleFromAcceptLanguage('en-US')).toBe('en')
    expect(detectLocaleFromAcceptLanguage('en-GB')).toBe('en')
  })

  it('prefers the highest quality value', () => {
    expect(detectLocaleFromAcceptLanguage('en;q=0.5,es-MX;q=0.9')).toBe('es')
    expect(detectLocaleFromAcceptLanguage('es;q=0.5,en;q=0.9')).toBe('en')
  })

  it('treats missing quality as 1', () => {
    expect(detectLocaleFromAcceptLanguage('fr,en;q=0.9')).toBe('en')
    expect(detectLocaleFromAcceptLanguage('es,en;q=0.9')).toBe('es')
  })

  it('skips unsupported languages and falls through', () => {
    expect(detectLocaleFromAcceptLanguage('fr-FR,fr;q=0.9,en;q=0.8')).toBe('en')
  })

  it('returns null when nothing is supported', () => {
    expect(detectLocaleFromAcceptLanguage('fr-FR,de;q=0.8')).toBeNull()
    expect(detectLocaleFromAcceptLanguage('')).toBeNull()
  })
})

describe('resolveLocale', () => {
  it('gives the cookie priority over the header', () => {
    expect(resolveLocale('en', 'es-MX,es;q=0.9', 'es')).toBe('en')
    expect(resolveLocale('es', 'en-US,en;q=0.9', 'es')).toBe('es')
  })

  it('ignores invalid cookie values', () => {
    expect(resolveLocale('fr', 'en-US', 'es')).toBe('en')
    expect(resolveLocale('', 'en-US', 'es')).toBe('en')
    expect(resolveLocale(undefined, 'en-US', 'es')).toBe('en')
  })

  it('falls back to the header when there is no cookie', () => {
    expect(resolveLocale(undefined, 'es-MX,es;q=0.9', 'es')).toBe('es')
    expect(resolveLocale(undefined, 'en-US,en;q=0.9', 'es')).toBe('en')
  })

  it('falls back to the default when nothing matches', () => {
    expect(resolveLocale(undefined, 'fr-FR', 'es')).toBe('es')
    expect(resolveLocale(undefined, '', 'es')).toBe('es')
  })
})
