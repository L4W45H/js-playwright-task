import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { login } from '../utils/login.js';
import { createArticle } from '../utils/createArticle.js';
import { deleteArticle } from '../utils/deleteArticle.js';

dotenv.config();

test.describe('Create Article', () => {
  let title;
  let context;
  let page;

  test.beforeAll(async ({ browser }) => {
    context = await browser.newContext();
    page = await context.newPage();

    await login(page, process.env.EMAIL, process.env.PASSWORD);


    title = `test-${Date.now()}`;
  });

  test('Create and verify article', async () => {
    await createArticle(page, title);
    await page.getByAltText('your profile image').click();
    await expect(page.getByRole('link', { name: title })).toBeVisible();
  });

  test.afterAll(async () => {
    await deleteArticle(page, title);
    await context.close();
  });
});
