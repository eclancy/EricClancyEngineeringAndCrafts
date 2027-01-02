import dfTitleScreen from '../assets/projects/drawfight/title-screen.jpg'
import dfBossFight from '../assets/projects/drawfight/boss-fight.jpg'
import dfRooftops from '../assets/projects/drawfight/rooftops.jpg'
import dfBigShow from '../assets/projects/drawfight/big-show.jpg'
import dfCharacterSelect from '../assets/projects/drawfight/character-select.jpg'
import dfPoses from '../assets/projects/drawfight/poses.jpg'
import dpCuddle from '../assets/projects/drawpets/cuddle.jpg'
import dpDrawPet from '../assets/projects/drawpets/draw-pet.jpg'
import dpTugOfWar from '../assets/projects/drawpets/tug-of-war.jpg'
import dpHomeAtNight from '../assets/projects/drawpets/home-at-night.jpg'
import dpBathDay from '../assets/projects/drawpets/bath-day.jpg'
import tohmTitleScreen from '../assets/projects/the-last-wizard-survivors/title-screen.jpg'
import tohmEmberdeep from '../assets/projects/the-last-wizard-survivors/emberdeep.jpg'
import tohmBossElderbark from '../assets/projects/the-last-wizard-survivors/boss-elderbark.jpg'
import tohmFrozenWaste from '../assets/projects/the-last-wizard-survivors/frozen-waste.jpg'
import tohmLevelUp from '../assets/projects/the-last-wizard-survivors/level-up.jpg'
import wwCover from '../assets/projects/wizard-wars/cover.jpg'
import wwVolcano from '../assets/projects/wizard-wars/volcano.jpg'
import wwStormPlateau from '../assets/projects/wizard-wars/storm-plateau.jpg'
import wwSwamp from '../assets/projects/wizard-wars/swamp.jpg'
import wwCharacterSelect from '../assets/projects/wizard-wars/character-select.jpg'
import tfwsCover from '../assets/projects/the-farther-we-stray/cover.jpg'
import tfwsFoundry from '../assets/projects/the-farther-we-stray/foundry.jpg'
import tfwsGlowmire from '../assets/projects/the-farther-we-stray/glowmire.jpg'
import tfwsCinderRift from '../assets/projects/the-farther-we-stray/cinder-rift.jpg'
import tfwsBrassBridges from '../assets/projects/the-farther-we-stray/brass-bridges.jpg'
import tfwsCountryMap from '../assets/projects/the-farther-we-stray/country-map.jpg'
import tfwsHome from '../assets/projects/the-farther-we-stray/home.jpg'
import tfwsLab from '../assets/projects/the-farther-we-stray/lab.jpg'
import tfwsTavern from '../assets/projects/the-farther-we-stray/tavern.jpg'
import chCover from '../assets/projects/crosshex/cover.jpg'
import chUnderTheWell from '../assets/projects/crosshex/under-the-well.jpg'
import chGrandOrrery from '../assets/projects/crosshex/grand-orrery.jpg'
import chMaelstrom from '../assets/projects/crosshex/maelstrom.jpg'
import chTwoAtOneScreen from '../assets/projects/crosshex/two-at-one-screen.jpg'
import hpHome from '../assets/projects/heating-prices-by-town/home.jpg'
import hpFillYourTank from '../assets/projects/heating-prices-by-town/fill-your-tank.jpg'
import hpWholeWinter from '../assets/projects/heating-prices-by-town/whole-winter.jpg'
import gcHome from '../assets/projects/grid-capacity-by-utility/home.jpg'
import gcMapsByState from '../assets/projects/grid-capacity-by-utility/maps-by-state.jpg'
import gcGuide from '../assets/projects/grid-capacity-by-utility/guide.jpg'
import cpHome from '../assets/projects/case-price/home.jpg'
import cpEggs from '../assets/projects/case-price/eggs.jpg'
import cpPriceAnOrder from '../assets/projects/case-price/price-an-order.jpg'
import fcTitleScreen from '../assets/projects/flying-colors/title-screen.jpg'
import fcTrueColors from '../assets/projects/flying-colors/true-colors.jpg'
import fcRightAnswer from '../assets/projects/flying-colors/right-answer.jpg'
import fcCaptureTheFlag from '../assets/projects/flying-colors/capture-the-flag.jpg'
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
  /** Its card shows the first one until you flip through them: the game's art, without the
   *  title screen's menu. */
  images?: ProjectImage[]
  /** Set for a game: it gets a page at /games/<id>, and copies already installed check
   *  /<id>/version.json for updates (see nginx.conf). Not downloadable from here until
   *  launch, so its page says "Coming soon" instead - unless it is `downloadable`. */
  game?: GameInfo
  /** Set for a project that lives on this site, at this address: its card's title links
   *  straight there. Instead of `game`. */
  sitePath?: string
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
// The home page lists them in this order.
export const projects: Project[] = [
  {
    id: 'the-last-wizard-survivors',
    name: 'The Last Wizard: Survivors',
    tagline: 'A roguelite auto-shooter in the Vampire Survivors mold.',
    description:
      'A dark wizard took every wizard who might rival him, and missed one. Build a run ' +
      'from 45 spells, survive the horde, and free the others.',
    tech: ['Godot 4.5', 'C#', '.NET 9'],
    game: {
      repo: 'TheLastWizardSurvivors',
      players: '1 player',
      platform: 'Windows, Linux and Android',
      about: [
        'You move; your spells fire themselves. Every run asks the same question: what did ' +
          'you pick, and where did you stand?',
        'Thirteen chapters lie between you and the dark wizard, each with its own creatures ' +
          'and its own boss. The wizards he took are held along the way, out of history and ' +
          'legend. Free one, and they join you with their own spell.',
        'There are 45 spells, 21 wizards and 63 relics to build a run from. Spells change ' +
          'shape at levels four and eight, and some combine into new ones.',
        'Some of the art is drawn by code and some is painted with an image model. The ' +
          "game's own scripts then fit all of it to one palette of pixel art. Every sound and " +
          'every note of music is made by code, with no recorded audio.',
      ],
    },
    callsToAction: [
      {
        href: '/games/the-last-wizard-survivors',
        label: 'See The Last Wizard',
        emoji: '🎮',
      },
    ],
    images: [
      {
        src: tohmTitleScreen,
        alt: 'The Last Wizard: Survivors title screen: a pixel-art wizard in blue robes stands in a glowing golden circle in a dark forest',
      },
      {
        src: tohmEmberdeep,
        alt: 'In the Emberdeep, scorching rays, fireballs and black tentacles tear into a packed crowd of stone monsters',
      },
      {
        src: tohmBossElderbark,
        alt: 'Boss fight with Elderbark, the Treant: a red-haired wizard fires scorching rays and fireballs in every direction',
      },
      {
        src: tohmFrozenWaste,
        alt: 'A wizard in red fights from the middle of a pack of frost monsters in the Frozen Waste',
      },
      {
        src: tohmLevelUp,
        alt: 'The level-up screen offering Aegis Ward, Obsidian Spike and Cone of Cold',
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
        'Crosshex is a first-person hero shooter with wizards in place of soldiers. Pick one ' +
          'of eleven, from tanks and healers to a sniper and an assassin, and fight with spells ' +
          'that only they have.',
        'Play the story alone or with up to three friends, online or two at one screen. As you ' +
          'play, you unlock more spells and new ways to use them, and build up a skill tree.',
        'Seven other modes on eleven maps run from one-on-one duels to a four-against-four ' +
          'siege with a stone golem. Play against the computer on Gentle, Easy, Normal or Hard, ' +
          'or with up to eight people online, with keyboard and mouse or a controller.',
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
        src: chCover,
        alt: 'Crosshex: a storm wizard in purple and a fire wizard in red cross their staffs under a crescent moon',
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
    ],
  },
  {
    id: 'the-farther-we-stray',
    name: 'The Farther We Stray: Tactics',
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
        'Every creature is rolled from a seed: its body and parts, its element, its size and ' +
          'its temper. Its claws, horns and shell are its weapon and armour, and its body ' +
          'decides which of 70 classes it can learn. Breed two beasts for a child that takes ' +
          'after both, or infuse, splice and graft at the lab, as far as you dare.',
        'Take contracts in the city and the country round it, duel rival tamers, win ' +
          'the coliseum’s cups, and build up a farm that works while you are out. The city ' +
          'above is as crooked as the undercity below, and there are good people in both: who ' +
          'you help decides where the story goes. On Android it plays held sideways, with a ' +
          'game pad on screen.',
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
        src: tfwsCover,
        alt: 'The Farther We Stray: Tactics: a hooded tamer with a lantern, an ember-maned hound, a horned beast with a boiler on its back and a great owl, before a golden city above a smoking undercity at dusk',
      },
      {
        src: tfwsFoundry,
        alt: 'A battle in the Undercity Foundry: lightning strikes a fox beside a row of machines the squad has to hold',
      },
      {
        src: tfwsGlowmire,
        alt: 'A battle in Glowmire: beasts fight along boardwalks between pools of glowing green chemicals',
      },
      {
        src: tfwsCinderRift,
        alt: 'A battle in the Cinder Rift: a squad faces a pack of strays over a channel of lava',
      },
      {
        src: tfwsBrassBridges,
        alt: 'A battle on the Brass Bridges: a squad crosses a canal by a wooden bridge to reach a pack of strays',
      },
      {
        src: tfwsCountryMap,
        alt: 'The country map: the golden city on its cliff, the smoking undercity below, home by the coast, and roads between them',
      },
      {
        src: tfwsHome,
        alt: 'The farm at home: the tamer in a yard of machines, with six beasts wandering loose',
      },
      {
        src: tfwsLab,
        alt: 'The lab: a tall tank of glowing green in an old barn, and a menu to infuse, splice or graft a beast',
      },
      {
        src: tfwsTavern,
        alt: 'A tavern in the undercity: a barkeep behind the counter, regulars at the tables and jobs pinned to a board',
      },
    ],
  },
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
        src: dfBossFight,
        alt: 'Boss fight at the Playground: a giant DoomBot with both fists raised towers over Flambé, Circy, Lugnut and Triguy',
      },
      {
        src: dfRooftops,
        alt: 'Triguy and EdgeLord trade blows on the City Rooftops while DoomBot stands on a billboard above them',
      },
      {
        src: dfBigShow,
        alt: 'Lugnut swings his sledgehammer at Circy and Flambé sets Triguy alight, in front of the crowd at the Big Show',
      },
      {
        src: dfCharacterSelect,
        alt: 'Pick your fighter: Flambé, Lugnut, Circy, EdgeLord, Triguy and DoomBot on notebook paper',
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
        src: dpDrawPet,
        alt: 'A finished pet on the drawing sheet: orange body, blue wings, pink ears and one green leg, with crayons and body parts to pick on either side',
      },
      {
        src: dpTugOfWar,
        alt: 'A tug-of-war at the games: the pet, in a party hat, pulls against Noodle the caterpillar',
      },
      {
        src: dpHomeAtNight,
        alt: 'The pet asleep on its bed at night in a decorated yard with a trampoline and lamp',
      },
      {
        src: dpBathDay,
        alt: 'Bath day: the pet scrubbed with a soapy sponge in a bubbly tub',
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
      downloadable: true,
      platform: 'Windows and Linux',
      players: '1–4 players, local',
      about: [
        'Pick a wizard of fire, frost, earth, electricity, shadow, nature or wind and fight ' +
          'to be the last one standing, or team up in Gold vs Pink. In King of the Rune, the ' +
          'first to hold the glowing circle alone for 20 seconds takes the round. Playing ' +
          'alone? You face a computer wizard on Easy, Normal or Hard.',
        'Each wizard has a free basic attack, three abilities and an ultimate that charges as ' +
          'you fight. Everyone joins from Character Select with a controller, and player one ' +
          'can use the keyboard.',
      ],
    },
    callsToAction: [
      {
        href: '/wizard-wars/download',
        label: 'Play Wizard Wars',
        emoji: '🎮',
      },
    ],
    images: [
      {
        src: wwCover,
        alt: 'Wizard Wars: four cartoon wizards on a crystal ball, in front of an open spellbook',
      },
      {
        src: wwVolcano,
        alt: 'Four wizards fight across a river of lava, with a fiery explosion between a ring of ice and a burst of vines',
      },
      {
        src: wwStormPlateau,
        alt: "On the Storm Plateau, two wizards call out Overcharge and Overgrowth inside a frost wizard's ring of ice",
      },
      {
        src: wwSwamp,
        alt: 'A swamp battle: a wide mud pool on one side, a spiralling windstorm on the other, ponds and mushrooms between',
      },
      {
        src: wwCharacterSelect,
        alt: 'Choose Your Wizard: seven wizards, from fire and frost to shadow and wind, with player one locked in',
      },
    ],
  },
  // The three public Patchwork Connect sites. Their pictures leave out any named fuel dealer:
  // a dealer's prices come off that site if they object, and a picture here would outlive that.
  {
    id: 'heating-prices-by-town',
    name: 'Heating Prices by Town',
    tagline: 'Heating oil and propane prices across the Northeast.',
    description:
      "What local dealers charge, next to each state's average, with tools to work out a " +
      'fill-up or a whole winter. Free, with no ads. Part of Patchwork Connect.',
    tech: ['Python', 'JavaScript', 'GitHub Actions'],
    liveUrl: 'https://heatingpricesbytown.com',
    liveLabel: 'Visit site',
    images: [
      {
        src: hpHome,
        alt: 'Heating Prices by Town: a map of the Northeast with the average heating oil price in each state',
      },
      {
        src: hpFillYourTank,
        alt: 'A drawn oil tank and a gauge slider that work out how many gallons fill it, and the cost',
      },
      {
        src: hpWholeWinter,
        alt: 'What a winter of heating oil costs in Maine, this winter beside last winter',
      },
    ],
  },
  {
    id: 'grid-capacity-by-utility',
    name: 'Grid Capacity by Utility',
    tagline: 'See where the power grid has room.',
    description:
      "Utilities' own maps of where there's room for new solar, batteries and chargers, " +
      'in one place. Search by town, ZIP code or substation. Part of Patchwork Connect.',
    tech: ['Python', 'JavaScript', 'GitHub Actions'],
    liveUrl: 'https://gridcapacitybyutility.com',
    liveLabel: 'Visit site',
    images: [
      {
        src: gcHome,
        alt: 'Grid Capacity by Utility: a map of Los Angeles in squares, brighter where the grid has more room',
      },
      {
        src: gcMapsByState,
        alt: 'A tile map of the United States showing which states have utility maps',
      },
      {
        src: gcGuide,
        alt: 'The guide to reading a map, with small drawings of power lines, plugs and calendars',
      },
    ],
  },
  {
    id: 'case-price',
    name: 'Case Price',
    tagline: 'What public kitchens pay for food.',
    description:
      'Prices from public contracts for the food that schools, state agencies and the military ' +
      'buy. Look up a food, or price a whole order. Part of Patchwork Connect.',
    tech: ['Python', 'JavaScript', 'GitHub Actions'],
    liveUrl: 'https://caseprice.org',
    liveLabel: 'Visit site',
    images: [
      {
        src: cpHome,
        alt: 'Case Price: a shelf of drawn foods, from eggs to celery, each with a price tag',
      },
      {
        src: cpEggs,
        alt: 'The page for large eggs, with the price of a dozen now and a chart since 2020',
      },
      {
        src: cpPriceAnOrder,
        alt: 'A food order priced line by line, beside a chart of what it would have cost before',
      },
    ],
  },
  {
    id: 'flying-colors',
    name: 'Flying Colors',
    tagline: 'Guess the flag from nothing but its colors.',
    description:
      'Two flag games on a theater stage: name a flag from its colors, or spot it among ' +
      'look-alikes. 405 flags, from countries and pride to pirates and lost empires, plus ' +
      'flashcards that keep track of what you know.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    sitePath: '/flying-colors',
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
        src: fcCaptureTheFlag,
        alt: 'The second game: Norway on a sign over the stage, and four Nordic flags to choose from',
      },
      {
        src: fcFlashcards,
        alt: 'A flashcard guessed right: South Africa, picked from four names, with 24 of 72 flags learned',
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
