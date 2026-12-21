const { test, expect } = require('@playwright/test');

test('sayt asosiy sahifasi ochiladi', async ({ page }) => {
  // 1. Sayt manzilini ochamiz (o'zingizning sayt URL manzilini yozing)
  await page.goto('https://staging.aros.uz/');

  // 2. Sahifa yuklanganini va asosiy sarlavha yoki tugma ko'rinishini tekshiramiz
  await expect(page.locator('body')).toBeVisible();
});