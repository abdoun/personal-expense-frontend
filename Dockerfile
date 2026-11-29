# Build the Angular application
FROM node:26-bookworm-slim AS build
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY angular.json tsconfig.json tsconfig.app.json tsconfig.spec.json browserslist ./
COPY src ./src

ARG API_URL=/api
RUN printf "export const environment = {\n  production: true,\n  apiUrl: '%s'\n};\n" "$API_URL" > src/environments/environment.prod.ts \
    && npm run build

# Serve the built app with nginx, proxying /api to the backend
FROM nginx:1.29-alpine
COPY nginx.conf.template /etc/nginx/templates/default.conf.template
COPY --from=build /app/dist/personal-expense/browser /usr/share/nginx/html

ENV API_UPSTREAM=http://host.docker.internal
ENV API_HOST=personal-expense.local
EXPOSE 80
