import { test, expect } from '@playwright/test';
import * as path from 'path';
import { StudentRegistrationPage } from '../pages/StudentRegistrationPage';
import { STUDENT_DATA, FIXTURE_IMAGE_PATH } from '../data/studentData';

test.describe('Test Case 1: Student Registration (Egypt)', () => {
  let reg: StudentRegistrationPage;

  test.beforeEach(async ({ page }) => {
    reg = new StudentRegistrationPage(page);
  });

  test('should complete all steps and register a new student', async ({ page }) => {

    // ── Navigate ──────────────────────────────────────────────────────────────
    await test.step('Navigate to registration page', async () => {
      await reg.goto();
      await expect(page).toHaveURL(/registration\/student/);
    });

    // ── Step 1: Personal Information ──────────────────────────────────────────
    await test.step('Step 1 — Fill personal information', async () => {
      await reg.fillName(STUDENT_DATA.name);
      await reg.fillNameAr(STUDENT_DATA.nameAr);
      await reg.fillEmail(STUDENT_DATA.email);
      await reg.fillPassword(STUDENT_DATA.password);
      await reg.selectNationality(STUDENT_DATA.nationality);
      await reg.fillDateOfBirth(
        STUDENT_DATA.dateOfBirth.year,
        STUDENT_DATA.dateOfBirth.day,
      );
      await reg.selectGender(STUDENT_DATA.gender);
      await reg.fillPhone(STUDENT_DATA.phone);
      await reg.fillSecondaryPhone(STUDENT_DATA.secondaryPhone);
    });

    await test.step('Step 1 — Next', async () => {
      await reg.clickNext();
      await expect(page.locator('input[name="addresses.city"]')).toBeVisible({ timeout: 10_000 });
    });

    // ── Step 2: Address ───────────────────────────────────────────────────────
    await test.step('Step 2 — Fill address', async () => {
      await reg.selectAddressCountry(STUDENT_DATA.address.country);
      await reg.fillAddress(
        STUDENT_DATA.address.city,
        STUDENT_DATA.address.address1,
        STUDENT_DATA.address.address2,
      );
    });

    await test.step('Step 2 — Next', async () => {
      await reg.clickNext();
      await expect(page.locator('input[name="profilePicture"]')).toBeVisible({ timeout: 10_000 });
    });

    // ── Step 3: Personal Photo ────────────────────────────────────────────────
    await test.step('Step 3 — Upload profile picture', async () => {
      const imagePath = path.resolve(__dirname, '..', FIXTURE_IMAGE_PATH);
      await reg.uploadProfilePicture(imagePath);
    });

    await test.step('Step 3 — Next', async () => {
      await reg.clickNext();
      await expect(page.locator('input[name="id.number"]')).toBeVisible({ timeout: 10_000 });
    });

    // ── Step 4: Personal Identification ──────────────────────────────────────
    await test.step('Step 4 — Fill identity documents', async () => {
      const imagePath = path.resolve(__dirname, '..', FIXTURE_IMAGE_PATH);
      await reg.fillIdNumber(STUDENT_DATA.idNumber);
      await reg.uploadIdPhoto(imagePath);
      await reg.fillPassportNumber(STUDENT_DATA.passportNumber);
      await reg.uploadPassportFile(imagePath);
    });

    await test.step('Step 4 — Next', async () => {
      await reg.clickNext();
    });

    // ── Step 5: School Information ────────────────────────────────────────────
    await test.step('Step 5 — Fill school information', async () => {
      await reg.selectSchool('Ahmos American School');
      await reg.selectGrade('Grade 11');
      await reg.selectGraduationYear('2025');
    });

    await test.step('Step 5 — Next', async () => {
      await reg.clickNext();
    });

    // ── Step 6: Confirmation — final submit ───────────────────────────────────
    await test.step('Step 6 — Submit on confirmation page', async () => {
      await page.getByRole('button', { name: /submit/i }).click();
      await page.waitForLoadState('networkidle');
    });

    // ── Validate ──────────────────────────────────────────────────────────────
    await test.step('Validate registration outcome', async () => {
      await page.waitForTimeout(2_000);

      const currentUrl = page.url();
      const isStillOnRegistration = currentUrl.includes('registration/student');

      if (isStillOnRegistration) {
        const errorLocator = page.locator('[class*="error"], [class*="alert"], [role="alert"]').first();
        const errorVisible = await errorLocator.isVisible().catch(() => false);
        const errorText = errorVisible
          ? await errorLocator.textContent()
          : 'No error message found on page';

        throw new Error(
          `FAIL — Registration did not complete.\n` +
          `  Current URL : ${currentUrl}\n` +
          `  Page error  : "${errorText?.trim()}"`
        );
      }

      console.log(`PASS — Redirected to: ${page.url()}`);
    });
  });
});