/**
 * Static test data for the Egypt student registration flow.
 *
 * Assumptions:
 * - Email must be unique per registration. If this test has already been run,
 *   change STUDENT_EMAIL to a fresh address or use a dynamic value.
 * - National ID: the site requires a 14-digit Egyptian national ID number.
 *   Using a dummy 14-digit value.
 * - Passport number: alphanumeric, 9 characters is typical for Egyptian passports.
 * - Password: the site appears to accept numeric-only passwords of 10+ digits.
 * - Profile picture and ID photo use the bundled fixture image (ji.jpg).
 */

export const STUDENT_DATA = {
  /** Full name in English */
  name: 'Gamal Mhamad ali Masr',

  /** Full name in Arabic */
  nameAr: 'مصر جمال جمال مصر',

  /** Registration email — change if re-running to avoid duplicate account errors */
  email: 'mrcoolpotato1@gmail.com',

  /** Must match email */
  password: '1111111111',

  nationality: 'Egypt',

  dateOfBirth: {
    year: '2000',
    /** Day cell in the calendar grid */
    day: '6',
  },

  gender: 'Male',

  /** Primary phone number */
  phone: '01234567891',

  /** Secondary / WhatsApp phone */
  secondaryPhone: '01234567894',

  address: {
    country: 'Egypt',
    city: 'Cairo',
    address1: 'Cairo, Zamalek Street',
    address2: 'Hawsh Street',
  },

  /**
   * 14-digit Egyptian national ID.
   * Format: century digit + birth date (YYMMDD) + governorate (2) + sequence (4) + gender (1) + checksum (1)
   * Using a plausible dummy value.
   */
  idNumber: '30005061234567',

  /**
   * Egyptian passport number: 1 letter + 7 digits is the modern format.
   * Using a dummy value.
   */
  passportNumber: 'A12345678',
} as const;

/** Path to the fixture image used for profile picture, ID photo, and passport uploads */
export const FIXTURE_IMAGE_PATH = 'ji.jpg';
