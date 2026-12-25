# Roadmap

This file is the work list for the project. Each daily run takes the first
open item that fits one focused change, makes it on its own branch, and opens
a pull request.

## Phase 1: Foundation (done)

- [x] Next.js app with the App Router and TypeScript
- [x] Start page
- [x] Questions page with the 19 yes/no questions
- [x] README
- [x] CI: lint and build on each push

## Phase 2: Scoring engine in TypeScript

- [ ] Add the opportunity catalog as JSON in `src/data/catalog.json`
- [ ] Port the question-to-opportunity mapping from `ai-opportunity-audit`
- [ ] Port the scoring: fit, impact, effort, priority and quadrant
- [ ] Add a unit-test runner (Vitest) and a `npm test` script
- [ ] Add tests for the scoring rules
- [ ] Add tests for the question list (every signal key exists)
- [ ] Run the tests in CI

## Phase 3: Report

- [ ] Form that saves answers in the browser for the current visit
- [ ] Results page with the priority list
- [ ] Impact/effort chart (SVG)
- [ ] Printable report page (HTML)
- [ ] 30/60/90-day action plan section
- [ ] Persian, Swedish and English labels (i18n)

## Phase 4: Launch

- [ ] Deploy on Vercel with a public URL
- [ ] Add SEO metadata for each page
- [ ] Add an accessibility check (keyboard use, contrast, labels)
- [ ] Add a short user guide in the README
- [ ] Link the project from the profile README
