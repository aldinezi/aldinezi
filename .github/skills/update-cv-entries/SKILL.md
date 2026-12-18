---
name: update-cv-entries
description: Use when adding or editing skills or employment experience in this CV repository.
---

# Update CV entries

Use the repository's existing typed data model rather than changing the rendered layout for content-only updates.

## Skills

- Edit `src/data/skills.ts`.
- Add a skill to the most appropriate existing category; keep category IDs unchanged.
- Avoid duplicate entries and preserve the existing presentation style.

## Experience

- Edit `src/data/experience.ts`.
- Keep existing experience IDs unchanged and assign a unique ID to every new entry.
- Keep dated roles newest first by start year and month. Ties are allowed; undated summaries do not affect ordering.
- Use `end: null` for an ongoing role.
- Keep the ongoing role's title, company, client, links, stack, and role-specific text on that experience entry.

## Factual consistency and verification

- Use only facts confirmed by the user or already supported by repository content. Never invent dates, titles, achievements, metrics, or personal details.
- Check whether a changed fact also appears in `src/data/profile.ts`, README prose, metadata, or another CV section, and keep confirmed copies in sync.
- Keep personal prose outside generated README markers. After profile fact changes, run `npm run sync` and review the README diff.
- Run `npm run validate` and `npm run build`. Do not edit or commit generated `docs/` output.
