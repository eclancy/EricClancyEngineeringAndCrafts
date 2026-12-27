import dfTitleScreen from '../assets/projects/drawfight/title-screen.jpg'
import dfPoses from '../assets/projects/drawfight/poses.jpg'
import dfRooftops from '../assets/projects/drawfight/rooftops.jpg'
import dfLaser from '../assets/projects/drawfight/laser.jpg'
import dfBigShow from '../assets/projects/drawfight/big-show.jpg'
import dfCharacterSelect from '../assets/projects/drawfight/character-select.jpg'
import dpCuddle from '../assets/projects/drawpets/cuddle.jpg'
import dpHome from '../assets/projects/drawpets/home.jpg'
import dpDrawHead from '../assets/projects/drawpets/draw-head.jpg'
import dpHomeAtNight from '../assets/projects/drawpets/home-at-night.jpg'
import dpBathDay from '../assets/projects/drawpets/bath-day.jpg'
import tohmTitleScreen from '../assets/projects/the-last-wizard-survivors/title-screen.jpg'
import tohmForestSpells from '../assets/projects/the-last-wizard-survivors/forest-spells.jpg'
import tohmBossElderbark from '../assets/projects/the-last-wizard-survivors/boss-elderbark.jpg'
import tohmSketchbook from '../assets/projects/the-last-wizard-survivors/sketchbook.jpg'
import tohmLevelUp from '../assets/projects/the-last-wizard-survivors/level-up.jpg'
import wwTitleScreen from '../assets/projects/wizard-wars/title-screen.jpg'
import wwWoodlandBattle from '../assets/projects/wizard-wars/woodland-battle.jpg'
import wwMeteorStorm from '../assets/projects/wizard-wars/meteor-storm.jpg'
import wwFrostTundra from '../assets/projects/wizard-wars/frost-tundra.jpg'
import wwCharacterSelect from '../assets/projects/wizard-wars/character-select.jpg'
import tfwsTitleScreen from '../assets/projects/the-farther-we-stray/title-screen.jpg'
import tfwsLanternRow from '../assets/projects/the-farther-we-stray/lantern-row.jpg'
import tfwsGildedGardens from '../assets/projects/the-farther-we-stray/gilded-gardens.jpg'
import tfwsCountryMap from '../assets/projects/the-farther-we-stray/country-map.jpg'
import tfwsHomeBase from '../assets/projects/the-farther-we-stray/home-base.jpg'
import chTitleScreen from '../assets/projects/crosshex/title-screen.jpg'
import chUnderTheWell from '../assets/projects/crosshex/under-the-well.jpg'
import chGrandOrrery from '../assets/projects/crosshex/grand-orrery.jpg'
import chMaelstrom from '../assets/projects/crosshex/maelstrom.jpg'
import chTwoAtOneScreen from '../assets/projects/crosshex/two-at-one-screen.jpg'
import chChooseYourWizard from '../assets/projects/crosshex/choose-your-wizard.jpg'
import fcTitleScreen from '../assets/projects/flying-colors/title-screen.jpg'
import fcTrueColors from '../assets/projects/flying-colors/true-colors.jpg'
import fcRightAnswer from '../assets/projects/flying-colors/right-answer.jpg'
import fcFlashcards from '../assets/projects/flying-colors/flashcards.jpg'
import fcAllFlags from '../assets/projects/flying-colors/all-flags.jpg'
import emLogo from '../assets/projects/erics-miniatures/logo.png'
import emTerrain from '../assets/projects/erics-miniatures/terrain.jpg'
import emEscapeRealityFeature from '../assets/projects/erics-miniatures/escape-reality-feature.jpg'

export interface ProjectImage {
  src: string
  alt: string
  fit?: 'contain'
}

export interface Project {
  id: string
  name: string
  tagline: string
  description: string
  tech: string[]
  repoUrl?: string
  liveUrl?: string
  /** Label for the liveUrl button. Defaults to 'Live demo'. */
  liveLabel?: string
  /** Optional headline actions, rendered as standout buttons above the others. */
  callsToAction?: { href: string; label: string; emoji?: string }[]
  images?: ProjectImage[]
  /** Set for a game: it gets a page at /games/<id>, and copies already installed check
   *  /<id>/version.json for updates (see nginx.conf). Not downloadable from here until
   *  launch, so its page says "Coming soon" instead - unless it is `downloadable`. */
  game?: GameInfo
  /** Set for a game that plays in the browser, at this address on the site: its card links
   *  straight there, with no /games/<id> page, download or "Coming soon". Instead of `game`. */
  webGame?: string
}

