// The eleven wizards of Crosshex, taken from the game's own files (data/wizards and
// data/abilities in the game's repo), words and colours included. When a spell changes there,
// change it here.

export type Kind = 'Warden' | 'Weaver' | 'Trickster' | 'Blaster'
export type HexKind = 'burst' | 'jump' | 'shatter' | 'stagger' | 'mend' | 'turn'

export interface Spell {
  name: string
  text: string
}

export interface Wizard {
  /** Also the name of the pictures in public/games/crosshex/art. */
  id: string
  name: string
  kind: Kind
  calling: string
  college: string
  epithet: string
  colour: string
  story: string
  cry: string
  /** Left button, right button, Shift, E and the ultimate, in that order. */
  spells: Spell[]
  /** The spells that can be put on the same buttons instead. */
  others: string[]
  rule: Spell
  knack: Spell
  /** What a hex of theirs does when somebody else crosses it, in the story. */
  hex: HexKind
}

export const kinds: { name: Kind; text: string }[] = [
  { name: 'Warden', text: 'Tough, and up close' },
  { name: 'Weaver', text: 'Keeps friends standing' },
  { name: 'Trickster', text: 'Quick, close and easily broken' },
  { name: 'Blaster', text: 'Damage from far away' },
]

export const buttons = [
  { key: 'LMB', label: 'Left mouse button' },
  { key: 'RMB', label: 'Right mouse button' },
  { key: 'Shift', label: 'Shift' },
  { key: 'E', label: 'E' },
  { key: 'Q', label: 'Q, the ultimate' },
]

export const hexes: Record<HexKind, { title: string; text: string }> = {
  burst: { title: 'It bursts', text: 'and scorches everyone near.' },
  jump: { title: 'It jumps', text: 'to three others close by.' },
  shatter: { title: 'It shatters', text: 'in one very hard hit.' },
  stagger: { title: 'It staggers them', text: 'and they lose their armour.' },
  mend: { title: 'It mends', text: 'everybody who hits them.' },
  turn: { title: 'They turn', text: 'on their own side for five seconds.' },
}

