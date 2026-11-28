# Personal Expense Frontend

Dailyexpense is a web app for recording daily payments and incomes, organizing them into categories (food, transport, salary, bills, etc.), and reviewing your expenses.

It works with the [Personal Expense backend](https://github.com/abdoun/personal-expense-backend), which provides a JWT-protected REST API.

## Stack

- Angular 22, TypeScript 6, RxJS 7
- Bootstrap 5.3
- ngx-webstorage 22 (session storage for the JWT)

Node 26 or newer is required.

## Development server

```sh
npm install
npm start
```

Open `http://localhost:4200/`. The app reloads when source files change.

`proxy.conf.json` forwards `/api/*` to `http://personal-expense.local` (stripping the `/api` prefix), so the dev server works against the backend without CORS issues and SPA routes such as `/categories` are never intercepted. For a production build the API host comes from `src/environments/environment.prod.ts`.

## Build

```sh
npm run build
```

Artifacts are written to `dist/personal-expense/`. Use `npm run watch` for development builds.

## Unit tests

```sh
npm test          # watch mode (Vitest)
npm run test:ci   # single run
```

Tests use Angular's TestBed with the Vitest runner and global HTTP/session providers from `src/test-providers.ts`.

## Authentication

Signing in stores the JWT in session storage. An HTTP interceptor adds `Authorization: Bearer <token>` to every API request; a 401 clears the session and redirects to the sign-in page.
