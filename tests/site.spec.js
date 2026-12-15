const { test, expect } = require('@playwright/test');

test.describe('Проверка веб-сервиса', () => {

  test('1. Проверка текстов на странице', async ({ page }) => {
    await page.goto('https://www.wikipedia.org');
    await expect(page.locator('h1')).toContainText('Wikipedia');
    await expect(page.locator('body')).toContainText('Wikipedia');
  });

  test('2. Работа с формой поиска', async ({ page }) => {
    await page.goto('https://www.wikipedia.org');
    const searchInput = page.locator('input[name="search"]');
    await expect(searchInput).toBeVisible();
    await searchInput.fill('Playwright');
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/Playwright/);
    await expect(page.locator('h1')).toContainText('Playwright');
  });

  test('3. Переход на другую страницу', async ({ page }) => {
    await page.goto('https://www.wikipedia.org');
    await page.click('a[href*="ru.wikipedia.org"]');
    await expect(page).toHaveURL(/ru\.wikipedia\.org/);
  });

});
