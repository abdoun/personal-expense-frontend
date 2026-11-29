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

Create your local config from the example, then build and run the production
image (multi-stage: Node 26 build → Nginx serve):

```sh
cp .env.example .env   # then set FRONTEND_PORT and API_PORT for your server
docker compose up -d --build
```

The app is available at `http://<server-ip>:<FRONTEND_PORT>/` and also answers
to any hostname pointed at that server (for example
`http://personal-expense.abdullah-alaswad.link:<FRONTEND_PORT>/`) — nginx uses
`server_name _`. Include the port unless you put a reverse proxy on port 80/443
in front of this container.

Nginx serves the built Angular app and proxies `/api/*` to **the same host/IP
the browser used**, on the backend's published port from `API_PORT` in `.env`
(port 80 may be taken by another service such as CasaOS):

- `http://<server-ip>:<FRONTEND_PORT>/` → API at `http://<server-ip>:<API_PORT>/`
- `http://personal-expense.abdullah-alaswad.link:<FRONTEND_PORT>/` → API at `http://personal-expense.abdullah-alaswad.link:<API_PORT>/`

So the browser always calls a same-origin `/api` URL (no CORS issue). Access via
the server's IP, subdomain, or `localhost` on the server itself — a dedicated
nginx server block forwards `localhost`/`127.0.0.1` to the backend through the
`host.docker.internal` host-gateway alias. After changing `API_PORT`, recreate
with `docker-compose up -d`.
To bake a different API base path into the build, use `--build-arg API_URL=/api`.

## Authentication

Open `/signup` directly, or use **Create an account** on the sign-in page at `/userarea`. It calls `POST /users/signup` with `username`, `password`, `email` and optional `notes`, then signs the new user in automatically.

When signed in, **Account settings** on `/userarea` allows changing the password (`PATCH /users/password`) and deleting the account (`DELETE /users/{id}`), both requiring the current password. Signing in stores the JWT in session storage. An HTTP interceptor adds `Authorization: Bearer <token>` to every API request except `/users/signin` and `/users/signup`; a 401 clears the session and redirects to the sign-in page.
