# Contributing

This repository is a personal CV and GitHub profile. `AGENTS.md` is the canonical source for content rules and repository-specific workflow details; read it before editing.

## Local setup

Use Node.js 24.2 or newer and npm:

```sh
npm ci
```

The site does not currently require developer-supplied environment variables. Its GitHub Pages base path is configured in the project.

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
