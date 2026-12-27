// The eleven wizards of Crosshex, word for word as the game's own files have them
// (data/wizards, data/abilities, and scripts/fx/Temper.cs for what they say).

export const ART = '/games/crosshex/'

export type Hex = 'burst' | 'jump' | 'shatter' | 'stagger' | 'mend' | 'turn'

export interface Wizard {
  id: string
  name: string
  calling: string
  college: string
  role: 'Warden' | 'Weaver' | 'Trickster' | 'Blaster'
  difficulty: number
  health: number
  armour: number
  colour: string
  blurb: string
  story: string
  /** What is shouted with the ultimate. */
  cry: string
  /** What they say when you point at them on the picking screen. */
  says: string[]
  /** How they get about, and the rule only they have: a name and what it does. */
  knack: [string, string]
  rule: [string, string]
  /** What happens when somebody else crosses the hex this wizard leaves. */
  hex: Hex
  /** Left button, right button, Shift, E and the ultimate. */
  spells: [string, string][]
  /** The other spells for the right button, E and the ultimate. */
  others: [string, string][]
}

export const roles: Record<Wizard['role'], string> = {
  Warden: 'Tough, and up close',
  Weaver: 'Keeps friends standing',
  Trickster: 'Quick, close and easily broken',
  Blaster: 'Damage from far away',
}

/** What each kind of hex does once it is crossed, and the word for it. */
export const hexes: Record<Hex, { word: string; text: string }> = {
  burst: { word: 'Burst!', text: 'it bursts, and scorches everyone near' },
  jump: { word: 'It jumped!', text: 'it jumps to three others close by' },
  shatter: { word: 'Shattered!', text: 'it shatters: one very hard hit' },
  stagger: { word: 'Staggered!', text: 'it staggers them, and they lose their armour' },
  mend: { word: 'Mended!', text: 'it mends everybody who hits them' },
  turn: {
    word: 'Turned!',
    text: 'they turn on their own side for five seconds. The big ones are hurt instead',
  },
}

/** A place on signs.jpg: a row for each wizard, a column for each spell as the game lists them. */
export const SPELL_COLUMNS = [0, 1, 3, 4, 6]
export const OTHER_COLUMNS = [2, 5, 7]

