import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;

  // 🔹 Locators
  readonly loginTrigger: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  // 🔹 Optional (for validation later)
  readonly logoutButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;

    // 🔥 Your provided locators (stable)
    this.loginTrigger = page.getByRole('button', { name: 'Login' });
    this.emailInput = page.locator('input[name="email"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.loginButton = page.getByRole('button', { name: 'LOGIN' });

    // 🔹 Add these based on common UI (adjust if needed)
    this.logoutButton = page.getByText('Logout');
    this.errorMessage = page.locator('.error, .alert, [role="alert"]');
  }

  // 🔹 Navigate to site
  async goto() {
    await this.page.goto('/');
  }

  // 🔹 Open login modal/page
  async openLogin() {
    await this.loginTrigger.click();
  }

  // 🔹 Perform login
  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);

    await Promise.all([
      this.page.waitForLoadState('networkidle'),
      this.loginButton.click(),
    ]);
  }

  // ✅ Assert success (login worked)
  async assertLoginSuccess() {
    await expect(this.logoutButton).toBeVisible();
  }

  // ❌ Assert failure (wrong credentials)
  async assertLoginFailure() {
    await expect(this.errorMessage).toBeVisible();
  }

  // ⚠️ Assert empty fields validation
  async assertEmptyValidation() {
    await expect(this.emailInput).toBeVisible(); // still on login
    await expect(this.passwordInput).toBeVisible();
  }
}