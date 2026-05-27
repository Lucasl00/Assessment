# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests\studentRegistration.test.ts >> Test Case 1: Student Registration (Egypt) >> should complete all steps and register a new student
- Location: tests\studentRegistration.test.ts:13:7

# Error details

```
Error: FAIL — Registration did not complete.
  Current URL : https://egypt.estests.com/registration/student
  Page error  : ""
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e4]:
    - link "est" [ref=e7] [cursor=pointer]:
      - /url: /
      - img "est" [ref=e8]
    - generic [ref=e10]:
      - list [ref=e11]:
        - listitem [ref=e12]:
          - link "About" [ref=e13] [cursor=pointer]:
            - /url: /about
        - listitem [ref=e14]:
          - link "News" [ref=e15] [cursor=pointer]:
            - /url: /news
        - listitem [ref=e16]:
          - link "Teacher Resources" [ref=e17] [cursor=pointer]:
            - /url: /news
        - listitem [ref=e18]:
          - link "FAQs" [ref=e19] [cursor=pointer]:
            - /url: /faqs
        - listitem [ref=e20]:
          - link "Contact Us" [ref=e21] [cursor=pointer]:
            - /url: mailto:tests@egypt.estests.com
      - button "Login" [ref=e22] [cursor=pointer]
  - generic [ref=e24]:
    - heading "Your EST journey starts here" [level=1] [ref=e26]
    - generic [ref=e29]:
      - generic [ref=e31]:
        - img [ref=e34]
        - heading "Personal Information" [level=3] [ref=e38]
      - generic [ref=e40]:
        - img [ref=e43]
        - heading "School and Parent Information" [level=3] [ref=e47]
      - generic [ref=e49]:
        - img [ref=e52]
        - heading "Confirmation" [level=3] [ref=e56]
  - generic [ref=e59]:
    - generic [ref=e61]:
      - generic [ref=e62]:
        - heading "Personal Information" [level=3] [ref=e63]
        - paragraph [ref=e64]: "* Please confirm that your personal information is correct and matches the information on your Passport/National ID and that your email address is accurate and accessible as you cannot change these after you create your account."
        - generic [ref=e65]:
          - generic [ref=e66]:
            - heading "English Name:" [level=4] [ref=e68]
            - generic [ref=e69]: Gamal Mhamad Ali Masr
          - generic [ref=e70]:
            - heading "Arabic Name:" [level=4] [ref=e72]
            - generic [ref=e73]: مصر جمال جمال مصر
          - generic [ref=e74]:
            - heading "Email:" [level=4] [ref=e76]
            - generic [ref=e77]: mrcoolpotato1@gmail.com
          - generic [ref=e78]:
            - heading "Birth Date:" [level=4] [ref=e80]
            - generic [ref=e81]: 6 / 5 / 2000
          - generic [ref=e82]:
            - heading "Gender:" [level=4] [ref=e84]
            - generic [ref=e85]: Male
      - generic [ref=e86]:
        - heading "Address" [level=3] [ref=e87]
        - generic [ref=e88]:
          - generic [ref=e89]:
            - heading "First Address:" [level=4] [ref=e91]
            - generic [ref=e92]: Cairo, Zamalek Street
          - generic [ref=e93]:
            - heading "Second Address:" [level=4] [ref=e95]
            - generic [ref=e96]: Hawsh Street
          - generic [ref=e97]:
            - heading "City:" [level=4] [ref=e99]
            - generic [ref=e100]: Cairo
      - generic [ref=e101]:
        - heading "School Information" [level=3] [ref=e102]
        - generic [ref=e103]:
          - generic [ref=e104]:
            - heading "Grade:" [level=4] [ref=e106]
            - generic [ref=e107]: Grade 11
          - generic [ref=e108]:
            - heading "School Graduation Date:" [level=4] [ref=e110]
            - generic [ref=e111]: "2025"
      - generic [ref=e113]:
        - button "Prev" [ref=e114] [cursor=pointer]:
          - img [ref=e115]
          - generic [ref=e117]: Prev
        - button "Submit" [active] [ref=e118] [cursor=pointer]:
          - generic [ref=e119]: Submit
    - generic [ref=e124]:
      - generic [ref=e126] [cursor=pointer]:
        - paragraph [ref=e129]: "1"
        - heading "Personal Info" [level=3] [ref=e132]
      - generic [ref=e136] [cursor=pointer]:
        - paragraph [ref=e139]: "2"
        - heading "Address" [level=3] [ref=e142]
      - generic [ref=e146] [cursor=pointer]:
        - paragraph [ref=e149]: "3"
        - heading "School Information" [level=3] [ref=e152]
  - contentinfo [ref=e153]:
    - generic [ref=e154]:
      - img "Logo" [ref=e155]
      - generic [ref=e156]:
        - link "Logo" [ref=e157] [cursor=pointer]:
          - /url: https://www.facebook.com/profile.php?id=100088695495851
          - img "Logo" [ref=e158]
        - link "Logo" [ref=e159] [cursor=pointer]:
          - /url: https://www.instagram.com/est.tests/
          - img "Logo" [ref=e160]
      - generic [ref=e161]:
        - paragraph [ref=e163]: Copyright 2026 by © Academic Assessment Ltd. All rights reserved
        - generic [ref=e164]:
          - link "Privacy & Policies" [ref=e165] [cursor=pointer]:
            - /url: https://www.estests.com/t-and-c
          - link "Terms & Conditions" [ref=e166] [cursor=pointer]:
            - /url: https://www.estests.com/t-and-c
          - link "Contact Us" [ref=e167] [cursor=pointer]:
            - /url: mailto:tests@egypt.estests.com
  - alert [ref=e168]
  - alert [ref=e172]:
    - generic [ref=e173]:
      - img [ref=e174]
      - text: email already exists
```

