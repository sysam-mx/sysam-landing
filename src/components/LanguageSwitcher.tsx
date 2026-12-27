'use client'

import { useLocale } from 'next-intl'
import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import clsx from 'clsx'

import { locales, type Locale } from '@/i18n/config'

const LOCALE_LABELS: Record<Locale, string> = {
  es: 'ES',
  en: 'EN',
}

function persistLocaleCookie(newLocale: Locale) {
  document.cookie = `NEXT_LOCALE=${newLocale};path=/;max-age=31536000;SameSite=Lax`
}

export function LanguageSwitcher({ invert = false }: { invert?: boolean }) {
  const locale = useLocale() as Locale
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  function handleSwitch(newLocale: Locale) {
    if (newLocale === locale) return
    persistLocaleCookie(newLocale)
    startTransition(() => {
      router.refresh()
    })
  }

  return (
    <div
      className={clsx(
        'flex items-center gap-x-1 rounded-full p-1',
        invert ? 'bg-white/10' : 'bg-neutral-950/5',
      )}
    >
      {locales.map((loc) => (
        <button
          key={loc}
          type="button"
          onClick={() => handleSwitch(loc)}
          disabled={isPending}
          aria-pressed={loc === locale}
          className={clsx(
            'rounded-full px-2.5 py-1 text-xs font-semibold transition',
            loc === locale
              ? invert
                ? 'bg-white text-neutral-950'
                : 'bg-neutral-950 text-white'
              : invert
                ? 'text-neutral-300 hover:text-white'
                : 'text-neutral-600 hover:text-neutral-950',
            isPending ? 'cursor-wait opacity-50' : 'cursor-pointer',
          )}
        >
          {LOCALE_LABELS[loc]}
        </button>
      ))}
    </div>
  )
}
