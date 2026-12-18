# Contributing

This repository is a personal CV and GitHub profile. `AGENTS.md` is the canonical source for content rules and repository-specific workflow details; read it before editing.

## Local setup

Use Node.js 26 (pinned in `.nvmrc`; run `nvm use`) and npm:

```sh
npm ci
```

The site does not currently require developer-supplied environment variables; `.env.example` documents that setup. Its GitHub Pages base path is configured in the project.

## Updating CV content

- Add or edit skills in `src/data/skills.ts`.
- Add or edit employment history in `src/data/experience.ts`.
- Keep confirmed facts in sync with any other place they appear. Do not invent dates, titles, achievements, or metrics.
- After changing profile facts, run `npm run sync` and review the README changes.

## Verify changes

```sh
npm run validate
npm run build
```

`npm run validate` checks formatting, types, content rules, README drift, and script tests. The build prerenders the CV and generates its machine-readable exports. `docs/` is generated output: do not edit or commit it.

Run `npx playwright install chromium` once, then `npm run test:browser` after a build to run the mobile Chromium smoke tests locally. CI runs them on pull requests and checks the public CV and discovery endpoints after Pages deploys.

If you use [Agent Package Manager](https://microsoft.github.io/apm/), `apm run validate` runs the same validation command. `apm.yml` uses repository-local tooling and declares no external agent packages.

## Reuse and licensing

The repository does not currently publish a software license. A future licensing decision should specify which source files it covers separately from the CV text, case studies, photographs, and other assets.
