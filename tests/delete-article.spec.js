import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { login } from '../utils/login.js';
import { createArticle } from '../utils/createArticle.js';
import { deleteArticle } from '../utils/deleteArticle.js';

dotenv.config();

test.describe('Delete Article', () => {
  let context;
  let page;
  let title;

  test.beforeAll(async ({ browser }) => {
    context = await browser.newContext();
    page = await context.newPage();

    await login(page, process.env.EMAIL, process.env.PASSWORD);

    title = `test-${Date.now()}`;

    await createArticle(page, title);
  });

  test('Delete previously created article', async () => {
    await deleteArticle(page, title);
  });

  test.afterAll(async () => {
    await context.close();
  });
});
