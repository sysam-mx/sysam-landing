import { expect, test } from '@playwright/test'

test.describe('locale detection', () => {
  test('serves Spanish chrome to Spanish-speaking devices', async ({
    browser,
  }) => {
    const context = await browser.newContext({ locale: 'es-MX' })
    const page = await context.newPage()
    await page.goto('/')

    await expect(page.locator('html')).toHaveAttribute('lang', 'es')
    await expect(
      page.getByRole('link', { name: 'Contáctanos' }).first(),
    ).toBeVisible()
    await context.close()
  })

  test('serves English chrome to English-speaking devices', async ({
    browser,
  }) => {
    const context = await browser.newContext({ locale: 'en-US' })
    const page = await context.newPage()
    await page.goto('/')

    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    await expect(
      page.getByRole('link', { name: 'Contact us' }).first(),
    ).toBeVisible()
    await context.close()
  })
})

test.describe('language switcher', () => {
  test('switches language and keeps the preference while navigating', async ({
    page,
  }) => {
    await page.goto('/')

    await page.getByRole('button', { name: 'EN' }).first().click()

    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    await expect(
      page.getByRole('link', { name: 'Contact us' }).first(),
    ).toBeVisible()

    await page.goto('/about')
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    await expect(
      page.getByRole('link', { name: 'Contact us' }).first(),
    ).toBeVisible()

    await page.getByRole('button', { name: 'ES' }).first().click()
    await expect(page.locator('html')).toHaveAttribute('lang', 'es')
  })
})

test.describe('routes', () => {
  const routes = [
    '/',
    '/about',
    '/lab',
    '/consulting',
    '/projects',
    '/projects/tlahtolli-ai',
    '/projects/ninemi-ai',
    '/contact',
  ]

  for (const route of routes) {
    test(`${route} responds successfully`, async ({ page }) => {
      const response = await page.goto(route)
      expect(response?.status()).toBe(200)
    })
  }

  // Renamed or hidden without redirects: these must stay 404.
  const retiredRoutes = ['/process', '/work', '/blog']

  for (const route of retiredRoutes) {
    test(`${route} responds with 404`, async ({ page }) => {
      const response = await page.goto(route)
      expect(response?.status()).toBe(404)
    })
  }

  test('unknown routes render the localized 404 page', async ({
    browser,
  }) => {
    const context = await browser.newContext({ locale: 'es-MX' })
    const page = await context.newPage()
    const response = await page.goto('/this-page-does-not-exist')

    expect(response?.status()).toBe(404)
    await expect(
      page.getByRole('heading', { name: 'Página no encontrada' }),
    ).toBeVisible()
    await context.close()
  })
})