# Test source

```ts
  12  | 
  13  |   test('should complete all steps and register a new student', async ({ page }) => {
  14  | 
  15  |     // ── Navigate ──────────────────────────────────────────────────────────────
  16  |     await test.step('Navigate to registration page', async () => {
  17  |       await reg.goto();
  18  |       await expect(page).toHaveURL(/registration\/student/);
  19  |     });
  20  | 
  21  |     // ── Step 1: Personal Information ──────────────────────────────────────────
  22  |     await test.step('Step 1 — Fill personal information', async () => {
  23  |       await reg.fillName(STUDENT_DATA.name);
  24  |       await reg.fillNameAr(STUDENT_DATA.nameAr);
  25  |       await reg.fillEmail(STUDENT_DATA.email);
  26  |       await reg.fillPassword(STUDENT_DATA.password);
  27  |       await reg.selectNationality(STUDENT_DATA.nationality);
  28  |       await reg.fillDateOfBirth(
  29  |         STUDENT_DATA.dateOfBirth.year,
  30  |         STUDENT_DATA.dateOfBirth.day,
  31  |       );
  32  |       await reg.selectGender(STUDENT_DATA.gender);
  33  |       await reg.fillPhone(STUDENT_DATA.phone);
  34  |       await reg.fillSecondaryPhone(STUDENT_DATA.secondaryPhone);
  35  |     });
  36  | 
  37  |     await test.step('Step 1 — Next', async () => {
  38  |       await reg.clickNext();
  39  |       await expect(page.locator('input[name="addresses.city"]')).toBeVisible({ timeout: 10_000 });
  40  |     });
  41  | 
  42  |     // ── Step 2: Address ───────────────────────────────────────────────────────
  43  |     await test.step('Step 2 — Fill address', async () => {
  44  |       await reg.selectAddressCountry(STUDENT_DATA.address.country);
  45  |       await reg.fillAddress(
  46  |         STUDENT_DATA.address.city,
  47  |         STUDENT_DATA.address.address1,
  48  |         STUDENT_DATA.address.address2,
  49  |       );
  50  |     });
  51  | 
  52  |     await test.step('Step 2 — Next', async () => {
  53  |       await reg.clickNext();
  54  |       await expect(page.locator('input[name="profilePicture"]')).toBeVisible({ timeout: 10_000 });
  55  |     });
  56  | 
  57  |     // ── Step 3: Personal Photo ────────────────────────────────────────────────
  58  |     await test.step('Step 3 — Upload profile picture', async () => {
  59  |       const imagePath = path.resolve(__dirname, '..', FIXTURE_IMAGE_PATH);
  60  |       await reg.uploadProfilePicture(imagePath);
  61  |     });
  62  | 
  63  |     await test.step('Step 3 — Next', async () => {
  64  |       await reg.clickNext();
  65  |       await expect(page.locator('input[name="id.number"]')).toBeVisible({ timeout: 10_000 });
  66  |     });
  67  | 
  68  |     // ── Step 4: Personal Identification ──────────────────────────────────────
  69  |     await test.step('Step 4 — Fill identity documents', async () => {
  70  |       const imagePath = path.resolve(__dirname, '..', FIXTURE_IMAGE_PATH);
  71  |       await reg.fillIdNumber(STUDENT_DATA.idNumber);
  72  |       await reg.uploadIdPhoto(imagePath);
  73  |       await reg.fillPassportNumber(STUDENT_DATA.passportNumber);
  74  |       await reg.uploadPassportFile(imagePath);
  75  |     });
  76  | 
  77  |     await test.step('Step 4 — Next', async () => {
  78  |       await reg.clickNext();
  79  |     });
  80  | 
  81  |     // ── Step 5: School Information ────────────────────────────────────────────
  82  |     await test.step('Step 5 — Fill school information', async () => {
  83  |       await reg.selectSchool('Ahmos American School');
  84  |       await reg.selectGrade('Grade 11');
  85  |       await reg.selectGraduationYear('2025');
  86  |     });
  87  | 
  88  |     await test.step('Step 5 — Next', async () => {
  89  |       await reg.clickNext();
  90  |     });
  91  | 
  92  |     // ── Step 6: Confirmation — final submit ───────────────────────────────────
  93  |     await test.step('Step 6 — Submit on confirmation page', async () => {
  94  |       await page.getByRole('button', { name: /submit/i }).click();
  95  |       await page.waitForLoadState('networkidle');
  96  |     });
  97  | 
  98  |     // ── Validate ──────────────────────────────────────────────────────────────
  99  |     await test.step('Validate registration outcome', async () => {
  100 |       await page.waitForTimeout(2_000);
  101 | 
  102 |       const currentUrl = page.url();
  103 |       const isStillOnRegistration = currentUrl.includes('registration/student');
  104 | 
  105 |       if (isStillOnRegistration) {
  106 |         const errorLocator = page.locator('[class*="error"], [class*="alert"], [role="alert"]').first();
  107 |         const errorVisible = await errorLocator.isVisible().catch(() => false);
  108 |         const errorText = errorVisible
  109 |           ? await errorLocator.textContent()
  110 |           : 'No error message found on page';
  111 | 
> 112 |         throw new Error(
      |               ^ Error: FAIL — Registration did not complete.
  113 |           `FAIL — Registration did not complete.\n` +
  114 |           `  Current URL : ${currentUrl}\n` +
  115 |           `  Page error  : "${errorText?.trim()}"`
  116 |         );
  117 |       }
  118 | 
  119 |       console.log(`PASS — Redirected to: ${page.url()}`);
  120 |     });
  121 |   });
  122 | });
```