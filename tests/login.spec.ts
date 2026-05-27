import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.beforeEach(async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.openLogin();
});

test('Valid login', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.login('mrcoolpotato1@gmail.com', '1111111111');
  await loginPage.assertLoginSuccess();
});

test('Invalid login', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.login('wrong@gmail.com', '123');
  await loginPage.assertLoginFailure();
});

test('Empty fields', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.login('', '');
  await loginPage.assertEmptyValidation();
});