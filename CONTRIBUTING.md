# Contributing

This repository is a personal CV and GitHub profile. `AGENTS.md` is the canonical source for content rules and repository-specific workflow details; read it before editing. See [ARCHITECTURE.md](ARCHITECTURE.md) for how content becomes the CV, README, and published exports.

## Local setup

Use Node.js 26 (pinned in `.nvmrc`; run `nvm use`) and npm:

```sh
npm ci
```

The site does not currently require developer-supplied environment variables; `.env.example` documents that setup. Its GitHub Pages base path is configured in the project.

To enable the local pre-commit hook after `npm ci`, run `npm run hooks:install`. It runs `npm run validate` against the working tree and blocks the commit if checks fail. Hook installation sets `core.hooksPath` for the clone (shared by its linked worktrees); if you already use custom hooks, keep your setup and run `npm run validate` manually. CI runs validation whether or not you enable the hook.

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

If you change `apm.yml`, run `apm install` and commit the updated `apm.lock.yaml`. CI pins APM 0.42.0 and verifies the lock with `apm install --frozen` and `apm audit --ci`. The manifest currently uses repository-local tooling and declares no external agent packages.

## Reuse and licensing

See [LICENSE](LICENSE) for the rights notice. The repository does not grant an open-source license for its code or a reuse license for its CV content.
