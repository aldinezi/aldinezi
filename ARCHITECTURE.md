# Architecture

This repository powers the GitHub profile README and a React CV published to GitHub Pages at `/aldinezi/`. The CV is a static site: it has no backend and requires no user-supplied environment variables.

## Content sources

| Source | Responsibility |
|---|---|
| [`src/data/profile.ts`](src/data/profile.ts) | Shared identity, headline, and canonical site URL. Derives the current role from employment history. |
| [`src/data/experience.ts`](src/data/experience.ts) | Employment history and current-role details. An ongoing role has `period.end: null`. |
| [`src/data/skills.ts`](src/data/skills.ts) | Skills grouped by category. |
| [`src/components/`](src/components/) | CV layout and sections, including content not held in the shared data. |
| [`public/case-studies/`](public/case-studies/) | Handwritten static case studies, copied to the build output. |

`npm run sync` validates the structured data and updates only the marked profile and current-role blocks in [`README.md`](README.md). The rest of the README is handwritten. `npm run validate` detects stale generated blocks without rewriting them. See [CONTRIBUTING.md](CONTRIBUTING.md) for the edit workflow.

## Build and delivery

1. [`scripts/build.mjs`](scripts/build.mjs) validates the content, builds the browser bundle with Vite, and renders the same React app into the HTML at build time. [`scripts/metadata.ts`](scripts/metadata.ts) supplies shared page metadata. The CV is readable without JavaScript; [`src/main.tsx`](src/main.tsx) hydrates the prerendered page to enable interactions.
2. The build writes `resume.json`, `resume.md`, `sitemap.xml`, and `llms.txt` alongside the CV. The resume exports use public profile facts and omit contact details. The sitemap lists canonical HTML pages; `llms.txt` links to the CV and available resources. All output goes to `docs/` by default. It is generated, ignored, and should never be edited or committed.
3. [GitHub Actions](.github/workflows/ci-pages.yml) validates and builds the site. Pull requests also run Playwright checks for rendering without JavaScript and interaction after hydration. The workflow publishes `docs/` from `main`, then checks the live CV, `resume.json`, `llms.txt`, and `sitemap.xml`.
