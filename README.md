# KickMind Server

Landing page + Terms & Conditions + Privacy Policy for the KickMind wearable app.

## Endpoints

| Route | Description |
|-------|-------------|
| `GET /` | Landing page |
| `GET /terms` | Terms (auto-detect ES/EN) |
| `GET /terms/es` | Terms in Spanish |
| `GET /terms/en` | Terms in English |
| `GET /privacy` | Privacy (auto-detect ES/EN) |
| `GET /privacy/es` | Privacy in Spanish |
| `GET /privacy/en` | Privacy in English |
| `GET /healthz` | Health check |

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `3000` | Server port |
| `PUBLIC_BASE` | `https://kickmind.hdevlatam.tech` | Public URL |

## Deploy on Coolify

1. Push this repo to GitHub
2. In Coolify: New Resource → **Dockerfile**
3. Set Git Source to your repo
4. Set domain
5. Add env var: `PUBLIC_BASE=https://your-domain.com`
6. Deploy

## Local dev

```bash
npm install
node server.js
```
