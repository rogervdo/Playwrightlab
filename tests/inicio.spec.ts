import { test, expect } from '@playwright/test'

test.describe('Inicio', () => {
  test('muestra la marca y el título', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByTestId('marca')).toHaveText('Demo Playwright')
    await expect(
      page.getByRole('heading', { name: 'Aprende Playwright' }),
    ).toBeVisible()
  })

  test('incrementa el contador al pulsar', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByTestId('texto-cuenta')).toHaveText('Clicks: 0')
    await page.getByTestId('btn-incrementar').click()
    await expect(page.getByTestId('texto-cuenta')).toHaveText('Clicks: 1')
    await page.getByTestId('btn-incrementar').click()
    await expect(page.getByTestId('texto-cuenta')).toHaveText('Clicks: 2')
  })
})
