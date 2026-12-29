import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { NextIntlClientProvider } from 'next-intl'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { LanguageSwitcher } from '@/components/LanguageSwitcher'
import messages from '@/messages/es.json'

const refresh = vi.fn()

vi.mock('next/navigation', () => ({
  useRouter: () => ({ refresh }),
}))

function renderSwitcher(locale: 'es' | 'en') {
  return render(
    <NextIntlClientProvider locale={locale} messages={messages}>
      <LanguageSwitcher />
    </NextIntlClientProvider>,
  )
}

describe('LanguageSwitcher', () => {
  beforeEach(() => {
    refresh.mockClear()
    document.cookie = 'NEXT_LOCALE=;path=/;max-age=0'
  })

  it('renders a button for each locale', () => {
    renderSwitcher('es')
    expect(screen.getByRole('button', { name: 'ES' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'EN' })).toBeInTheDocument()
  })

  it('marks the active locale as pressed', () => {
    renderSwitcher('es')
    expect(screen.getByRole('button', { name: 'ES' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    expect(screen.getByRole('button', { name: 'EN' })).toHaveAttribute(
      'aria-pressed',
      'false',
    )
  })

  it('persists the cookie and refreshes when switching locale', async () => {
    const user = userEvent.setup()
    renderSwitcher('es')

    await user.click(screen.getByRole('button', { name: 'EN' }))

    expect(document.cookie).toContain('NEXT_LOCALE=en')
    expect(refresh).toHaveBeenCalledTimes(1)
  })

  it('does nothing when clicking the active locale', async () => {
    const user = userEvent.setup()
    renderSwitcher('es')

    await user.click(screen.getByRole('button', { name: 'ES' }))

    expect(document.cookie).not.toContain('NEXT_LOCALE=es')
    expect(refresh).not.toHaveBeenCalled()
  })
})
