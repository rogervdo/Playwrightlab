import { test, expect } from '@playwright/test'

test.describe('Navegación y formulario', () => {
  test('cambia a formulario y envía el saludo', async ({ page }) => {
    await page.goto('/')
    await page.getByTestId('nav-formulario').click()
    await expect(page.getByTestId('seccion-formulario')).toBeVisible()
    await page.getByTestId('input-nombre').fill('Ana')
    await page.getByTestId('btn-enviar').click()
    await expect(page.getByTestId('mensaje-saludo')).toHaveText('Hola, Ana')
  })

  test('valida nombre vacío', async ({ page }) => {
    await page.goto('/')
    await page.getByTestId('nav-formulario').click()
    await page.getByTestId('btn-enviar').click()
    await expect(page.getByTestId('mensaje-saludo')).toHaveText('Escribe un nombre')
  })

  test('vuelve a inicio desde la navegación', async ({ page }) => {
    await page.goto('/')
    await page.getByTestId('nav-formulario').click()
    await page.getByTestId('nav-inicio').click()
    await expect(page.getByTestId('seccion-inicio')).toBeVisible()
    await expect(page.getByTestId('btn-incrementar')).toBeVisible()
  })
})
