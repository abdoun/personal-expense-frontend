# Personal Expense Frontend

A small **demo** web app for recording daily payments and incomes, organizing
them into categories (food, transport, salary, bills, etc.), and reviewing
expenses.

This project is just an exercise in Angular and Symfony, running on a local home
server as a hobby. **Do not enter personal or real financial data** — use
fictional test values only; the database may be cleared at any time.

Built by **Abdullah Alaswad** ·
[www.abdullah-alaswad.link](https://www.abdullah-alaswad.link) ·
[info@abdullah-alaswad.link](mailto:info@abdullah-alaswad.link)

It works with the
[Personal Expense backend](https://github.com/abdoun/personal-expense-backend),
which provides a JWT-protected REST API. Source code:
[frontend repository](https://github.com/abdoun/personal-expense-frontend),
[backend repository](https://github.com/abdoun/personal-expense-backend).

## Stack

- Angular 22, TypeScript 6, RxJS 7
- Bootstrap 5.3
- ngx-webstorage 22 (session storage for the JWT)
- Vitest for unit tests

Node 26 or newer is required.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Home — introduction, feature overview, GitHub links, demo notice |
| `/categories` | Browse, add, edit and delete categories |
| `/expenses` | Browse, add, edit and delete expenses (also `/expenses/:pageNo`, `/expenses/category/:categoryId`) |
| `/reports` | Simple expense reports and charts by category, day, month and year |
| `/userarea` | Sign in, user details, and (when logged in) Account settings |
| `/signup` | Create an account directly |
| `/privacy` | Full privacy notes (DSGVO / GDPR and § 25 TDDDG) |
| `/contact` | GitHub links, email, demo privacy warning and a link to `/privacy` |

The footer links to `/privacy` and to the external
[imprint](https://abdullah-alaswad.link/impressum) on the author's main site.
The privacy notes are also available in German, Arabic and Turkish via the
language switcher; the German version is the legally binding one.

## Privacy and consent

The login token in `sessionStorage` is strictly necessary for the requested
login (§ 25(2) no. 2 TDDDG) and is used without a prompt. The language
preference in `localStorage` is **non-essential**, so on the first visit a
consent banner asks before it is stored (§ 25(1) TDDDG). The decision is kept
in `app-consent`; **Privacy settings** in the footer reopens the banner so the
choice can be changed or withdrawn, which also clears the saved language.
Declining never blocks use of the app.

The header hides **Sign up** when logged in and labels the auth link
**Login** / **My account** accordingly. `/signup` redirects to `/userarea` for
logged-in users.

## List endpoints and pagination

The expenses page uses the backend's server-side list API instead of slicing a
full result set in the browser. `GET /expenses/` and
`GET /expenses/category/:id` accept:

- `limit` — page size (1–100, default 50); the UI uses 5.
- `offset` — number of rows to skip (default 0).
- `sort` — `id` (default), `date_time`, `qty`, `category`, `notes` or `user`.
- `order` — `asc` (default) or `desc`.
- filters — `qty_min`, `qty_max`, `date_from`, `date_to`, `notes_like` (plus
  `id`, `user`, `category`, `qty`).

They return `{ total, limit, offset, items }`, where `total` is the number of
matching rows before pagination. The page number lives in the route
(`/expenses/:pageNo`, `/expenses/category/:categoryId/:pageNo`) and the filters
and sorting live in the query string, so a filtered page can be bookmarked and
shared. The category dropdown requests `limit=100`, the backend maximum.

`GET /categories/` and `GET /users/` follow the same response shape, so their
Angular services return `PaginatedResponse<T>` as well. The old `count`
endpoints still work but are no longer needed by the UI.

## Development server

```sh
npm install
npm start
```

Open `http://localhost:4200/`. The app reloads when source files change.

`proxy.conf.json` forwards `/api/*` to `http://personal-expense.local` and
strips the `/api` prefix, so the dev server works against the backend without
CORS issues and SPA routes such as `/categories` are never intercepted. The
dev API base URL is `/api` in `src/environments/environment.ts`.

## Build

```sh
npm run build
```

Artifacts are written to `dist/personal-expense/browser/`. Use
`npm run watch` for development builds.

## Unit tests

```sh
npm test          # watch mode (Vitest)
npm run test:ci   # single run
```

Tests use Angular's TestBed with the Vitest runner and global HTTP/session
providers from `src/test-providers.ts`.

## Docker

Create your local config from the example, then build and run the production
image (multi-stage: Node 26 build → Nginx serve):

```sh
cp .env.example .env   # then set FRONTEND_PORT and API_PORT for your server
docker compose up -d --build
```

- `FRONTEND_PORT` — host port for the app (container port is 80).
- `API_PORT` — host port where the backend is published (port 80 may be taken
  by another service such as CasaOS).

The app answers to any hostname (`server_name _`), so it works via
`http://<server-ip>:<FRONTEND_PORT>/`, a subdomain such as
`http://personal-expense.abdullah-alaswad.link:<FRONTEND_PORT>/`, and
`localhost` on the server itself.

Nginx serves the built Angular app and proxies `/api/*` to the backend published
on the Docker host on `API_PORT`, using the `host.docker.internal` host-gateway
alias. It intentionally does **not** proxy to the hostname in the incoming
request: behind Cloudflare that hostname is the public domain, which resolves
back to Cloudflare itself and makes API calls hang. The browser always calls a
same-origin `/api` URL, so CORS is not an issue. After changing `.env`, run
`docker compose up -d` again; to change the baked API base path, use
`--build-arg API_URL=/api`.

## Authentication

- `POST /users/signup` creates an account (`username`, `password`, `email`,
  optional `notes`) and signs the new user in automatically.
- `POST /users/signin` returns a JWT, stored in session storage. An HTTP
  interceptor adds `Authorization: Bearer <token>` to every API request except
  `/users/signin` and `/users/signup`; a 401 clears the session and redirects to
  `/userarea`.
- **Account settings** (visible when logged in) on `/userarea`:
  - `PATCH /users/password` — current password, new password, and a matching
    confirmation field.
  - `DELETE /users/{id}` — deletes the user's expenses, then categories, then
    the account, after password confirmation. The session is cleared and the
    login form is shown again.
