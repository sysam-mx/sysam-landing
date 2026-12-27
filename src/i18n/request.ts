import { getRequestConfig } from 'next-intl/server'
import { cookies, headers } from 'next/headers'
import { defaultLocale } from './config'
import { resolveLocale } from './detect-locale'

export default getRequestConfig(async () => {
  const cookieStore = await cookies()
  const cookieLocale = cookieStore.get('NEXT_LOCALE')?.value

  const headerStore = await headers()
  const acceptLang = headerStore.get('accept-language') || ''

  const locale = resolveLocale(cookieLocale, acceptLang, defaultLocale)

  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default,
  }
})
