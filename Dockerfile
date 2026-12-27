# ---- Build: Frontend (Vite) + PHP-Assets ----
FROM node:22-alpine AS build
WORKDIR /app
RUN corepack enable && corepack prepare pnpm@10.34.9 --activate
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile
COPY . .
RUN pnpm run build:php

# ---- Runtime: PHP ----
FROM php:8.3-cli-alpine
WORKDIR /app
COPY --from=build /app/dist-php ./dist-php
COPY php/router.php ./router.php
RUN mkdir -p data && chown -R www-data:www-data data
VOLUME /app/data
USER www-data
EXPOSE 8080
CMD ["php", "-S", "0.0.0.0:8080", "-t", "dist-php", "router.php"]
