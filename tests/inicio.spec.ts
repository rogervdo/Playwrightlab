import { test, expect } from '@playwright/test';

test('muestra marca y título', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByTestId('marca')).toHaveText('Demo Playwright');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});

test('incrementa el contador', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByTestId('texto-cuenta')).toHaveText('Clicks: 0');
  await page.getByTestId('btn-incrementar').click();
  await expect(page.getByTestId('texto-cuenta')).toHaveText('Clicks: 1');
});
