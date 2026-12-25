import dfTitleScreen from '../assets/projects/drawfight/title-screen.jpg'
import dfPoses from '../assets/projects/drawfight/poses.jpg'
import dfRooftops from '../assets/projects/drawfight/rooftops.jpg'
import dfLaser from '../assets/projects/drawfight/laser.jpg'
import dfBigShow from '../assets/projects/drawfight/big-show.jpg'
import dfCharacterSelect from '../assets/projects/drawfight/character-select.jpg'
import cxCover from '../assets/projects/crosshex/cover.jpg'
import cxEmberforge from '../assets/projects/crosshex/emberforge.jpg'
import cxPlate from '../assets/projects/crosshex/emberforge-plate.jpg'
import cxRune from '../assets/projects/crosshex/rune-awakens.jpg'
import cxFarSight from '../assets/projects/crosshex/far-sight.jpg'
import cxGravityWell from '../assets/projects/crosshex/gravity-well.jpg'
import cxGolem from '../assets/projects/crosshex/golem-march.jpg'
import cxStory from '../assets/projects/crosshex/thirteenth-night.jpg'
import dpCuddle from '../assets/projects/drawpets/cuddle.jpg'
import dpHome from '../assets/projects/drawpets/home.jpg'
import dpDrawHead from '../assets/projects/drawpets/draw-head.jpg'
import dpHomeAtNight from '../assets/projects/drawpets/home-at-night.jpg'
import dpBathDay from '../assets/projects/drawpets/bath-day.jpg'
import tohmTitleScreen from '../assets/projects/the-last-wizard-survivors/title-screen.jpg'
import tohmForestSpells from '../assets/projects/the-last-wizard-survivors/forest-spells.jpg'
import tohmBossElderbark from '../assets/projects/the-last-wizard-survivors/boss-elderbark.jpg'
import tohmBrokenCircle from '../assets/projects/the-last-wizard-survivors/broken-circle.jpg'
import tohmFrozenWaste from '../assets/projects/the-last-wizard-survivors/frozen-waste.jpg'
import tohmWorldMap from '../assets/projects/the-last-wizard-survivors/world-map.jpg'
import tohmLevelUp from '../assets/projects/the-last-wizard-survivors/level-up.jpg'
import wwTitleScreen from '../assets/projects/wizard-wars/title-screen.jpg'
import wwWoodlandBattle from '../assets/projects/wizard-wars/woodland-battle.jpg'
import wwSwampUltimates from '../assets/projects/wizard-wars/swamp-ultimates.jpg'
import wwKingOfTheRune from '../assets/projects/wizard-wars/king-of-the-rune.jpg'
import wwCharacterSelect from '../assets/projects/wizard-wars/character-select.jpg'
import tfwsTitleScreen from '../assets/projects/the-farther-we-stray/title-screen.jpg'
import tfwsLanternRow from '../assets/projects/the-farther-we-stray/lantern-row.jpg'
import tfwsGildedGardens from '../assets/projects/the-farther-we-stray/gilded-gardens.jpg'
import tfwsCountryMap from '../assets/projects/the-farther-we-stray/country-map.jpg'
import tfwsHomeBase from '../assets/projects/the-farther-we-stray/home-base.jpg'
import tfwsColiseum from '../assets/projects/the-farther-we-stray/coliseum.jpg'
import tfwsOpening from '../assets/projects/the-farther-we-stray/opening.jpg'
import tfwsParty from '../assets/projects/the-farther-we-stray/party.jpg'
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
  (project.game?.platform ?? 'Windows').split(/\s+and\s+|,\s*/)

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
      players: '1–4 players, local or online',
      feature: {
        title: 'Be in the game!',
        text:
          'Draw your own fighter on paper, snap a photo and send it in, or draw one in the ' +
          'game itself. Fighters sent in can end up in DrawFight: Triguy got in that way.',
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
          'thirty art-supply items, from a giant pencil to a glitter bomb. Up to four players, ' +
          'in teams or every fighter for themselves, against the computer on Easy, Medium or ' +
          'Hard, or through a story for every fighter. Play on one screen, or start a game ' +
          'online and share its room code.',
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
    id: 'crosshex',
    name: 'Crosshex',
    tagline: 'First-person wizard duels.',
    description:
      'Eleven wizards, each with a staff, five spells and a rule of their own. Settle it ' +
      'on eleven maps, or play the story with up to three friends.',
    tech: ['Godot 4.5', 'C#', '.NET 9'],
    game: {
      repo: 'Crosshex',
      players: '1–8 players, on one network or online',
      platform: 'Windows',
      about: [
        'You see it through the wizard’s own eyes: staff in one hand, trouble in the other. ' +
          'Fly over the forge as Brandt, hold a wall of ice in front of your friends as ' +
          'Brynja, or lay constellations to walk people into as Lyra.',
        'Most spells can be bent two ways, so that one thing gets better and another worse, ' +
          'and every wizard has other spells to put on the same buttons. You earn them by ' +
          'playing.',
        'Play alone against the computer, or host a match and send your friends a code. An ' +
          'early build: the numbers are still moving, and the story is a first draft.',
      ],
    },
    callsToAction: [{ href: '/games/crosshex', label: 'See Crosshex', emoji: '🎮' }],
    images: [
      {
        src: cxCover,
        alt: 'Crosshex cover art: Lyra aims through a golden lyre-shaped crosshair, with Brandt flying on fire and Tesk throwing lightning behind the gold logo',
      },
      {
        src: cxEmberforge,
        alt: 'Seen from the fire wizard’s eyes: a flaming staff and a fireball in hand, above an iron plate hung on chains over lava with wizards fighting on it',
      },
      {
        src: cxPlate,
        alt: 'A close fight at Emberforge: fireballs and a green beam crossing as an enemy necromancer and a shadow wizard trade blows',
      },
      {
        src: cxFarSight,
        alt: 'Looking through Lyra’s golden lyre staff: three rings close around Ambrose, a skeletal wizard in a top hat',
      },
      {
        src: cxGravityWell,
        alt: 'Moonwell Court at dusk: Lyra’s Gravity Well, a small dark star, pulls streaks of light in around Ambrose',
      },
      {
        src: cxRune,
        alt: 'Emberforge from the air: the rune awakens in gold beside a pool of lava as fireballs fall',
      },
      {
        src: cxGolem,
        alt: 'Golem March on the Sunscar: a huge mossy stone golem walks beside Brynja through a red desert canyon, seen from Tesk’s eyes',
      },
      {
        src: cxStory,
        alt: 'The Thirteenth Night: inside the hollow tree Wren calls the Great Beast, while Grumbold says his cousin lives on that root',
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
      'A dark wizard took every wizard who might rival him, and missed one. Build a run ' +
      'from 42 spells, survive the horde, and free the others.',
    tech: ['Godot 4.5', 'C#', '.NET 9'],
    game: {
      repo: 'TheLastWizardSurvivors',
      players: '1 player',
      platform: 'Windows, Linux and Android',
      about: [
        'You move; your spells cast themselves. Each run is fifteen minutes against a horde ' +
          'that never stops growing, and what it asks is what you chose and where you stood.',
        'Thirteen chapters lie between you and the dark wizard, each with its own creatures ' +
          'and a boss of its own. The others he took are still held along the way, wizards ' +
          'out of history and legend. Free one, and they join you with their own spell and ' +
          'their own way to fight.',
        'Spells change shape at levels four and eight, and some combine into new ones. ' +
          'Between runs there are relics that complete into sets, secrets in every chapter, ' +
          'and new spells to earn.',
        'Scripts written for the game turn every picture, some of them painted with an image ' +
          'model, into one palette of pixel art. All the sound and music is synthesised by code.',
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
        alt: 'The Last Wizard: Survivors title screen: a white-bearded wizard in blue and gold robes holds up a glowing staff in a ring of golden runes',
      },
      {
        src: tohmForestSpells,
        alt: 'The Enchanted Forest: meteors crater the ground around a crowd of creatures as a long violet lance cuts through them',
      },
      {
        src: tohmBossElderbark,
        alt: 'Boss fight with Elderbark, the Treant: its roots spread across the forest floor as rays, a void lance and a cone of cold strike',
      },
      {
        src: tohmBrokenCircle,
        alt: 'The Broken Circle at night: a wizard in gold spins blades of wind and lightning through a crowd of standing stones',
      },
      {
        src: tohmFrozenWaste,
        alt: 'The Frozen Waste: a breaking wave and fireballs meet a horde among snow-covered pines',
      },
      {
        src: tohmWorldMap,
        alt: 'The world map, part of it still dark: a waterfall and a road down to the Blighted Swamp, chapter five of thirteen, held by Mother Rot',
      },
      {
        src: tohmLevelUp,
        alt: 'The level-up screen: three parchment cards offering Chain Lightning, Cinderbreath and Fireball',
      },
    ],
  },
  {
    id: 'wizard-wars',
    name: 'Wizard Wars',
    tagline: 'A wizard battle arena for up to four players.',
    description:
      'Seven wizards, from fire and frost to shadow and wind: be the last one standing, ' +
      'team up in Gold vs Pink, or hold the rune.',
    tech: ['Godot 4.5', 'C#', '.NET 9'],
    repoUrl: 'https://github.com/eclancy/WizardWars',
    game: {
      repo: 'WizardWars',
      platform: 'Windows and Linux',
      players: '1–4 players, local',
      about: [
        'Pick a wizard of fire, frost, earth, electricity, shadow, nature or wind and fight ' +
          'to be the last one standing, or team up in Gold vs Pink. In King of the Rune, the ' +
          'first to hold the glowing circle alone for 20 seconds takes the round. Playing ' +
          'alone? You face a computer wizard on Easy, Normal or Hard.',
        'Each wizard has a free basic attack, three abilities and an ultimate that charges as ' +
          'you fight: burn the floor, freeze it, hide in smoke, root a rival to the spot or ' +
          'blow them across the arena. Everyone joins from Character Select with a ' +
          'controller, and player one can use the keyboard.',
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
        src: wwSwampUltimates,
        alt: 'Four ultimates at once in the Swamp: whirling wind, a circle of night, thorny vines and a sheet of frost',
      },
      {
        src: wwWoodlandBattle,
        alt: 'A battle in the Woodland: the Wind Wizard is frozen in an ice block inside a ring of fire',
      },
      {
        src: wwKingOfTheRune,
        alt: 'King of the Rune on the Storm Plateau: the Earth Wizard holds the glowing circle as the ground cracks around him',
      },
      {
        src: wwCharacterSelect,
        alt: 'Character Select: all seven wizards along the top, with four players locked in below',
      },
    ],
  },
  {
    id: 'the-farther-we-stray',
    name: 'The Farther We Stray: Tactics',
    tagline: 'Catch strays, breed your beasts, and lead them into battle.',
    description:
      'Turn-based tactics on isometric maps, with 30 forms of beast to raise, 65 classes ' +
      'to teach them, and a story with three endings.',
    tech: ['Godot 4.5', 'C#', '.NET 9'],
    game: {
      repo: 'TheFartherWeStray',
      players: '1 player',
      platform: 'Windows, Linux and Android',
      about: [
        'Catch strays, breed and train your beasts, and lead them in turn-based battles on ' +
          'isometric maps, from your farmyard home out to a gilded city and the undercity ' +
          'beneath it.',
        'Every stray is grown from a seed: its form, its parts, its element, its colours and ' +
          'its temper. Its parts are its gear, and its body, form and temper decide which of ' +
          '65 classes it can learn. Breed two beasts for a child that takes after both, or ' +
          'graft on parts and machine augments at the lab.',
        'Take contracts around the country, win over partner tamers, duel the rival ones and ' +
          'fight for the cups at the coliseum. The story runs from a farm at the edge of the ' +
          'map to one of three endings, and which one is up to you.',
        'It is an early build, and the game keeps itself up to date as it grows. On Android ' +
          'it plays held sideways, with a game pad on screen.',
      ],
    },
    callsToAction: [
      {
        href: '/games/the-farther-we-stray',
        label: 'See The Farther We Stray: Tactics',
        emoji: '🎮',
      },
    ],
    images: [
      {
        src: tfwsTitleScreen,
        alt: 'The Farther We Stray title screen: a tamer and their beasts on the road below a golden city, with the smoking undercity under it',
      },
      {
        src: tfwsLanternRow,
        alt: 'A night battle in Lantern Row: a Toxic Flask bursts in green over a fiery beast on a wooden stage among lamps and crates',
      },
      {
        src: tfwsGildedGardens,
        alt: 'A battle in the Gilded Gardens of the city above, around a bronze fountain, pools and clipped hedges',
      },
      {
        src: tfwsColiseum,
        alt: 'A battle on the marble steps of the Grand Coliseum, where a huge red and green horned beast faces the squad',
      },
      {
        src: tfwsCountryMap,
        alt: 'The country map: a golden city on the cliffs, the undercity glowing below it, and the coast to the west',
      },
      {
        src: tfwsHomeBase,
        alt: 'Home: the tamer in the farmyard among fences, trees, stalls and beasts',
      },
      {
        src: tfwsParty,
        alt: 'The party screen: Blaze, a dragon, with the Brawler class and the skills it will learn',
      },
      {
        src: tfwsOpening,
        alt: 'The opening: a terrace of roses and a grand bridge in the city above, with chimneys smoking below',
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
