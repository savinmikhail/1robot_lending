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

For the Dockerized local app on `http://localhost:4321`, use Make targets:

```bash
make up
make down
make restart
make logs
make tag
```

`make up` creates `.env` from `.env.example` automatically when `.env` is missing.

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

## GitHub Actions

The repository includes two workflows:

- `.github/workflows/ci.yml`: runs on every branch push, tag push, and pull request
- `.github/workflows/deploy-tag.yml`: production deploy on tag push, with optional manual run by tag

### CI checks

CI performs only non-interactive checks that work in this repository:

- `npm ci`
- `npm run build`
- `docker build`
- smoke test against the built server for `/`, `/robots.txt`, and `/sitemap.xml`

### Tag deploy

Deploy is tag-based. The normal path is `make tag`, which creates the next semantic tag and pushes it to GitHub. A pushed tag automatically starts production deploy. Manual run by tag is still available from GitHub Actions.

Expected server-side setup:

- repository is already cloned on the server
- `.env` already exists on the server
- Docker and Docker Compose are installed
- the deploy user can run `docker compose`

Required GitHub Actions secrets:

```text
DEPLOY_HOST
DEPLOY_PORT
DEPLOY_USER
DEPLOY_PATH
DEPLOY_SSH_KEY
```

Expected values:

- `DEPLOY_HOST`: public IP or hostname of the server
- `DEPLOY_PORT`: SSH port, usually `22`
- `DEPLOY_USER`: SSH user used for deploys
- `DEPLOY_PATH`: absolute path to the repository on the server, for example `/opt/1robot`
- `DEPLOY_SSH_KEY`: private SSH key stored as a GitHub secret

`DEPLOY_SSH_KEY` can be stored in either of these formats:

- raw multiline private key including `-----BEGIN ...-----` and `-----END ...-----`
- base64-encoded private key

Examples:

```bash
cat ~/.ssh/id_ed25519
base64 -w0 ~/.ssh/id_ed25519
```

Deploy flow:

1. Ensure the working tree is clean.
2. Run `make tag`.
3. The target creates the next `vX.Y.Z` tag and pushes it to `origin`.
4. GitHub Actions starts `Deploy` automatically for that tag.
5. The workflow connects over SSH, fetches tags, checks out the selected tag on the server, and runs `make restart`.

Manual fallback:

1. Open GitHub Actions.
2. Run `Deploy`.
3. Enter the tag name.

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
