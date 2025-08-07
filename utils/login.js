import { expect } from '@playwright/test';

export async function login(page, email, password) {
  await page.goto('/');
  await page.getByRole('link', { name: 'Sign in' }).click();
  await expect(page.getByPlaceholder('Email')).toBeVisible({ timeout: 10000 });
  await page.getByPlaceholder('Email').fill(email);
  await page.getByPlaceholder('Password').fill(password);
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page.getByText('Your Feed')).toBeVisible();
}