export interface GameInfo {
  /** The eclancy/<repo> GitHub repo the game is built in. */
  repo: string
  /** e.g. '1–4 players, local' */
  players: string
  /** Longer than the card's description; one string per paragraph. */
  about: string[]
  /** Defaults to 'Windows'. */
  platform?: string
  /** Free to download now, from /<id>/download (public/<id>/download/): its page has a
   *  download button and the release history, its card a Play button. The builds are the
   *  `repo`'s GitHub Releases, so the repo must be public. */
  downloadable?: boolean
  /** A second headline action for the game page: a big button by the download or "Coming
   *  soon", and a band
   *  explaining it below the intro. */
  feature?: {
    title: string
    text: string
    href: string
    label: string
    emoji: string
    more?: { href: string; label: string }
  }
}

export const gamePath = (project: Project) => `/games/${project.id}`
export const downloadPath = (project: Project) => `/${project.id}/download`
/** Where a game runs, from its `platform` ('Windows and Android' -> ['Windows', 'Android']). */
export const platformsOf = (project: Project) =>
  project.webGame
    ? ['Web browser']
    : (project.game?.platform ?? 'Windows').split(/\s+and\s+|,\s*/)
/** Belongs with the games on the home page, whether it is downloaded or plays in the browser. */
export const isGame = (project: Project) => Boolean(project.game ?? project.webGame)

