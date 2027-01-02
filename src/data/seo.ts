// What search engines and link previews show for each page: its title, description and the
// structured data that tells Google what the page is about. scripts/game-pages.ts writes it
// into the HTML at build time (previewers and most crawlers don't run JavaScript), and the
// game pages read their titles from here so the tab never disagrees with the HTML.
//
// No imports: vite.config.ts loads this through scripts/game-pages.ts, outside the app build.

export const ORIGIN = 'https://ecec.dev'

export interface PageSeo {
  /** Under about 60 characters, or Google cuts it short. */
  title: string
  /** Under about 155 characters, for the same reason. */
  description: string
}

export interface GameSeo extends PageSeo {
  name: string
  /** The preview image, public/<id>/download/title-screen.jpg. Most download pages are gone,
   *  but their pictures stay where they were: shared links already point at them. The game's
   *  art, without the title screen's menu. */
  image: { width: number; height: number; alt: string }
  /** Goes up when that picture changes: browsers and chat apps keep one for a month or more. */
  imageVersion?: number
  genre: string[]
  platforms: string[]
  players: { min: number; max: number }
  /** Free to download now, from /<id>/download (GameInfo.downloadable). */
  free?: boolean
}

const person = {
  '@type': 'Person',
  name: 'Eric Clancy',
  url: `${ORIGIN}/`,
}

export const homeSeo: PageSeo = {
  title: 'Eric Clancy – Full-Stack Developer & Game Maker | ECEC',
  description:
    'Eric Clancy is a full-stack developer and technical lead who builds with AI. See ' +
    'his games, from DrawFight to The Farther We Stray.',
}

export const homeStructuredData = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'ECEC',
    alternateName: 'Eric Clancy Engineering & Crafts',
    url: `${ORIGIN}/`,
  },
  {
    '@context': 'https://schema.org',
    ...person,
    jobTitle: 'Full Stack Developer, Technical Lead & AI Specialist',
    email: 'mailto:eric@ecec.dev',
    sameAs: ['https://github.com/eclancy', 'https://www.linkedin.com/in/ericclancy/'],
  },
]

export const gameSeo: Record<string, GameSeo> = {
  drawfight: {
    name: 'DrawFight',
    title: "DrawFight – Free Fighting Game Made of Kids' Drawings",
    description:
      "A Smash-style fighting game where every fighter is a kid's drawing. Free for " +
      'Windows and Linux, for 1 to 4 players with controllers or the keyboard.',
    image: { width: 1200, height: 675, alt: 'The DrawFight title screen.' },
    genre: ['Fighting', 'Platform fighter'],
    platforms: ['Windows', 'Linux'],
    players: { min: 1, max: 4 },
    free: true,
  },
  drawpets: {
    name: 'DrawPets',
    title: 'DrawPets – Draw Your Own Virtual Pet',
    description:
      'A virtual pet you draw part by part, then watch come alive and look after. No ads ' +
      'and no AI. Coming soon; play it in your browser now.',
    image: { width: 1200, height: 675, alt: 'The DrawPets title screen.' },
    genre: ['Virtual pet', 'Drawing'],
    platforms: ['Windows', 'Linux', 'Android', 'Web browser'],
    players: { min: 1, max: 1 },
  },
  'the-last-wizard-survivors': {
    name: 'The Last Wizard: Survivors',
    title: 'The Last Wizard: Survivors – Roguelite Spell Shooter',
    description:
      'A dark wizard took every rival and missed one: you. A roguelite auto-shooter with ' +
      '45 spells. Coming soon; play a 30-second demo now.',
    image: {
      width: 1200,
      height: 675,
      alt: 'The title screen of The Last Wizard: Survivors.',
    },
    genre: ['Roguelite', 'Shooter'],
    platforms: ['Windows', 'Linux', 'Android'],
    players: { min: 1, max: 1 },
  },
  'wizard-wars': {
    name: 'Wizard Wars',
    title: 'Wizard Wars – Free 4-Player Wizard Battle Game',
    description:
      'Seven wizards, 35 spells and six arenas: a wizard battle game for up to four ' +
      'players on one screen. Free for Windows and Linux.',
    image: {
      width: 1200,
      height: 675,
      alt: 'Wizard Wars: four cartoon wizards on a crystal ball, in front of a spellbook.',
    },
    imageVersion: 2,
    genre: ['Party', 'Battle arena'],
    platforms: ['Windows', 'Linux'],
    players: { min: 1, max: 4 },
    free: true,
  },
  'the-farther-we-stray': {
    name: 'The Farther We Stray: Tactics',
    title: 'The Farther We Stray: Tactics – Creature Battle Game',
    description:
      'Catch strays, breed and train your beasts, and lead them in turn-based tactics ' +
      'battles. Coming soon.',
    image: {
      width: 1200,
      height: 675,
      alt: 'The Farther We Stray: Tactics: a hooded tamer and three beasts before a golden city at dusk.',
    },
    imageVersion: 3,
    genre: ['Tactics', 'Creature collector'],
    platforms: ['Windows', 'Android'],
    players: { min: 1, max: 1 },
  },
  crosshex: {
    name: 'Crosshex',
    title: 'Crosshex – First-Person Wizard Hero Shooter',
    description:
      'Eleven wizards, a twelve-night co-op story and seven more modes, online or two at ' +
      'one screen. Coming soon.',
    image: {
      width: 1200,
      height: 675,
      alt: 'Crosshex: a storm wizard in purple and a fire wizard in red cross their staffs under a crescent moon.',
    },
    imageVersion: 5,
    genre: ['Hero shooter', 'First-person shooter'],
    platforms: ['Windows'],
    players: { min: 1, max: 8 },
  },
}

/** The address of a game's preview image. */
export const gameImage = (id: string, { imageVersion }: GameSeo) =>
  `${ORIGIN}/${id}/download/title-screen.jpg${imageVersion ? `?v=${imageVersion}` : ''}`

/** A game page's schema.org VideoGame, for Google to read what the game is. */
export function gameStructuredData(id: string, game: GameSeo) {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoGame',
    name: game.name,
    description: game.description,
    url: `${ORIGIN}/games/${id}`,
    image: gameImage(id, game),
    author: person,
    genre: game.genre,
    gamePlatform: game.platforms,
    applicationCategory: 'GameApplication',
    operatingSystem: game.platforms.filter((p) => p !== 'Web browser').join(', '),
    numberOfPlayers: {
      '@type': 'QuantitativeValue',
      minValue: game.players.min,
      maxValue: game.players.max,
    },
    playMode: game.players.max > 1 ? ['SinglePlayer', 'MultiPlayer'] : ['SinglePlayer'],
    ...(game.free && {
      downloadUrl: `${ORIGIN}/${id}/download`,
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    }),
  }
}
