import { expect } from '@playwright/test';

export async function createArticle(page, title) {
  await page.getByRole('link', { name: 'New Article' }).click();
  await page.getByPlaceholder('Article Title').fill(title);
  await page.getByPlaceholder("What's this article about?").fill(title);
  await page.getByPlaceholder('Write your article (in markdown)').fill(title);
  await page.getByPlaceholder('Enter tags').fill(title);
  await page.getByPlaceholder('Enter tags').press('Enter');
  await page.getByRole('button', { name: 'Publish Article' }).click();
  await expect(page.locator('h1')).toHaveText(title);
}
