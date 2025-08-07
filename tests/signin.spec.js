import { test } from '@playwright/test';
import dotenv from 'dotenv';
import { login } from '../utils/login.js';

dotenv.config();

test('Sign In', async ({ page }) => {
  await login(page, process.env.EMAIL, process.env.PASSWORD);
});
