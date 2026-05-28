# Playwright QA Automation Framework

Automation testing framework built with Playwright and JavaScript.

## Features

- UI Testing
- API Testing
- Page Object Model (POM)
- Cross-browser execution
- CI/CD integration with GitHub Actions
- Tagged test execution
- HTML reporting
- Parallel execution

---

## Project Structure

```plaintext
pages/          -> Page Objects
tests/          -> Test files
test-data/      -> Test data
utils/          -> Utilities/helpers
.github/        -> CI/CD workflows
```

---

## Installation

Clone the repository:

```bash
git clone <repo-url>
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

---

## Running Tests

Run all tests:

```bash
npm test
```

Run smoke tests:

```bash
npx playwright test --grep "@smoke"
```

Run regression tests:

```bash
npx playwright test --grep "@regression"
```

Run API tests:

```bash
npx playwright test --grep "@api"
```

Run in headed mode:

```bash
npm run test:headed
```

Run in debug mode:

```bash
npm run test:debug
```

---

## Reporting

Open Playwright HTML report:

```bash
npm run report
```

---

## CI/CD Process

This framework uses GitHub Actions for Continuous Integration.

Pipeline steps include:

1. Checkout repository
2. Install dependencies
3. Install Playwright browsers
4. Execute smoke tests
5. Execute regression tests
6. Execute API tests
7. Upload Playwright HTML reports

Workflow file location:

```plaintext
.github/workflows/playwright.yml
```

---

## Tech Stack

- Playwright
- JavaScript
- Node.js
- GitHub Actions

---

## Author

Christian Otarola