# Enterprise Automation Framework

A Playwright + TypeScript test automation framework with role-based authentication,
multi-environment configuration, UI and API tests, Allure reporting and GitHub Actions CI.

It runs against two public practice apps, so anyone can clone it and run it:

- **UI:** [Sauce Demo](https://www.saucedemo.com), an e-commerce app with several user accounts
- **API:** [Restful Booker](https://restful-booker.herokuapp.com), a hotel booking API with token auth

## What it shows

| Feature | Where |
| --- | --- |
| Page Object Model with Playwright fixtures | `src/pages/`, `src/fixtures/index.ts` |
| Log in once per role, reuse the session (`storageState`) | `tests/auth.setup.ts`, `config/roles.ts` |
| Same tests run for multiple user roles (one project per role) | `playwright.config.ts` |
| Login and logout tests, including negative cases | `tests/auth/login-logout.spec.ts` |
| QA / UAT environments switched with one variable | `config/env.ts`, `env/*.env` |
| Environment-specific test data + generated data (Faker) | `test-data/`, `src/data/` |
| API tests: create, read, update, delete with token auth | `tests/api/`, `src/api/BookingApi.ts` |
| Cross-browser smoke run (Chromium, Firefox, WebKit) | `firefox` and `webkit` projects |
| Traces, screenshots and video on failure | `playwright.config.ts` |
| Allure + HTML reports | `allure-playwright` reporter |
| CI: parallel shards, nightly run, manual env choice | `.github/workflows/playwright.yml` |
| ESLint, Prettier, pre-commit checks | `eslint.config.mjs`, `.husky/` |

## Project structure

```
config/          environment loading and user roles
env/             qa.env, uat.env
src/
  api/           API clients
  data/          test data factory and loader
  fixtures/      custom Playwright fixtures (page objects, API clients)
  pages/         page objects
test-data/       environment-specific static data
tests/
  auth.setup.ts  logs in each role and saves the session
  auth/          login / logout tests (start signed out)
  ui/            UI tests (start signed in, run per role)
  api/           API tests
```

## Getting started

Requires Node.js 20 or later.

```bash
npm install                 # also creates package-lock.json: commit it, CI needs it
npx playwright install      # downloads the browsers
npm test                    # runs everything on the QA environment
```

Useful commands:

```bash
npm run test:uat            # run against UAT
npm run test:api            # API tests only
npm run test:smoke          # tests tagged @smoke
npx playwright test --project=standard-user --headed   # watch one role's UI tests
npm run report              # open the Playwright HTML report
npm run allure:generate && npm run allure:open          # Allure report (needs Java)
```

## Adding a role

1. Add the account to `config/roles.ts`.
2. Add a project for it in `playwright.config.ts` with its `storageState`.
3. Tag the tests it should run with `@all-roles`, or remove the `grep` to run everything.

## Adding an environment

1. Create `env/<name>.env` with that environment's URLs and credentials.
2. Add the name to `EnvName` in `config/env.ts` and to `test-data/products.json`.
3. Add it to the `test_env` options in the workflow.

Real credentials should not live in the repo: store them as GitHub Actions secrets.
Values set in the shell or CI override the `.env` files.
