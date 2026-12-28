// The games that take sign-ups for update emails. Keep in step with the `game` entries in
// src/data/projects.ts. In a file of its own so that the site's build can read it too.
//
// `comingSoon` is for a game whose page says "Coming soon". TAKING IT OFF LAUNCHES THE GAME: once
// that is deployed, everyone confirmed for it gets one "is out" email. So it comes off in the
// same change that puts the game's download (or its shop) on its page. The build stops if this
// and src/data/seo.ts disagree about a game (scripts/game-pages.ts), so it can't be forgotten.
export const GAMES = {
  drawfight: { name: 'DrawFight', repo: 'DrawFight' },
  drawpets: { name: 'DrawPets', repo: 'DrawPets', comingSoon: true },
  'the-last-wizard-survivors': {
    name: 'The Last Wizard: Survivors',
    repo: 'TheLastWizardSurvivors',
    comingSoon: true,
  },
  'wizard-wars': { name: 'Wizard Wars', repo: 'WizardWars', comingSoon: true },
  'the-farther-we-stray': {
    name: 'The Farther We Stray',
    repo: 'TheFartherWeStray',
    comingSoon: true,
  },
  crosshex: { name: 'Crosshex', repo: 'Crosshex', comingSoon: true },
}