export const wizards: Wizard[] = [
  {
    id: 'earth',
    name: 'Grumbold',
    kind: 'Warden',
    calling: 'Earth Wizard',
    college: 'Hollowroot',
    epithet: 'Armoured bruiser',
    colour: '#8cc740',
    story:
      'He lay down for a nap under a hill in his forties. When he got up, some of the hill came too. He would like to get back to it.',
    cry: 'Feel the mountain move!',
    spells: [
      { name: 'Boulder Toss', text: 'Hurl a heavy rock in an arc. Slow, but it hurts.' },
      {
        name: 'Rock Wall',
        text: 'Raise a wall that blocks movement and every shot until it breaks.',
      },
      {
        name: 'Tremor',
        text: 'Leap and slam down: enemies are thrown up, and the ground turns to mud.',
      },
      {
        name: 'Stone Skin',
        text: 'Harden into living rock: gain extra health and resist knockback.',
      },
      {
        name: 'Feel the Mountain Move!',
        text: 'Wear the hill, three times as tall. It is worn out before you are, friends can hide behind you, and every step hurts.',
      },
    ],
    others: ['Millstone', 'Standing Stone', 'Earthquake'],
    rule: {
      name: 'Rubble',
      text: 'Your boulders stay where they land. Tremor kicks the ones near you at whoever you face, and Stone Skin pulls them on.',
    },
    knack: { name: 'Landslide', text: 'Crouch in the air to drop like a rock.' },
    hex: 'stagger',
  },
  {
    id: 'frost',
    name: 'Brynja',
    kind: 'Warden',
    calling: 'Frost Wizard',
    college: 'Frostspan',
    epithet: 'Walking shield',
    colour: '#9ee6ff',
    story:
      'Keeper of the only bridge north, like her mother and her grandmother. In thirty years nobody has crossed it without asking. Two have asked rudely.',
    cry: 'Winter keeps you!',
    spells: [
      {
        name: 'Cold Front',
        text: 'Swing the staff, first one way and then the other. A wave of freezing mist rolls over everyone in front of you.',
      },
      {
        name: 'Glacier Shield',
        text: 'Hold up a wall of ice that moves with you. Nothing gets through from the front.',
      },
      {
        name: 'Avalanche',
        text: 'Charge straight ahead, bowling over everyone in the way.',
      },
      {
        name: 'Hoarfrost',
        text: 'Freeze the ground around you. Enemies are slowed, and stuck fast if they stay.',
      },
      {
        name: 'Absolute Zero',
        text: 'Call down a blizzard. Anyone who stays in it freezes solid.',
      },
    ],
    others: ['Fetch', 'Ice Bridge'],
    rule: {
      name: 'Stored Winter',
      text: 'What your shield stops is stored. Your next swing lets it all go: far harder, and far wider.',
    },
    knack: { name: 'Black Ice', text: 'The longer you run straight, the faster you go.' },
    hex: 'shatter',
  },
  {
    id: 'bones',
    name: 'Ambrose',
    kind: 'Warden',
    calling: 'Necromancer',
    college: 'The Long Acre',
    epithet: 'Drinks, digs and will not let go',
    colour: '#c2f5d1',
    story:
      'Undertaker to all eleven colleges, on ground that gives everybody back. Business has been terrible. He is far too polite to mention it, and measures people while they talk.',
    cry: 'Everybody up. You too.',
    spells: [
      {
        name: 'Soul Tithe',
        text: 'Drink from whoever is nearest your aim. A third of it does you good, and more than half does friends close to you good.',
      },
      {
        name: 'Pallbearers',
        text: 'The departed climb out of the ground where you aim, and look for someone to carry. As many as there are names on your list, and one more.',
      },
      {
        name: 'Six Feet Under',
        text: 'Sink into the ground, out of reach of everything, and rise where you were looking.',
      },
      {
        name: 'Headstone',
        text: 'While it stands, friends close to it cannot be knocked out. Once each, and as many of them as there are names on your list.',
      },
      {
        name: 'The Long Procession',
        text: 'The dead march out ahead of you, through walls and over anyone in the way. Friends take heart from them.',
      },
    ],
    others: ['Shroud', 'Open Grave'],
    rule: {
      name: 'The Ledger',
      text: 'Whoever is knocked out near you goes on your list, friend or not. You start with two names; there is room for five. The longer the list, the more your spells can do.',
    },
    knack: { name: 'Dead Weight', text: 'Hard to push and hard to slow.' },
    hex: 'turn',
  },
  {
    id: 'water',
    name: 'Merrow',
    kind: 'Weaver',
    calling: 'Water Wizard',
    college: 'Tidewater Cloister',
    epithet: 'Control and sustain',
    colour: '#33a8ff',
    story:
      'Keeper of the Cloister, where the sea comes in at the door twice a day. He has forgiven everyone, which people find unsettling.',
    cry: 'The deep takes you!',
    spells: [
      {
        name: 'Tide Bolts',
        text: 'A quick volley of three water bolts. They mend any friend they touch.',
      },
      {
        name: 'Riptide',
        text: 'A rolling wave that carries enemies away with it. Mind the ledge.',
      },
      { name: 'Mist Form', text: 'Turn to mist: fast, and nothing can touch you.' },
      {
        name: 'Healing Spring',
        text: 'Call up a spring at your feet that mends you while you stand in it.',
      },
      { name: 'Maelstrom', text: 'Open a whirlpool that drags enemies in, then bursts.' },
    ],
    others: ['Lifeline', 'Fog Bank'],
    rule: {
      name: 'The Tide',
      text: 'It turns every eight seconds, for everybody at once. While it comes in, your water mends more and washes people away. While it goes out, it hurts more and drags them to you.',
    },
    knack: { name: 'Undertow', text: 'Slides nearly twice as far.' },
    hex: 'jump',
  },
  {
    id: 'beasts',
    name: 'Wren',
    kind: 'Weaver',
    calling: 'Summoner',
    college: 'The Wildwood',
    epithet: 'Leads the pack',
    colour: '#40f2b8',
    story:
      'Left in the wood as a baby and raised by something with antlers. Speaks softly, and seldom first. It is the others who growl.',
    cry: 'Old one, wake up!',
    spells: [
      {
        name: 'Spirit Swallows',
        text: 'Little birds that bend toward whoever you meant.',
      },
      {
        name: "Hunter's Mark",
        text: 'Mark an enemy. The pack goes for them, everyone sees them, and everything hurts them more.',
      },
      {
        name: 'Trade Places',
        text: 'Swap places with your hound. While it is away, bound off instead.',
      },
      {
        name: 'Look After',
        text: 'Your hound looks after a friend you aim at, or you. It stands in the way, bites whoever comes close, and they mend while it does.',
      },
      {
        name: 'The Great Beast',
        text: 'Something with antlers answers. It is very large, and it is on your side.',
      },
    ],
    others: ['Whistle', 'Old Badger'],
    rule: {
      name: 'The Pack',
      text: 'Your hound is always with you, and mends when it is left alone. Knocked out, it is back after a while. Your spells are its orders.',
    },
    knack: { name: "Fawn's Leap", text: 'Jumps half as high again.' },
    hex: 'mend',
  },
  {
    id: 'potions',
    name: 'Juniper',
    kind: 'Weaver',
    calling: 'Alchemist',
    college: 'The Stillhouse',
    epithet: 'Medicine, thrown',
    colour: '#e0f524',
    story:
      'Ran the kitchens until the soup brought a mouse back to life. Calls everyone darling, tastes everything herself, and has not had eyebrows since spring.',
    cry: 'Bottoms up, my darlings!',
    spells: [
      {
        name: 'Fizz',
        text: 'Throw a bottle. It bounces once, hurts enemies and mends friends.',
      },
      {
        name: 'Tonic',
        text: 'Medicine that always finds the friend you are looking at. With nobody there, you drink it yourself.',
      },
      {
        name: 'Corker',
        text: 'Pop the cork. Whoever is in front goes one way and you go the other.',
      },
      {
        name: 'On the Boil',
        text: 'A cauldron. Friends round it mend, and hit a quarter harder. It can be broken.',
      },
      {
        name: 'Toad in the Hole',
        text: 'One very large bottle. Friends feel wonderful. Everyone else is a toad.',
      },
    ],
    others: ['Nightcap', 'Black Treacle'],
    rule: {
      name: 'Mixing',
      text: 'Your fizz wakes up whatever your other bottles left on the ground.',
    },
    knack: {
      name: 'Rubber Soles',
      text: 'Jump again as you land and you go higher. Twice.',
    },
    hex: 'burst',
  },
  {
    id: 'time',
    name: 'Tamsin',
    kind: 'Weaver',
    calling: 'Chronomancer',
    college: 'The Meridian',
    epithet: 'Hurries friends and unmakes mistakes',
    colour: '#24e6eb',
    story:
      'Has lived about a third of her days twice, and was not impressed the second time either. Late for everything, and there before you.',
    cry: "It's later than you think!",
    spells: [
      {
        name: 'Second Hand',
        text: 'A thrown clock hand. It cuts on the way out and again on the way back.',
      },
      {
        name: 'Take It Back',
        text: 'Undo the last three seconds for the friend you are looking at, or for yourself.',
      },
      {
        name: 'Double Time',
        text: 'You run half as fast again for four seconds, and friends nearby keep up as best they can.',
      },
      {
        name: 'Slow Hours',
        text: 'Throw a bubble of slow time. Enemies wade through it and their shots all but stop.',
      },
      {
        name: 'Midnight',
        text: 'A great clock on the ground. Its hand can be jumped. When it strikes, be somewhere else.',
      },
    ],
    others: ['Again', 'Stopwatch'],
    rule: {
      name: 'On Credit',
      text: 'Cast a spell up to four seconds before it is ready. What you borrow is added to its next wait, and nobody will lend you more until you have paid some back.',
    },
    knack: { name: 'Spare Second', text: 'Jump again in the air to dash.' },
    hex: 'shatter',
  },
  {
    id: 'electricity',
    name: 'Tesk',
    kind: 'Trickster',
    calling: 'Storm Wizard',
    college: 'The Stormspire',
    epithet: 'Close and quick',
    colour: '#cc8cff',
    story:
      'Expelled twice and let back in twice, both times by lightning. Says he was at school with Brandt, and that he let him win.',
    cry: 'I am the storm!',
    spells: [
      {
        name: 'Live Wire',
        text: 'Lightning that takes hold of whoever is close and near your aim. It hurts more the longer you keep it on them.',
      },
      {
        name: 'Ball Lightning',
        text: 'A slow, drifting orb that zaps anyone it passes.',
      },
      {
        name: 'Flash Step',
        text: 'Zip a short way in the direction you are moving. Two charges.',
      },
      {
        name: 'Birdcage',
        text: 'A cage of lightning round you. Spells from outside stop at the bars, and whoever steps in gets a shock.',
      },
      {
        name: 'Overcharge',
        text: 'Become the storm: run faster, reach further, bite harder, and arc lightning at anyone near.',
      },
    ],
    others: ['Jump Lead', 'Loose Sparks'],
    rule: {
      name: 'Static',
      text: 'Running charges you, and standing still lets it go. Charged, your lightning jumps on to a second and a third, or your next Flash Step goes further.',
    },
    knack: { name: 'Twice', text: 'Jumps again in the air.' },
    hex: 'stagger',
  },
  {
    id: 'shadow',
    name: 'Sable',
    kind: 'Trickster',
    calling: 'Shadow Wizard',
    college: 'The Undercroft',
    epithet: 'Unseen knife',
    colour: '#ff47a8',
    story:
      'Officially there are ten colleges. Officially nobody called Sable went down into the crack, looked at what was there, and came back up unusually quiet.',
    cry: 'Who put out the light?',
    spells: [
      {
        name: 'Shade Knives',
        text: 'Three thrown knives. In the back they count as head shots; in the back from close by, they do more than double.',
      },
      {
        name: 'Hex',
        text: 'A bottle of dark. It bursts, and whoever is in it can barely see.',
      },
      { name: 'Shadowmeld', text: 'Vanish, and move faster, until you attack.' },
      {
        name: 'False Self',
        text: 'Send a copy of yourself running ahead. Break it and it bursts into darkness.',
      },
      {
        name: 'Nightfall',
        text: 'Night falls on every enemy. You are quicker, and every knife finds the back.',
      },
    ],
    others: ['Quiet Word', 'Trapdoors'],
    rule: {
      name: 'Out of Sight',
      text: 'While nobody sees you, your knives sharpen. Then the next throw counts as one in the back, from any side.',
    },
    knack: {
      name: 'Wall-walker',
      text: 'Hold jump to run up walls. Jump again to spring off.',
    },
    hex: 'turn',
  },
  {
    id: 'fire',
    name: 'Brandt',
    kind: 'Blaster',
    calling: 'Fire Wizard',
    college: 'Emberforge',
    epithet: 'Fire from above',
    colour: '#ff5c1f',
    story:
      'The best duellist of his generation, and he will tell you so. He learned to fight in a college built inside a volcano, where backing away was never an option.',
    cry: 'The sky is burning!',
    spells: [
      {
        name: 'Fireball',
        text: 'A bolt of fire that bursts on impact. From above, aim for their feet.',
      },
      {
        name: 'Dragon Breath',
        text: 'Hold to breathe a cone of flame that sets enemies burning.',
      },
      {
        name: 'Ember Leap',
        text: 'Blast yourself high into the air, flames rekindled, scorching anyone at your feet.',
      },
      { name: 'Ring of Fire', text: 'Flames burst up in a ring. Crossing it burns.' },
      {
        name: 'The Sky Is Burning',
        text: 'Take off, and stay up. Your flames cannot run out, and fire falls on everyone you pass over.',
      },
    ],
    others: ['Firecracker', 'Kindling', 'Meteor Storm'],
    rule: {
      name: 'Heat',
      text: 'Direct hits heat you up: wider bursts, longer flights. Too hot, and you drop. Your right mouse button lets it all out.',
    },
    knack: {
      name: 'Hot Heels',
      text: 'Hold jump to fly. Let go to glide, crouch to drop.',
    },
    hex: 'burst',
  },
  {
    id: 'stars',
    name: 'Lyra',
    kind: 'Blaster',
    calling: 'Star Wizard',
    college: 'The Grand Orrery',
    epithet: 'Long shot',
    colour: '#ffd66b',
    story:
      'Astronomer Royal of a sky that keeps moving. Has worked out that each waking of the well is longer than the last, and has written to everyone about it. One person wrote back.',
    cry: 'Hold still, please.',
    spells: [
      {
        name: 'Star Lance',
        text: 'A shot that lands at once. Slight from the hip, deadly once you have focused through your staff.',
      },
      {
        name: 'Far Sight',
        text: 'Look through your staff, and again to stop. You walk slower, and the longer you focus the harder the next shot hits.',
      },
      {
        name: 'Sky Hop',
        text: 'Step up onto the air and drift down from it. Whoever is close is thrown back, and a star stays where you stood.',
      },
      {
        name: 'Gravity Well',
        text: 'Throw a small dark star. Everyone near it falls inward.',
      },
      {
        name: 'Alignment',
        text: 'The stars line up. For a while the lance needs no drawing, and walls do not stop it.',
      },
    ],
    others: ['Quick Stars', 'Guiding Star'],
    rule: {
      name: 'Constellations',
      text: 'Every focused shot leaves a star where it lands. Three of them join up: the lines cut whoever crosses them, and hold whoever is inside.',
    },
    knack: { name: 'Featherfall', text: 'Hold jump to fall slowly.' },
    hex: 'mend',
  },
]
