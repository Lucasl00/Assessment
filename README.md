# QA Automation — estests.com (Egypt)

Playwright + TypeScript test suite for the student registration flow on `https://egypt.estests.com`.

---

## Project Structure

```
qa-estests/
├── pages/
│   └── StudentRegistrationPage.ts   # Page Object Model
├── tests/
│   └── studentRegistration.test.ts  # Test Case 1: Registration
├── data/
│   └── studentData.ts               # Centralised test data
├── ji.jpg                           # Fixture image for file uploads
├── playwright.config.ts
├── tsconfig.json
└── package.json
```

---

## Setup

### Prerequisites
- Node.js ≥ 18
- npm ≥ 9

### Install dependencies
```bash
npm install
npx playwright install chromium
```

### Place the fixture image
Copy `ji.jpg` (the test profile/ID photo) into the **project root** (same level as `package.json`):
```
qa-estests/
└── ji.jpg   ✅
```

---

## Running Tests

```bash
# Headless (default, CI-friendly)
npm test

# Headed — watch the browser
npm run test:headed

# Interactive Playwright UI
npm run test:ui
```

---

## Viewing the HTML Report

After a run, open the auto-generated report:
```bash
npm run report
```

---

## Assumptions

| Assumption | Detail |
|---|---|
| Unique email | Each run needs a fresh email. If `mrcoolpotato1@gmail.com` is already registered, update `STUDENT_EMAIL` in `data/studentData.ts`. |
| National ID | A valid 14-digit format is used (`30003031234567`). The site may do format validation. |
| Passport number | Egyptian format: 1 letter + 7 digits (e.g. `A12345678`). |
| File uploads | All three upload fields (profile picture, national ID photo, passport) use the same `ji.jpg` fixture. |
| Success detection | The test asserts a redirect away from `/registration/student`. If the site uses a success message instead, update `assertRegistrationSuccess()` in the POM. |
| Date of birth | Year `2000`, day `3` is selected via the calendar widget. |
| Password policy | A 10-digit numeric password satisfies the site's requirements. |
