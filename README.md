Playwright POM Framework (JavaScript)

Setup

1. Copy `.env.example` to `.env` and fill `BASE_URL`, `USERNAME`, `PASSWORD`.

2. Install dependencies and browsers:

```bash
npm install
npm run install-browsers
```

Run tests

```bash
npm test
```

Project Structure

```
├── src/
│   ├── pages/          # Page Object Model (Locators & Methods)
│   ├── tests/          # Test specs (.spec.js)
│   ├── utils/          # Helpers (Data generators, API clients, Logger)
│   ├── helpers/        # Assertions, wait utilities
│   └── fixtures/       # Custom Playwright fixtures
├── test-data/          # JSON files for test data (users, environments)
├── playwright.config.js # Master Playwright configuration
├── .env.example        # Environment variables template
└── package.json
```

Key Files

- `src/pages/basePage.js` - Base class for all page objects
- `src/pages/loginPage.js` - Login page with selectors and methods
- `src/tests/login.spec.js` - Example login test
- `test-data/environments.json` - Environment configs (QA, Staging, Prod)
- `test-data/users.json` - Test user data
- `src/fixtures/auth.fixture.js` - Pre-authenticated context fixture

Notes

- Replace the example selectors in `src/pages/*.js` with selectors from your application.
- Update `test-data/environments.json` with your actual URLs and credentials.
- `playwright.config.js` reads `BASE_URL` from `.env` or uses test-data.
