import { expect } from '@playwright/test';

export async function deleteArticle(page, title) {
  await page.getByAltText('your profile image').click();
  await page.getByRole('link', { name: title }).click();

  page.once('dialog', async (dialog) => {
    await dialog.accept();
  });

  await page.getByRole('button', { name: 'Delete Article' }).first().click();
  await page.getByAltText('your profile image').click();
  await expect(page.locator('text=No articles are here... yet.')).toBeVisible();
}
