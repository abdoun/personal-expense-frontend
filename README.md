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

## Docker

Build and run the production image (multi-stage: Node 26 build → Nginx serve):

```sh
docker compose up -d --build
```

The app is available at `http://localhost:8080/` (override with `FRONTEND_PORT`).
Nginx serves the built Angular app and proxies `/api/*` to the backend, so the
browser never calls a different origin. By default it forwards to
`http://host.docker.internal` (the Docker host, where the backend listens on
port 80) with the `Host` header `personal-expense.local`, which the backend's
Apache vhost requires. Override `API_HOST` if your backend uses a different
vhost name. Set `API_UPSTREAM` to another URL if the backend runs elsewhere, for
example:

```sh
API_UPSTREAM=http://personal-expense-backend-webserver docker compose up -d --build
```

To bake a different API base path into the build, use `--build-arg API_URL=/api`.

## Authentication

Signing in stores the JWT in session storage. An HTTP interceptor adds `Authorization: Bearer <token>` to every API request; a 401 clears the session and redirects to the sign-in page.
