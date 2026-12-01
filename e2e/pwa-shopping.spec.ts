import { test, expect } from '@playwright/test';

test('Полный цикл покупки товара', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { name: /Хиты продаж/i })).toBeVisible({ timeout: 10000 });

  const firstProductCard = page.locator('.grid .group.relative').first();
  
  const productLink = firstProductCard.locator('div.flex-col a[href^="/product/"]').last();
  await expect(productLink).toBeVisible({ timeout: 5000 });
  
  const productTitle = await productLink.textContent();
  if (!productTitle) throw new Error('Не удалось получить название товара');
  
  await productLink.click();
  
  await page.waitForURL(/\/product\/\d+/, { timeout: 5000 });

  const detailHeading = page.locator('div.md\\:col-span-7 h1');
  await expect(detailHeading).toContainText(productTitle, { timeout: 5000 });

  const addToCartBtn = page.getByRole('button', { name: 'В корзину' });
  await expect(addToCartBtn).toBeVisible({ timeout: 5000 });
  await addToCartBtn.click();
  
  await expect(addToCartBtn).not.toBeVisible({ timeout: 5000 });

  await page.getByRole('link', { name: /Корзина/i }).first().click();
  
  await expect(page.getByRole('heading', { name: 'Корзина' })).toBeVisible({ timeout: 5000 });
  await expect(page.getByText(productTitle)).toBeVisible({ timeout: 5000 });

  await page.getByRole('button', { name: /Оформить заказ/i }).click();
  
  await expect(page.getByRole('heading', { name: /Мои заказы/i })).toBeVisible({ timeout: 5000 });
});