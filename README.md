# Saliway AI Audit (web)

A web app that helps small businesses find where AI can help them, and what to do first.
The visitor answers yes/no questions. The app then shows a priority list of AI opportunities.

This project is the web version of the `ai-opportunity-audit` tool.

## Status

- Phase 1 (done): Next.js app, start page, questions page, CI (lint and build).
- Phase 2 (next): port the scoring logic to TypeScript and add tests.
- Phase 3: report page (HTML and PDF) and translations (Swedish, Persian, English).
- Phase 4: polish, documentation, and public launch.

## Run locally

```bash
npm ci
npm run dev
```

Then open http://localhost:3000.

## Scripts

- `npm run dev`: start the development server.
- `npm run build`: build the app for production.
- `npm run lint`: check the code with ESLint.

## Stack

- Next.js (App Router) and TypeScript
- ESLint
- GitHub Actions for CI
