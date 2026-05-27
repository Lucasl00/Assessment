import { type Page, type Locator, expect } from '@playwright/test';

/**
 * Page Object Model for the Egypt multi-step student registration page.
 * URL: https://egypt.estests.com/registration/student
 *
 * The form has 5 steps visible in the sidebar:
 * 1. Personal Information  (fields + phone + secondary phone)
 * 2. Address
 * 3. Personal Photo        (profile picture upload)
 * 4. Personal Identification (national ID number + photo, passport number + file)
 * 5. School Information    (school dropdown, grade dropdown, graduation year)
 *
 * Each "Next" button advances one step. The final "Next" submits the whole form.
 */
export class StudentRegistrationPage {
  readonly page: Page;

  // ── Step 1: Personal Information ──────────────────────────────────────────
  readonly nameInput: Locator;
  readonly nameArInput: Locator;
  readonly emailInput: Locator;
  readonly emailConfirmInput: Locator;
  readonly passwordInput: Locator;
  readonly passwordConfirmInput: Locator;
  readonly nationalitySelect: Locator;
  readonly dateOfBirthInput: Locator;
  readonly genderSelect: Locator;
  readonly phoneInput: Locator;

  // ── Step 2: Address ────────────────────────────────────────────────────────
  readonly countrySelect: Locator;
  readonly cityInput: Locator;
  readonly address1Input: Locator;
  readonly address2Input: Locator;

  // ── Step 3: Personal Photo ─────────────────────────────────────────────────
  readonly profilePictureInput: Locator;

  // ── Step 4: Personal Identification ───────────────────────────────────────
  readonly idNumberInput: Locator;
  readonly idPhotoInput: Locator;
  readonly passportNumberInput: Locator;
  readonly passportFileInput: Locator;

  // ── Step 5: School Information ─────────────────────────────────────────────
  readonly schoolDropdown: Locator;
  readonly gradeDropdown: Locator;
  readonly graduationYearDropdown: Locator;

  // ── Shared Navigation ──────────────────────────────────────────────────────
  readonly nextButton: Locator;

  constructor(page: Page) {
    this.page = page;

    // Step 1
    this.nameInput            = page.locator('input[name="name"]');
    this.nameArInput          = page.locator('input[name="namear"]');
    this.emailInput           = page.locator('input[name="email"]');
    this.emailConfirmInput    = page.locator('input[name="emailconfirm"]');
    this.passwordInput        = page.locator('input[name="password"]');
    this.passwordConfirmInput = page.locator('input[name="passwordconfirm"]');
    this.nationalitySelect    = page.locator('#nationality');
    this.dateOfBirthInput     = page.getByRole('textbox', { name: /Choose date/i });
    this.genderSelect         = page.locator('#gender');
    this.phoneInput           = page.locator('input[name="phone"]');

    // Step 2
    this.countrySelect  = page.getByRole('combobox', { name: 'Country' });
    this.cityInput      = page.locator('input[name="addresses.city"]');
    this.address1Input  = page.locator('input[name="addresses.address1"]');
    this.address2Input  = page.locator('input[name="addresses.address2"]');

    // Step 3
    this.profilePictureInput = page.locator('input[name="profilePicture"]');

    // Step 4
    this.idNumberInput       = page.locator('input[name="id.number"]');
    this.idPhotoInput        = page.locator('input[name="photo"]');
    this.passportNumberInput = page.locator('input[name="id.passportNumber"]');
    this.passportFileInput   = page.locator('input[name="id.passportFile"]');

    // Step 5 
    this.schoolDropdown = this.page.locator('#education\\.school');
    this.gradeDropdown = this.page.locator('#education\\.grade');
    this.graduationYearDropdown = this.page.locator('#education\\.schoolGraduationDate');

    
    // Navigation
    this.nextButton = page.getByRole('button', { name: 'Next' });
  }

  // ── Navigation ─────────────────────────────────────────────────────────────

  async goto() {
    await this.page.goto('https://egypt.estests.com/registration/student');
    await this.page.waitForLoadState('networkidle');
  }

