import { test, expect } from '@playwright/test';

test.describe('Authentication', () => {
  test('togri login va parol bilan kirish', async ({ page }) => {

    await page.goto('https://admin.aros.uz/');
    await page.getByPlaceholder('username').fill('+998935580429');
    await page.getByPlaceholder('********').fill('web123456789!');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL('https://admin.aros.uz');

    console.log('--- reload ---');
await page.reload();
await page.waitForTimeout(3000); // faqat diagnostika uchun

  });
});