// Curated from each project's README / design docs. Refresh via the
// content-updater agent when a project's scope or stack changes.
export const projects: Project[] = [
  {
    id: 'drawfight',
    name: 'DrawFight',
    tagline: "A platform fighter where every character is a kid's drawing.",
    description:
      'Smash-style percent, knockback and stocks, with every fighter cut from a paper ' +
      'drawing and animated line for line.',
    tech: ['Godot 4.5', 'C#', '.NET 9'],
    repoUrl: 'https://github.com/eclancy/DrawFight',
    game: {
      repo: 'DrawFight',
      downloadable: true,
      platform: 'Windows and Linux',
      players: '1–4 players, local',
      feature: {
        title: 'Be in the game!',
        text:
          'Draw your own fighter on paper, snap a photo and send it in. Fighters sent in ' +
          'can end up in DrawFight: Triguy got in that way.',
        href: '/draw',
        label: 'Submit your fighter',
        emoji: '✏️',
        more: { href: '/draw/guide', label: 'Read the drawing guide first' },
      },
      about: [
        'You draw a character on paper. It gets cut into pieces, hung on a skeleton, and ' +
          "put in a fighting game. Then it runs, jumps, and knocks other people's drawings " +
          'off the screen.',
        'The drawing is never redrawn or cleaned up: the same pixels are rotated about their ' +
          'joints, so if a limb is lumpy, the limb is lumpy in the game. Every fighter rigs ' +
          'to one shared skeleton, so a new drawing is an afternoon of work, not a week.',
        'Smash-style percent, knockback and stocks, 17 moves per fighter, seven stages, and ' +
          'thirty art-supply items, from a giant pencil to a glitter bomb. Up to four players ' +
          'with Xbox pads or the keyboard, in teams or every fighter for themselves, against ' +
          'the computer on Easy, Medium or Hard, or through a story for every fighter.',
      ],
    },
    callsToAction: [
      {
        href: '/drawfight/download',
        label: 'Play DrawFight',
        emoji: '🎮',
      },
    ],
    images: [
      {
        src: dfTitleScreen,
        alt: 'DrawFight title screen on lined notebook paper: a punk rocker throws a punch at a construction worker holding a sledgehammer',
      },
      {
        src: dfRooftops,
        alt: 'DoomBot, a hand-drawn red robot, punches Circy, a yellow smiley face on stick legs, on the City Rooftops stage',
      },
      {
        src: dfLaser,
        alt: 'Circy fires a giant hand-drawn laser across the Open Plains while Triguy leaps over it',
      },
      {
        src: dfBigShow,
        alt: "DoomBot's fiery blast launches a burning Triguy across the Big Show concert stage",
      },
      {
        src: dfCharacterSelect,
        alt: 'Character select: six fighters drawn on paper cards',
      },
      {
        src: dfPoses,
        alt: 'One DrawFight stick figure shown in ten animation poses',
      },
    ],
  },
  {
    id: 'drawpets',
    name: 'DrawPets',
    tagline: 'Draw a creature, then watch it come alive.',
    description:
      'A virtual pet you draw part by part, then feed, play with and give a home of its ' +
      'own.',
    tech: ['Godot 4.5', 'GDScript', 'Windows', 'Android'],
    callsToAction: [
      {
        href: '/games/drawpets',
        label: 'See DrawPets',
        emoji: '🎮',
      },
    ],
    game: {
      repo: 'DrawPets',
      players: '1 player',
      platform: 'Windows, Linux and Android',
      about: [
        'Kids choose what their creature has - heads, arms, legs, wings, a tail, anything - ' +
          'and draw each part on its own sheet, starting from a red dot that marks where it ' +
          'joins on. They drag the parts onto the body and it comes alive: every kind of ' +
          'part has its own way of moving, so whatever they invent walks, flaps, wags and ' +
          'blinks the first time.',
        'Then it is theirs to look after. Pet it, feed it the food ' +
          'they drew for it, throw its favourite toy, take it on walks and give it a bath ' +
          'once a week. Toys and furniture behave by the words the kid picks for them - a ' +
          'bouncy ball gets fetched, a cozy bed is for napping. Pets never get sick, run ' +
          'away or die.',
        'Every picture in the game is a coloured-pencil or marker drawing, and there is no ' +
          'AI and no photos anywhere. A sibling of DrawFight, for Windows and for Android ' +
          'phones and tablets.',
      ],
    },
    images: [
      {
        src: dpCuddle,
        alt: 'A drawn creature alive in its meadow, hugging its teddy bear with a heart above it',
      },
      {
        src: dpDrawHead,
        alt: "Drawing a creature's head on its own sheet, starting from a red dot at the neck",
      },
      {
        src: dpHomeAtNight,
        alt: 'The pet asleep on its bed at night in a decorated yard with a trampoline and lamp',
      },
      {
        src: dpBathDay,
        alt: 'Bath day: the pet scrubbed with a soapy sponge in a bubbly tub',
      },
      {
        src: dpHome,
        alt: 'The DrawPets home screen, with the pet in its den and a Draw a new pet button',
      },
    ],
  },
  {
    id: 'the-last-wizard-survivors',
    name: 'The Last Wizard: Survivors',
    tagline: 'A roguelite auto-shooter in the Vampire Survivors mold.',
    description:
      'Build your wizard from 30 spells and survive the horde. Every sprite and sound is ' +
      'made by code.',
    tech: ['Godot 4.5', 'C#', '.NET 9'],
    game: {
      repo: 'TheLastWizardSurvivors',
      players: '1 player',
      platform: 'Windows, Linux and Android',
      about: [
        'You move; your spells fire themselves. Every run asks the same question: what did ' +
          'you pick, and where did you stand?',
        'Eight campaign chapters and nine bosses, with 30 spells, 7 wizards and 29 relics to ' +
          'build a run from. Every sprite and every sound was generated by code, pixel by ' +
          'pixel and sample by sample, with no painted art or recorded audio.',
        'One chapter, the Sketchbook, was drawn by kids: its eight enemies, its boss and ' +
          'a friendly dog that cannot be hurt are their drawings, used exactly as drawn.',
      ],
    },
    callsToAction: [
      {
        href: '/games/the-last-wizard-survivors',
        label: 'See The Last Wizard: Survivors',
        emoji: '🎮',
      },
    ],
    images: [
      {
        src: tohmTitleScreen,
        alt: 'The Last Wizard: Survivors title screen: a pixel-art wizard in a glowing golden circle in a moonlit forest',
      },
      {
        src: tohmForestSpells,
        alt: 'A wizard in the Enchanted Forest fires crossing scorching rays as meteors and black tentacles burst among a few skeletons and a ghost',
      },
      {
        src: tohmBossElderbark,
        alt: 'Boss fight with Elderbark, the Treant: a scorching ray and exploding meteors strike the giant tree',
      },
      {
        src: tohmSketchbook,
        alt: 'The Sketchbook chapter: ice spikes and chain lightning among crayon monsters drawn by children on lined paper',
      },
      {
        src: tohmLevelUp,
        alt: 'The level-up screen offering upgrades to Cone of Cold, Black Tentacles and Solar Flare',
      },
    ],
  },
  {
    id: 'wizard-wars',
    name: 'Wizard Wars',
    tagline: 'A wizard battle arena for up to four players.',
    description:
      'Fire, frost, earth or lightning: be the last wizard standing, or team up in ' +
      'Green vs Pink.',
    tech: ['Godot 4.5', 'C#', '.NET 9'],
    repoUrl: 'https://github.com/eclancy/WizardWars',
    game: {
      repo: 'WizardWars',
      platform: 'Windows and Linux',
      players: '1–4 players, local',
      about: [
        'Pick a wizard of fire, frost, earth or electricity and fight to be the last one ' +
          'standing, or team up in Green vs Pink. Playing alone? You face a computer wizard ' +
          'on Easy, Normal or Hard.',
        'Each wizard has a free basic attack, three abilities and an ultimate that charges as ' +
          'you fight. Everyone joins from Character Select with a controller, and player one ' +
          'can use the keyboard.',
      ],
    },
    callsToAction: [
      {
        href: '/games/wizard-wars',
        label: 'See Wizard Wars',
        emoji: '🎮',
      },
    ],
    images: [
      {
        src: wwTitleScreen,
        alt: 'Wizard Wars title screen: four cartoon wizards rise from an open spellbook',
      },
      {
        src: wwWoodlandBattle,
        alt: 'Four wizards battle in the Woodland arena, one frozen in ice, one crackling with lightning',
      },
      {
        src: wwMeteorStorm,
        alt: 'A Meteor Storm ultimate explodes on the Storm Plateau beside lightning rods and an earthquake ring',
      },
      {
        src: wwFrostTundra,
        alt: 'A battle on the Frost Tundra stage with an ice patch, a mud patch and flames',
      },
      {
        src: wwCharacterSelect,
        alt: 'Character Select with four players joined and their wizards locked in',
      },
    ],
  },
  {
    id: 'the-farther-we-stray',
    name: 'The Farther We Stray',
    tagline: 'Catch strays, breed your beasts, and lead them into battle.',
    description:
      'Turn-based tactics on isometric maps, where every creature is generated: no two ' +
      'beasts, and no two squads, are alike.',
    tech: ['Godot 4.5', 'C#', '.NET 9'],
    game: {
      repo: 'TheFartherWeStray',
      players: '1 player',
      platform: 'Windows and Android',
      about: [
        'Catch strays, breed and train your beasts, and lead them in turn-based battles on ' +
          'isometric maps, from your farmyard home out to a gilded city and the undercity ' +
          'beneath it.',
        'Every creature is built from a seed and drawn by code, from its body and parts to ' +
          'its element and temper. Its parts are its gear, and its body decides which of 51 ' +
          'jobs it can learn. Breed two beasts for a child that takes after both, or graft ' +
          'on parts and machine augments at the lab.',
        'Take contracts around the country, duel rival tamers and fight in the coliseum. ' +
          'An early build: the story is still being written, and the game keeps itself up ' +
          'to date as it grows. On Android it plays held sideways, with a game pad on screen.',
      ],
    },
    callsToAction: [
      {
        href: '/games/the-farther-we-stray',
        label: 'See The Farther We Stray',
        emoji: '🎮',
      },
    ],
    images: [
      {
        src: tfwsTitleScreen,
        alt: 'The Farther We Stray title screen: four beasts on a farmyard path beside the menu',
      },
      {
        src: tfwsLanternRow,
        alt: 'A battle on Lantern Row: beasts fight among the undercity rooftops, neon signs and streetlights',
      },
      {
        src: tfwsGildedGardens,
        alt: 'A battle in the Gilded Gardens of the city above, among fountains, hedges and tiled roofs',
      },
      {
        src: tfwsCountryMap,
        alt: 'The country map: the ranch, the gilded city and the undercity, with the contracts on offer at Lantern Row',
      },
      {
        src: tfwsHomeBase,
        alt: 'The home base: the tamer in the farmyard, with the beasts in their pens and stations to walk to',
      },
    ],
  },
  {
    id: 'crosshex',
    name: 'Crosshex',
    tagline: 'A first-person hero shooter where everybody is a wizard.',
    description:
      'Eleven wizards with spells of their own, a twelve-night story for up to four, and ' +
      'seven more ways to duel.',
    tech: ['Godot 4.5', 'C#', '.NET 9'],
    game: {
      repo: 'Crosshex',
      players: '1–8 players, online, or 2 at one screen',
      platform: 'Windows',
      about: [
        'Something under the well has the old archmages, and wants the rest. The Thirteenth ' +
          'Night is a story of twelve nights, for one to four: with friends online, or two of ' +
          'you at one screen, and the computer plays whoever is missing. Leave a hex on an ' +
          'enemy, and a spell from somebody else sets it off.',
        'Eleven wizards, and no two play alike. One flies and rains fire, one looks through ' +
          'her staff to shoot across the map, one takes back what has just happened, and one ' +
          'keeps a list of everybody who falls. Each has eight spells to choose from, ways to ' +
          'bend them, and a skill tree for the story.',
        'Seven other modes on eleven maps, from one-on-one duels to a four-against-four siege ' +
          'with a stone golem, against the computer on Easy, Normal or Hard or with up to ' +
          'eight online. It plays with keyboard and mouse or a controller.',
      ],
    },
    callsToAction: [
      {
        href: '/games/crosshex',
        label: 'See Crosshex',
        emoji: '🎮',
      },
    ],
    images: [
      {
        src: chTitleScreen,
        alt: 'Crosshex title screen: eleven wizards stand on a chessboard courtyard under a purple evening sky',
      },
      {
        src: chUnderTheWell,
        alt: 'The last night of the story: two wizards cross their spells on an enemy at the bottom of the well',
      },
      {
        src: chTwoAtOneScreen,
        alt: 'Two players at one screen, one view above the other, fight their way through a village at dusk',
      },
      {
        src: chGrandOrrery,
        alt: "Looking through the golden rings of a star wizard's staff at a storm wizard across the Grand Orrery",
      },
      {
        src: chMaelstrom,
        alt: "A water wizard calls up a whirlpool in the undertakers' village, among skeletons and a frost wizard",
      },
      {
        src: chChooseYourWizard,
        alt: 'Choosing a wizard: Lyra, the star wizard, with her spells listed and the other ten below',
      },
    ],
  },
  {
    id: 'flying-colors',
    name: 'Flying Colors',
    tagline: 'Guess the flag from nothing but its colors.',
    description:
      'A flag quiz on a theater stage, full of look-alikes. 344 flags, from countries to ' +
      'pride flags, with flashcards to learn them.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    webGame: '/flying-colors',
    callsToAction: [
      {
        href: '/flying-colors',
        label: 'Play Flying Colors',
        emoji: '🎮',
      },
    ],
    images: [
      {
        src: fcTitleScreen,
        alt: 'Flying Colors title: the name above a theater stage with rainbow curtains and an audience',
      },
      {
        src: fcTrueColors,
        alt: 'A question: pink, yellow and blue curtains, and four tickets to choose the flag from',
      },
      {
        src: fcRightAnswer,
        alt: 'A right answer: the curtains open on the pansexual flag while the audience waves small ones',
      },
      {
        src: fcFlashcards,
        alt: 'A flashcard for Norway, with the flags of Iceland, Denmark, Norway and Finland to pick from',
      },
      {
        src: fcAllFlags,
        alt: 'The reference page: a wall of pride flags with a search box',
      },
    ],
  },
  {
    id: 'erics-miniatures',
    name: "Eric's Miniatures",
    tagline: 'A showcase for hand-painted miniatures.',
    description:
      'Painted miniatures, custom terrain and other handmade art, on a site of its own.',
    tech: ['React', 'TypeScript', 'Material UI', 'SASS'],
    repoUrl: 'https://github.com/eclancy/EricsMiniatures',
    liveUrl: 'https://ericsminiatures.com',
    liveLabel: 'Visit site',
    images: [
      { src: emLogo, alt: "Eric's Miniatures logo", fit: 'contain' },
      {
        src: emEscapeRealityFeature,
        alt: "Eric's Miniatures Art That Escapes Reality feature",
      },
      { src: emTerrain, alt: "Eric's Miniatures Custom Built Terrain page" },
    ],
  },
]