  async clickNext() {
    await this.nextButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  // ── Step 1 helpers ─────────────────────────────────────────────────────────

  async fillName(name: string) {
    await this.nameInput.fill(name);
  }

  async fillNameAr(nameAr: string) {
    await this.nameArInput.fill(nameAr);
  }

  async fillEmail(email: string) {
    await this.emailInput.fill(email);
    await this.emailConfirmInput.fill(email);
  }

  async fillPassword(password: string) {
    await this.passwordInput.fill(password);
    await this.passwordConfirmInput.fill(password);
  }

  async selectNationality(country: string) {
    await this.nationalitySelect.click();
    await this.page.getByRole('option', { name: country }).click();
  }

  async fillDateOfBirth(year: string, day: string) {
    await this.dateOfBirthInput.click();
    await this.page.getByText('Select date').click();
    await this.page.getByRole('button', { name: /calendar view is open, switch/i }).click();
    await this.page.getByRole('radio', { name: year }).click();
    await this.page.getByRole('gridcell', { name: day, exact: true }).click();
    await this.page.getByRole('button', { name: 'OK' }).click();
  }

  async selectGender(gender: string) {
    await this.genderSelect.click();
    await this.page.getByRole('option', { name: gender, exact: true }).click();
  }

  async fillPhone(phone: string) {
    await this.phoneInput.fill(phone);
  }

  async fillSecondaryPhone(phone: string) {
    await this.page.getByRole('textbox', { name: /024123487/ }).fill(phone);
  }

  // ── Step 2 helpers ─────────────────────────────────────────────────────────

  async selectAddressCountry(country: string) {
    await this.countrySelect.click();
    await this.page.getByRole('option', { name: country }).click();
  }

  async fillAddress(city: string, address1: string, address2: string) {
    await this.cityInput.fill(city);
    await this.address1Input.fill(address1);
    await this.address2Input.fill(address2);
  }

  // ── Step 3 helpers ─────────────────────────────────────────────────────────

  async uploadProfilePicture(filePath: string) {
    await this.profilePictureInput.setInputFiles(filePath);
    await this.page.waitForTimeout(500);
  }

  // ── Step 4 helpers ─────────────────────────────────────────────────────────

  async fillIdNumber(idNumber: string) {
    await this.idNumberInput.fill(idNumber);
  }

  async uploadIdPhoto(filePath: string) {
    await this.idPhotoInput.setInputFiles(filePath);
    await this.page.waitForTimeout(500);
  }

  async fillPassportNumber(passportNumber: string) {
    await this.passportNumberInput.fill(passportNumber);
  }

  async uploadPassportFile(filePath: string) {
    const hiddenInput = this.passportFileInput;
    const exists = await hiddenInput.count();

    if (exists > 0) {
      await hiddenInput.setInputFiles(filePath);
    } else {
      const [fileChooser] = await Promise.all([
        this.page.waitForEvent('filechooser'),
        this.page.getByRole('button', { name: 'Choose File' }).click(),
      ]);
      await fileChooser.setFiles(filePath);
    }
    await this.page.waitForTimeout(500);
  }

// ── Step 5 helpers ───────────────────────────────────────────────────

async selectSchool(schoolName: string) {
  await this.schoolDropdown.waitFor({ state: 'visible' });
  await this.schoolDropdown.click();

  await this.page.getByRole('option', { name: schoolName, exact: true }).click();
}

async selectGrade(grade: string) {
  await this.gradeDropdown.waitFor({ state: 'visible' });
  await this.gradeDropdown.click();

  await this.page.getByRole('option', { name: grade, exact: true }).click();
}

async selectGraduationYear(year: string) {
  await this.graduationYearDropdown.waitFor({ state: 'visible' });
  await this.graduationYearDropdown.click();

  await this.page.getByRole('option', { name: year, exact: true }).click();
}


// ── Action for Step 5 (BEST PRACTICE) ────────────────────────────────

async fillEducationInfo(data: {
  school: string;
  grade: string;
  year: string;
}) {
  await this.selectSchool(data.school);
  await this.selectGrade(data.grade);
  await this.selectGraduationYear(data.year);

  await this.page.getByRole('button', { name: 'Next' }).click();
}
  // ── Assertions ─────────────────────────────────────────────────────────────

  async assertRegistrationSuccess() {
    await expect(this.page).not.toHaveURL(/registration\/student/, { timeout: 20_000 });
  }
}