export const wizards: Wizard[] = [
  {
    id: 'fire',
    name: 'Brandt',
    calling: 'Fire Wizard',
    college: 'Emberforge',
    role: 'Blaster',
    difficulty: 1,
    health: 215,
    armour: 0,
    colour: '#ff5c1f',
    blurb:
      'He flies. Bursting fireballs from overhead, and a breath of flame for whoever he lands beside.',
    story:
      'The best duellist of his generation, and he will tell you so. He learned to fight in a college built inside a volcano, where backing away was never an option.',
    cry: 'The sky is burning!',
    says: [
      'Finally. Somebody with taste.',
      'Pick me. The others are kindling.',
      'Back away? Never learned how.',
    ],
    knack: ['Hot Heels', 'Hold jump to fly. Let go to glide, crouch to drop.'],
    rule: [
      'Heat',
      'Direct hits heat you up: wider bursts, longer flights. Too hot, and you drop. Dragon Breath lets it all out at once, and so does a Firecracker.',
    ],
    hex: 'burst',
    spells: [
      [
        'Fireball',
        'A bolt of fire that bursts on impact. From above, aim for their feet.',
      ],
      ['Dragon Breath', 'Hold to breathe a cone of flame that sets enemies burning.'],
      [
        'Ember Leap',
        'Blast yourself high into the air, flames rekindled, scorching anyone at your feet.',
      ],
      ['Ring of Fire', 'Flames burst up in a ring. Crossing it burns.'],
      [
        'The Sky Is Burning',
        'Take off, and stay up. Your flames cannot run out, and fire falls on everyone you pass over.',
      ],
    ],
    others: [
      [
        'Firecracker',
        'Throw a firecracker that sticks to whatever it hits. Press again to set it off.',
      ],
      [
        'Kindling',
        "Set a friend's staff alight, or your own, which burns less. Whatever it shoots catches fire.",
      ],
      ['Meteor Storm', 'Call meteors down on an area until nothing is left standing.'],
    ],
  },
  {
    id: 'earth',
    name: 'Grumbold',
    calling: 'Earth Wizard',
    college: 'Hollowroot',
    role: 'Warden',
    difficulty: 1,
    health: 225,
    armour: 125,
    colour: '#8cc740',
    blurb: 'Slow to anger, hard to move. Walls you off, then lands on you.',
    story:
      'In his forties he lay down under a hill for a nap. When he got up, some of the hill came too. He would like to get back to it.',
    cry: 'Feel the mountain move!',
    says: [
      'Hrm. Is it important?',
      'I was asleep. I can be asleep again.',
      'Fine. Where do you want the hill?',
    ],
    knack: ['Landslide', 'Crouch in the air to drop like a rock.'],
    rule: [
      'Rubble',
      'Your boulders stay where they land. Tremor kicks the ones near you at whoever you face, and Stone Skin pulls them on.',
    ],
    hex: 'stagger',
    spells: [
      [
        'Boulder Toss',
        'Hurl a heavy rock in an arc. Slow, but it hurts. Beside somebody in the air it breaks up.',
      ],
      ['Rock Wall', 'Raise a wall that blocks movement and every shot until it breaks.'],
      [
        'Tremor',
        'Leap and slam down: enemies are thrown up, and the ground turns to mud.',
      ],
      ['Stone Skin', 'Harden into living rock: gain extra health and resist knockback.'],
      [
        'Feel the Mountain Move!',
        'Wear the hill, three times as tall. It takes the damage before you do, friends can hide behind you, and every step hurts whoever is near.',
      ],
    ],
    others: [
      [
        'Millstone',
        'Send a millstone rolling. It goes over everyone in its way, and stays where it stops, to stand behind.',
      ],
      [
        'Standing Stone',
        'Raise an old stone that shots cannot leave alone. Whatever an enemy sends past it bends round and hits the stone instead.',
      ],
      [
        'Earthquake',
        'Split the ground around you. Anyone standing on it is battered and slowed. Jump!',
      ],
    ],
  },
  {
    id: 'water',
    name: 'Merrow',
    calling: 'Water Wizard',
    college: 'Tidewater Cloister',
    role: 'Weaver',
    difficulty: 2,
    health: 225,
    armour: 0,
    colour: '#33a8ff',
    blurb: 'Outlasts everyone. Slips away as mist, mends, and washes you off the edge.',
    story:
      'Keeper of the Cloister, where the sea comes in at the door twice a day. He has forgiven everyone, which people find unsettling.',
    cry: 'I forgive you! Goodbye!',
    says: [
      "I forgive you. You'll see what for.",
      'Everyone comes to the sea in the end.',
      "Take your time. The tide won't.",
    ],
    knack: ['Undertow', 'Slides nearly twice as far.'],
    rule: [
      'The Tide',
      'It turns every eight seconds, for everybody at once. While it comes in, your water mends more and washes people away. While it goes out, it hurts more and drags them to you.',
    ],
    hex: 'jump',
    spells: [
      [
        'Tide Bolts',
        'A quick volley of three water bolts. They mend any friend they touch.',
      ],
      ['Riptide', 'A rolling wave that carries enemies away with it. Mind the ledge.'],
      ['Mist Form', 'Turn to mist: fast, and nothing can touch you.'],
      [
        'Healing Spring',
        'Call up a spring at your feet. It mends you, and any friend who stands in it with you.',
      ],
      ['Maelstrom', 'Open a whirlpool that drags enemies in, then bursts.'],
    ],
    others: [
      [
        'Lifeline',
        'A rope of water that reels a friend in to you and mends them on the way, even one who has gone over the side. With nobody there it pulls you to what you look at.',
      ],
      [
        'Fog Bank',
        'Fog rolls in where you aim. Nobody on the other side can see into it, and whoever walks in sees a few steps. Your friends see through it.',
      ],
      [
        'High Water',
        'The sea comes in to where you stand. Friends swim: quicker, and mending as they go. Everybody else wades, and swallows a good deal of it.',
      ],
    ],
  },
  {
    id: 'electricity',
    name: 'Tesk',
    calling: 'Storm Wizard',
    college: 'The Stormspire',
    role: 'Trickster',
    difficulty: 3,
    health: 175,
    armour: 0,
    colour: '#cc8cff',
    blurb:
      'Gets close, gets hold of you, and does not let go. He breaks easily, so he never stands still.',
    story:
      'Expelled twice and let back in twice, both times by lightning. Says he was at school with Brandt, and that he let him win.',
    cry: 'I am the storm!',
    says: [
      'Expelled twice! Ask me how. ASK me.',
      'Yes! No, wait. Yes!',
      'Brandt? Oh, I let him win.',
    ],
    knack: ['Twice', 'Jumps again in the air.'],
    rule: [
      'Static',
      'Running charges you, and standing still lets it go. Charged, your lightning jumps on to a second and a third, or your next Flash Step goes further.',
    ],
    hex: 'stagger',
    spells: [
      [
        'Live Wire',
        'Lightning that takes hold of whoever is close and near your aim. It hurts more the longer you keep it on them.',
      ],
      ['Ball Lightning', 'A slow, drifting orb that zaps anyone it passes.'],
      ['Flash Step', 'Zip a short way in the direction you are moving. Two charges.'],
      [
        'Birdcage',
        'A cage of lightning round you. Spells from outside stop at the bars, and whoever steps in gets a shock.',
      ],
      [
        'Overcharge',
        'Become the storm: run faster, reach further, bite harder, and arc lightning at anyone near.',
      ],
    ],
    others: [
      [
        'Jump Lead',
        'Throw one clamp at somebody: the other finds whoever is closest to them. What hurts one hurts the other half as much. With nobody near, it only holds them back.',
      ],
      [
        'Loose Sparks',
        'For a few seconds you leave sparks behind you wherever you run. Each jumps at whoever comes close.',
      ],
      [
        'Thunderhead',
        'A storm of your own, just over your hat. It strikes whoever is nearest, and whoever hurts you, at once and wherever they are.',
      ],
    ],
  },
  {
    id: 'frost',
    name: 'Brynja',
    calling: 'Frost Wizard',
    college: 'Frostspan',
    role: 'Warden',
    difficulty: 1,
    health: 250,
    armour: 100,
    colour: '#9ee6ff',
    blurb:
      'Holds a wall of ice in front of her friends, then lowers it, winds up and brings winter round with both hands.',
    story:
      'Keeper of the only bridge north, like her mother and her grandmother. In thirty years nobody has crossed it without asking. Two have asked rudely.',
    cry: 'Winter keeps you!',
    says: [
      'You may ask.',
      'Stand behind me. Touch nothing.',
      'Thirty years. Nobody has crossed me.',
    ],
    knack: ['Black Ice', 'The longer you run straight, the faster you go.'],
    rule: [
      'Stored Winter',
      'What your shield stops is stored. Your next swing lets it all go: far harder, and far wider.',
    ],
    hex: 'shatter',
    spells: [
      [
        'Cold Front',
        "Swing the staff one way and then the other. Freezing mist rolls over everyone in front of you, and puts out Brandt's flames.",
      ],
      [
        'Glacier Shield',
        'Hold up a wall of ice that moves with you. Nothing gets through from the front.',
      ],
      ['Avalanche', 'Charge straight ahead, bowling over everyone in the way.'],
      [
        'Hoarfrost',
        'Freeze the ground around you. Enemies are slowed, and stuck fast if they stay.',
      ],
      ['Absolute Zero', 'Call down a blizzard. Anyone who stays in it freezes solid.'],
    ],
    others: [
      ['Fetch', 'Throw a hook of ice on a chain. Whoever it catches is brought to you.'],
      [
        'Ice Bridge',
        'Lay a bridge from your feet to where you look. Anyone can walk on it. Enemies it comes up under are thrown into the air.',
      ],
      [
        'Snowed In',
        'A house of snow with no door. Friends inside mend, and are safe. Everybody else is put out of it, and at the end it comes down on them.',
      ],
    ],
  },
  {
    id: 'beasts',
    name: 'Wren',
    calling: 'Summoner',
    college: 'The Wildwood',
    role: 'Weaver',
    difficulty: 2,
    health: 225,
    armour: 0,
    colour: '#40f2b8',
    blurb:
      'Never fights alone. Marks the prey, lets the hound do the running, and swaps places when it comes for her.',
    story:
      'Left in the wood as a baby and raised by something with antlers. Speaks softly, and seldom first. It is the others who growl.',
    cry: 'Old one, wake up!',
    says: [
      '...Hello.',
      "They like you. They don't, usually.",
      "Quietly, please. It's asleep.",
    ],
    knack: ["Fawn's Leap", 'Jumps half as high again.'],
    rule: [
      'The Pack',
      'Your hound is always with you, and mends when it is left alone. Knocked out, it is back after a while. Your spells are its orders.',
    ],
    hex: 'mend',
    spells: [
      ['Spirit Swallows', 'Little birds that bend toward whoever you meant.'],
      [
        "Hunter's Mark",
        'Mark an enemy. The pack goes for them, everyone sees them, and everything hurts them more.',
      ],
      [
        'Trade Places',
        'Swap places with your hound. While it is away, bound off instead.',
      ],
      [
        'Look After',
        'Your hound looks after a friend you aim at, or you. It stands in the way, bites whoever comes close, and they mend while it does.',
      ],
      [
        'The Great Beast',
        'Something with antlers answers. It is very large, and it is on your side.',
      ],
    ],
    others: [
      [
        'Whistle',
        'Call your pack to a place, even a hound that was knocked out. They race there and stay, bite harder, and hang on to whoever they bite.',
      ],
      [
        'Old Badger',
        'Wake an old badger. He is slow and stubborn, stands between you and whoever is nearest, and is hard to shoot past.',
      ],
      [
        'Stampede',
        'Everything with hooves, all at once, straight ahead and through the walls. Friends are swept along, and quicker for it. Nobody else is.',
      ],
    ],
  },
  {
    id: 'shadow',
    name: 'Sable',
    calling: 'Shadow Wizard',
    college: 'The Undercroft',
    role: 'Trickster',
    difficulty: 3,
    health: 225,
    armour: 0,
    colour: '#ff47a8',
    blurb:
      'Was over there a moment ago. Hides, sends a double, and is behind you by the time you notice.',
    story:
      'Officially there are ten colleges. Officially nobody called Sable went down into the crack, looked at what was there, and came back up unusually quiet.',
    cry: 'Who put out the light?',
    says: [
      "You didn't see me. Good.",
      'Turn around. Slowly.',
      "Ten colleges. That's what it says.",
    ],
    knack: ['Wall-walker', 'Hold jump to run up walls. Jump again to spring off.'],
    rule: [
      'Out of Sight',
      'While nobody sees you, your knives sharpen. Then the next throw counts as one in the back, from any side.',
    ],
    hex: 'turn',
    spells: [
      [
        'Shade Knives',
        'Three thrown knives. In the back they count as head shots; in the back from close by, they do more than double.',
      ],
      [
        'Hex',
        'A bottle of dark. It bursts, also beside whoever is in the air, and whoever is in it can barely see.',
      ],
      ['Shadowmeld', 'Vanish, and move faster, until you attack.'],
      [
        'False Self',
        'Send a copy of yourself running ahead. Break it and it bursts into darkness.',
      ],
      [
        'Nightfall',
        'Night falls on every enemy. You are quicker, and every knife finds the back.',
      ],
    ],
    others: [
      [
        'Quiet Word',
        'A word in their ear, and it hurts. It does not end Shadowmeld. If they are knocked out while it lasts, by anybody, you vanish and have it back.',
      ],
      [
        'Trapdoors',
        'Drop through a hatch and come up unseen where you look, knives sharp. Both stay open for friends. Enemies can break them.',
      ],
      [
        'Eleven of Her',
        'Ten more of you step out, and each goes looking for somebody. Whoever is found is left in the dark, and so is whoever breaks one.',
      ],
    ],
  },
  {
    id: 'stars',
    name: 'Lyra',
    calling: 'Star Wizard',
    college: 'The Grand Orrery',
    role: 'Blaster',
    difficulty: 3,
    health: 240,
    armour: 0,
    colour: '#ffd66b',
    blurb:
      'One drawn shot from very far away. Keep the distance, and she decides the fight.',
    story:
      'Astronomer Royal of a sky that keeps moving. Has worked out that each waking of the well is longer than the last, and has written to everyone about it. One person wrote back.',
    cry: 'Hold still, please.',
    says: [
      'I have worked out your chances. Do sit down.',
      'Hold still. I mean all of you.',
      'I wrote to you about this.',
    ],
    knack: ['Featherfall', 'Hold jump to fall slowly.'],
    rule: [
      'Constellations',
      'Every focused shot leaves a star where it lands. Three of them join up: the lines cut whoever crosses them, and hold whoever is inside.',
    ],
    hex: 'mend',
    spells: [
      [
        'Star Lance',
        'A shot that lands at once. Slight from the hip, deadly once you have focused through your staff.',
      ],
      [
        'Far Sight',
        'Look through your staff, and again to stop. You walk slower, and the longer you focus the harder the next shot hits.',
      ],
      [
        'Sky Hop',
        'Step up onto the air and drift down from it. Whoever is close is thrown back, and a star stays where you stood.',
      ],
      ['Gravity Well', 'Throw a small dark star. Everyone near it falls inward.'],
      [
        'Alignment',
        'The stars line up. For a while the lance needs no drawing, and walls do not stop it.',
      ],
    ],
    others: [
      [
        'Quick Stars',
        'Three slight shots in one breath, without looking through your staff. Each leaves a star where it lands: sweep them.',
      ],
      [
        'Guiding Star',
        'Throw a star, and it stays where it stops. Your whole side sees every enemy near it, through any wall, until it goes out or is shot down.',
      ],
      [
        'Falling Star',
        "A star comes down with somebody's name on it. It follows them until just before it lands, so that running only helps if it is done late.",
      ],
    ],
  },
  {
    id: 'bones',
    name: 'Ambrose',
    calling: 'Necromancer',
    college: 'The Long Acre',
    role: 'Warden',
    difficulty: 2,
    health: 300,
    armour: 50,
    colour: '#c2f5d1',
    blurb:
      'Lives off whoever is nearest. Fills the ground with the departed, and tells his friends it is not their day.',
    story:
      'Undertaker to all eleven colleges, on ground that gives everybody back. Business has been terrible. He is far too polite to mention it, and measures people while they talk.',
    cry: 'Everybody up. You too.',
    says: [
      'My condolences. In advance.',
      'Six foot, would you say? No reason.',
      'Do take your time. Everybody does, once.',
    ],
    knack: ['Dead Weight', 'Hard to push and hard to slow.'],
    rule: [
      'The Ledger',
      'Whoever is knocked out near you goes on your list, friend or not. You start with two names; there is room for five. The longer the list, the more your spells can do.',
    ],
    hex: 'turn',
    spells: [
      [
        'Soul Tithe',
        'Drink from whoever is nearest your aim, through ice or armour. The closer, the more. A third mends you, twice as much any friend nearby.',
      ],
      [
        'Pallbearers',
        'The departed climb out of the ground where you aim, looking for someone to carry. As many as there are names on your list, plus one.',
      ],
      [
        'Six Feet Under',
        'Sink into the ground, out of reach of everything, and rise where you were looking.',
      ],
      [
        'Headstone',
        'While it stands, friends close to it cannot be knocked out. Once each, and as many of them as there are names on your list.',
      ],
      [
        'The Long Procession',
        'The dead march out ahead of you, through walls and over anyone in the way. Friends take heart from them.',
      ],
    ],
    others: [
      [
        'Shroud',
        'Linen for a friend: it shelters them, and you take half of what hurts them. Alone you wear it, and whoever hits you feels half.',
      ],
      [
        'Open Grave',
        'Dig a grave where you aim. Whoever steps in first is out of the fight, out of reach, and feeding you. Every name on your list makes it wider.',
      ],
      [
        'Dearly Departed',
        'The departed get up round you. For as long as the evening lasts so does whoever is knocked out, and all of them are on your side.',
      ],
    ],
  },
  {
    id: 'time',
    name: 'Tamsin',
    calling: 'Chronomancer',
    college: 'The Meridian',
    role: 'Weaver',
    difficulty: 3,
    health: 200,
    armour: 0,
    colour: '#24e6eb',
    blurb:
      'Quick on her feet. Takes back what has just happened to a friend, and gives everyone else less time than they thought.',
    story:
      'Has lived about a third of her days twice, and was not impressed the second time either. Late for everything, and there before you.',
    cry: "It's later than you think!",
    says: [
      "You pick me. I've seen it.",
      "We've done this one. You were funnier.",
      "I'm not late. You're early.",
    ],
    knack: ['Spare Second', 'Jump again in the air to dash.'],
    rule: [
      'On Credit',
      'Cast a spell up to four seconds before it is ready. What you borrow is added to its next wait, and nobody will lend you more until you have paid some back.',
    ],
    hex: 'shatter',
    spells: [
      [
        'Second Hand',
        'A thrown clock hand. It cuts on the way out and again on the way back, and is hard to dodge for anybody flying.',
      ],
      [
        'Take It Back',
        'Undo the last three seconds for the friend you are looking at, or for yourself.',
      ],
      [
        'Double Time',
        'You run half as fast again for four seconds, and friends nearby keep up as best they can.',
      ],
      [
        'Slow Hours',
        'Throw a bubble of slow time. Enemies wade through it and their shots all but stop.',
      ],
      [
        'Midnight',
        'A great clock on the ground. Its hand can be jumped. When it strikes, be somewhere else.',
      ],
    ],
    others: [
      [
        'Again',
        'The last spell of the friend you are looking at happens a second time, and mends them a little. With nobody there, it is yours.',
      ],
      [
        'Stopwatch',
        'Throw a watch at somebody, and they stop. For three seconds they can do nothing, and nothing can hurt them.',
      ],
      [
        'Yesterday',
        'The last five seconds did not happen to anybody on your side. Where they stood, what they had, who was knocked out: all as it was.',
      ],
    ],
  },
  {
    id: 'potions',
    name: 'Juniper',
    calling: 'Alchemist',
    college: 'The Stillhouse',
    role: 'Weaver',
    difficulty: 1,
    health: 225,
    armour: 0,
    colour: '#e0f524',
    blurb:
      'The one to stand next to. Mends friends from across the court, makes them hit harder, and turns the other side into toads.',
    story:
      'Ran the kitchens until the soup brought a mouse back to life. Calls everyone darling, tastes everything herself, and has not had eyebrows since spring.',
    cry: 'Bottoms up, my darlings!',
    says: [
      'Drink this, darling. Ask me later.',
      "It's meant to smoke. A little.",
      'Eyebrows grow back! Mostly.',
    ],
    knack: ['Rubber Soles', 'Jump again as you land and you go higher. Twice.'],
    rule: [
      'Mixing',
      'Your fizz wakes up whatever your other bottles left on the ground, each in its own way.',
    ],
    hex: 'burst',
    spells: [
      [
        'Fizz',
        'Throw a bottle. It bounces once, hurts enemies and mends friends, and goes off by itself beside anybody in the air.',
      ],
      [
        'Tonic',
        'Medicine that always finds the friend you are looking at. With nobody there, you drink it yourself.',
      ],
      ['Corker', 'Pop the cork. They go one way and you go the other.'],
      [
        'On the Boil',
        'A cauldron. Friends round it mend, and hit a quarter harder. It can be broken.',
      ],
      [
        'Toad in the Hole',
        'One very large bottle. Friends feel wonderful. Everyone else is a toad.',
      ],
    ],
    others: [
      [
        'Nightcap',
        'Take a sip and throw the rest. Whoever it hits nods off, until something hurts them.',
      ],
      [
        'Black Treacle',
        'A floor that nobody leaves in a hurry. Your fizz sets it alight.',
      ],
      [
        'The Good Stuff',
        'Drinks for everybody close by. For a while nobody on your side runs out of anything, spells are back almost at once, and you all mend.',
      ],
    ],
  },
]
