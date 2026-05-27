import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly loginTrigger: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    this.page = page;

    // 🔹 Locators
    this.loginTrigger = page.getByRole('button', { name: 'Login' });
    this.emailInput = page.locator('input[name="email"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.loginButton = page.getByRole('button', { name: 'LOGIN' });
  }

  // 🔹 Navigate
  async goto() {
    await this.page.goto('https://egypt.estests.com/');
  }

  // 🔹 Open login
  async openLogin() {
    await this.loginTrigger.click();
  }

  // 🔹 ✅ THIS WAS MISSING
  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);

    await Promise.all([
      this.page.waitForLoadState('networkidle'),
      this.loginButton.click()
    ]);
  }

  // ✅ Assertions
 async assertLoginSuccess() {
  await expect(this.page.getByRole('link', { name: 'Logout' })).toBeVisible();
}

  async assertLoginFailure() {
    await expect(this.page.locator('.notistack-MuiContent-error')).toBeVisible();
  }

  async assertEmptyValidation() {
    await expect(this.emailInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
  }
}