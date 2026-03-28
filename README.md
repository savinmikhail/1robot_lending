# 1robot

Landing page for `+1 Робот` built with Astro and a small server-side API for lead capture.

## Canonical Reference

This file is the canonical project reference for humans and agents.

Keep project facts here:
- product purpose
- architecture and stack
- local run commands
- environment variables
- deployment notes

`AGENTS.md` and `openspec/config.yaml` should stay short and point back to this file instead of duplicating project details.

## Product

- Business: robotics education center for children in Barnaul
- App type: single-page marketing website
- Runtime model: Astro server output with a Node adapter
- Backend surface: one API route, `POST /api/lead`, which sends submitted leads via SMTP

## Stack

- Node.js 22 in Docker
- Astro 6
- `@astrojs/node` standalone adapter
- `nodemailer` for form delivery
- `nginx` as reverse proxy in production

## Project Structure

- `src/pages/index.astro`: landing page and client-side form submission
- `src/pages/api/lead.ts`: SMTP-backed lead endpoint
- `src/data/site.ts`: site copy, contact data, prices, images, and other business content
- `astro.config.mjs`: Astro server configuration
- `Dockerfile`: multi-stage production image
- `docker-compose.yml`: local and server container orchestration
- `deploy/nginx.one-robot.conf.example`: example nginx reverse proxy config

## Environment Variables

Required for lead form delivery:

```env
SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASS=
MAIL_TO=
```

Optional:

```env
MAIL_FROM=
```

The app returns HTTP 500 on lead submission if required SMTP variables are missing.

## Local Development

Install dependencies:

```bash
npm ci
```

Run the dev server:

```bash
npm run dev
```

Build production output:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Deployment

Production pattern:

1. Build and run the app with Docker.
2. Bind the app to `127.0.0.1:4321`.
3. Put `nginx` in front of it on ports `80` and `443`.
4. Issue TLS certificates with `certbot`.

Minimal server assumptions:

- Ubuntu 22.04 or 24.04
- public IPv4
- DNS `A` record for the root domain pointing to the server
- optional `www` record if that hostname is used

Useful commands:

```bash
docker compose up -d --build
docker compose logs -f
curl http://127.0.0.1:4321
sudo nginx -t
sudo certbot --nginx -d your-domain.ru
```

## Content Updates

Most non-structural site changes belong in `src/data/site.ts`.

Update that file when changing:
- contact details
- hero copy
- FAQ
- course cards
- pricing
- image URLs

## Working Agreement

- Prefer small focused changes.
- Preserve the current visual language unless the task is a redesign.
- Do not introduce new infrastructure or services unless required.
- Keep deployment simple: Docker container plus `nginx`.
