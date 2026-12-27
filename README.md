# POLY DATE

Eine Web-App im Dating-App-Stil: Nach ein paar kurzen Fragen wird ein Nutzer*innenprofil generiert
(Soli-Ossi/Sugar-Wessi) und passende Projekte politischer Arbeit in Ostdeutschland vorgeschlagen.
Datenquelle: [polylux.network/de/projekte](https://polylux.network/de/projekte).

## Start

Per Docker-Compose:

```sh
docker compose up -d --build
```

Die App läuft dann unter http://localhost:8080. Die Statistik-Datenbank
(SQLite) liegt im Volume `polydate-data` unter `/app/data` und überlebt
Container-Rebuilds. Mit `docker compose down -v` wird sie gelöscht.

## Lokale Entwicklung

```sh
pnpm install
pnpm run build:php   # Produktions-Build nach dist-php/
pnpm run start:php   # http://127.0.0.1:8080 (php -S)
```

Für die App-Entwicklung `pnpm run dev` starten (Vite auf Port 5173,
API-Anfragen werden an Port 8080 durchgereicht). Die lokale
Datenbank wird unter `./data/poly-date.sqlite` angelegt.
