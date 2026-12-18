# Repository instructions

- The GitHub profile is `README.md`. Edit CV skills in `src/data/skills.ts` and employment history in `src/data/experience.ts`; other CV sections are in `src/components/`. When a confirmed fact is shown in more than one place, keep them in sync. Don't invent dates, titles, achievements, or metrics, or add personal details without approval.
- Preserve the CV layout and print styles for content-only edits. Keep existing skill-category and experience IDs unchanged and assign unique IDs to new entries. List dated roles newest first by start month; ties are allowed and undated summaries do not affect ordering. Use `end: null` for an ongoing role.
- The ongoing experience supplies the role title, company, client, links, stack and role-specific text. Shared identity and headline fields live in `src/data/profile.ts`. Keep personal prose outside the generated README markers; review handwritten claims when facts change.
- Use Node 24.2+ and npm with `package-lock.json`. Run `npm ci`, then `npm run sync` after editing profile facts. Commit any README changes. `npm run validate` checks formatting, types, content and README drift without changing it; `npm test` runs only the script tests. `npm run build` prerenders and verifies the CV.
- `docs/` is ignored build output. Never edit or commit it. GitHub Actions builds and publishes it from `main`.
- The build generates `resume.json`, `resume.md`, `llms.txt`, and `sitemap.xml`. Keep personal contact details out of the extra exports. Case studies in `public/case-studies/` must use only publicly shareable facts.
