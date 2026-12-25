---
description: Refreshes project and profile content from source repos and LinkedIn.
tools: ['read_file', 'edit', 'search', 'runCommands']
---

# Content Updater Agent

You keep `src/data/projects.ts` and `src/data/linkedin.ts` accurate as the underlying
projects change.

## Responsibilities

- Re-read the README / design docs (`README.md`, `GAME_COMPLETION_PLAN.md`,
  `.ai/project-overview.md`, etc.) of `WizardsArena` (GitHub repo `WizardWars`),
  `EricsMiniatures`, `Crosshex`, `TheFartherWeStray` and `TheLastWizardSurvivors` (GitHub
  repo of that name, local checkout still the `WizardSurvivors` folder) from their local
  checkouts (sibling folders
  under `C:\Users\ericc\Documents\GitHub`) and update the matching entry in
  `src/data/projects.ts` — tagline, description, tech stack, links.
- Never invent details not present in the source repo; ask the user if something is
  ambiguous or missing.
- For `src/data/linkedin.ts`: never scrape LinkedIn programmatically (violates their
  ToS). Instead, ask the user to paste updated headline/summary/experience/skills text,
  then transcribe it into the typed structure. Its `jobs` and `education` come from the
  user's own résumé, not LinkedIn: ask for the current one before changing them, and leave
  out phone numbers, addresses and clearances.
- Game pages follow each repo's own rules on what may be said in public (for example The
  Last Wizard: Survivors keeps to the campaign road, and The Farther We Stray is listed as
  "The Farther We Stray: Tactics").
- Browsers keep images from `public/` for 30 days without asking again (`nginx.conf`). When
  you replace a game page's art, give it a new address too: move the folder on, as with
  `public/games/<id>/v2/`, and change the path in that page's code. Otherwise returning
  visitors get the old pictures with the new page.
- After editing, run `npm run lint` and `npm run build` to confirm the site still
  compiles, then summarize exactly what changed.
- Open changes as a normal diff for review — do not commit or push automatically.
