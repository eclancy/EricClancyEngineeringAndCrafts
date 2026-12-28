// The eleven wizards of Crosshex, told for somebody who has never played: what kind of fighter each
// one is, and what each spell does in one plain sentence. The numbers and the order of the spells
// are the game's own (data/wizards and data/abilities).

export const ART = '/games/crosshex/'

/** A picture or clip that has been drawn or filmed again under its old name. Browsers keep these for
    up to a month, so raise the number whenever one of them changes. */
export const fresh = (file: string) => `${ART}${file}?v=3`

/** What kind of fighter somebody is, in a word that any player of shooters knows. */
export type Role =
  | 'Tank'
  | 'Bruiser'
  | 'Healer'
  | 'Support'
  | 'Summoner'
  | 'Assassin'
  | 'Sniper'
  | 'Duelist'
  | 'Bomber'

export interface Wizard {
  id: string
  name: string
  calling: string
  role: Role
  difficulty: number
  colour: string
  /** What they are good at, and how they fight. */
  about: string
  /** What the portrait shows, for people who cannot see it. */
  looks: string
  /** What only they can do without casting anything: how they get about, and a power of their own. */
  move: [string, string]
  passive: [string, string]
  /** Left button, right button, Shift, E and the ultimate. */
  spells: [string, string][]
  /** The other spells for the right button, E and the ultimate. */
  others: [string, string][]
}

/** A place on signs.jpg: a row for each wizard, a column for each spell as the game lists them. */
export const SPELL_COLUMNS = [0, 1, 3, 4, 6]
export const OTHER_COLUMNS = [2, 5, 7]

export const wizards: Wizard[] = [
  {
    id: 'fire',
    name: 'Brandt',
    calling: 'Fire Wizard',
    role: 'Bomber',
    difficulty: 1,
    colour: '#ff5c1f',
    about:
      'Flies above the fight and drops exploding fireballs on it. Great against groups, and hard to reach.',
    looks:
      'Brandt, a grinning man with a black beard, a red pointed hat and a flame over his open palm',
    move: ['Hot Heels', 'Hold jump to fly.'],
    passive: ['Heat', 'Direct hits make your blasts bigger. Overheat, and you drop.'],
    spells: [
      ['Fireball', 'Shoot a fireball that explodes when it lands.'],
      ['Dragon Breath', 'Hold to breathe fire at anyone close.'],
      ['Ember Leap', 'Blast yourself into the air and burn anyone below.'],
      ['Ring of Fire', 'Make a ring of flames that burns whoever crosses it.'],
      ['The Sky Is Burning', 'Fly without limit while fire rains down below you.'],
    ],
    others: [
      ['Firecracker', 'Throw a sticky bomb, then press again to set it off.'],
      ['Kindling', 'Make a friend’s shots set enemies on fire.'],
      ['Meteor Storm', 'Call meteors down on an area.'],
    ],
  },
  {
    id: 'earth',
    name: 'Grumbold',
    calling: 'Earth Wizard',
    role: 'Tank',
    difficulty: 1,
    colour: '#8cc740',
    about:
      'Slow, and very hard to knock out. Blocks the way with walls, soaks up damage and crushes anyone close.',
    looks:
      'Grumbold, a broad, frowning man with a huge brown beard, and moss and mushrooms growing on his hat',
    move: ['Landslide', 'Crouch in the air to drop like a rock.'],
    passive: ['Rubble', 'Your boulders stay where they land, ready to be kicked.'],
    spells: [
      ['Boulder Toss', 'Throw a heavy boulder. It is slow, but it hits hard.'],
      ['Rock Wall', 'Raise a wall that blocks shots and movement.'],
      ['Tremor', 'Leap, slam the ground and throw enemies into the air.'],
      ['Stone Skin', 'Turn to stone for extra health.'],
      ['Feel the Mountain Move!', 'Become a stone giant whose every step hurts.'],
    ],
    others: [
      ['Millstone', 'Roll a millstone over everyone in its way.'],
      ['Standing Stone', 'Raise a stone that pulls enemy shots into itself.'],
      ['Earthquake', 'Split the ground to hurt and slow enemies on it.'],
    ],
  },
  {
    id: 'water',
    name: 'Merrow',
    calling: 'Water Wizard',
    role: 'Healer',
    difficulty: 2,
    colour: '#33a8ff',
    about:
      'Heals friends and hurts enemies with the same shots. Washes attackers away, and slips out of danger as mist.',
    looks:
      'Merrow, a smiling old man with a long white beard, a blue hat and a ball of water over his palm',
    move: ['Undertow', 'Slide almost twice as far.'],
    passive: ['The Tide', 'Every 8 seconds, swap between healing more and hurting more.'],
    spells: [
      ['Tide Bolts', 'Fire three bolts that hurt enemies and heal friends.'],
      ['Riptide', 'Send out a wave that carries enemies away.'],
      ['Mist Form', 'Turn to mist. You are fast, and nothing can hit you.'],
      ['Healing Spring', 'Make a spring that heals you and friends in it.'],
      ['Maelstrom', 'Open a whirlpool that drags enemies in, then bursts.'],
    ],
    others: [
      ['Lifeline', 'Pull a friend to safety and heal them.'],
      ['Fog Bank', 'Make fog that only your team can see through.'],
      ['High Water', 'Flood the area to heal friends and slow enemies.'],
    ],
  },
  {
    id: 'electricity',
    name: 'Tesk',
    calling: 'Storm Wizard',
    role: 'Duelist',
    difficulty: 3,
    colour: '#cc8cff',
    about:
      'Fast and fragile. Dashes in, locks on with lightning and wins if he can hold on long enough.',
    looks:
      'Tesk, a grinning man with a yellow beard shaped like a lightning bolt, a crooked purple hat and copper coils on both shoulders',
    move: ['Twice', 'Jump again in the air.'],
    passive: ['Static', 'Running charges you, so your lightning hits more enemies.'],
    spells: [
      ['Live Wire', 'Lock on up close. The longer you hold it, the more it hurts.'],
      ['Ball Lightning', 'Release a slow orb that shocks anyone it passes.'],
      ['Flash Step', 'Dash a short way. You have two.'],
      ['Birdcage', 'Put up a cage that stops shots and shocks intruders.'],
      ['Overcharge', 'Run faster, reach further and shock everyone near you.'],
    ],
    others: [
      ['Jump Lead', 'Link two enemies, so that hurting one hurts both.'],
      ['Loose Sparks', 'Leave a trail of sparks that shock anyone close.'],
      ['Thunderhead', 'Bring a storm cloud that strikes enemies for you.'],
    ],
  },
  {
    id: 'frost',
    name: 'Brynja',
    calling: 'Frost Wizard',
    role: 'Tank',
    difficulty: 1,
    colour: '#9ee6ff',
    about:
      'Leads from the front. Protects the team with a wall of ice, then charges in and freezes the enemy.',
    looks:
      'Brynja, a stern woman with blonde braids, blue war paint and ice on her fur hat',
    move: ['Black Ice', 'The longer you run straight, the faster you go.'],
    passive: ['Stored Winter', 'Damage your shield stops powers up your next swing.'],
    spells: [
      ['Cold Front', 'Swing freezing mist at everyone in front of you.'],
      ['Glacier Shield', 'Hold up a wall of ice that blocks everything in front.'],
      ['Avalanche', 'Charge ahead and bowl over everyone in the way.'],
      ['Hoarfrost', 'Freeze the ground to slow enemies, then hold them.'],
      ['Absolute Zero', 'Call a blizzard that freezes enemies solid.'],
    ],
    others: [
      ['Fetch', 'Hook an enemy and pull them to you.'],
      ['Ice Bridge', 'Make a bridge that anyone can walk on.'],
      ['Snowed In', 'Build a snow shelter that heals and protects friends.'],
    ],
  },
  {
    id: 'beasts',
    name: 'Wren',
    calling: 'Beast Wizard',
    role: 'Summoner',
    difficulty: 2,
    colour: '#40f2b8',
    about:
      'Never fights alone. Her spirit hound chases down enemies and guards friends while she stays back.',
    looks:
      'Wren, a woman with wide green eyes and brown braids, in a deer hood with antlers',
    move: ['Fawn’s Leap', 'Jump half as high again.'],
    passive: ['The Pack', 'A spirit hound fights beside you, always.'],
    spells: [
      ['Spirit Swallows', 'Send little birds that steer toward enemies.'],
      ['Hunter’s Mark', 'Mark an enemy to hurt them more and set the hound on them.'],
      ['Trade Places', 'Swap places with your hound.'],
      ['Look After', 'Tell your hound to guard and heal a friend.'],
      ['The Great Beast', 'Call a giant beast to fight on your side.'],
    ],
    others: [
      ['Whistle', 'Send your hound to a spot, where it bites harder.'],
      ['Old Badger', 'Wake a badger that stands in the way of shots.'],
      ['Stampede', 'Send a stampede straight ahead, even through walls.'],
    ],
  },
  {
    id: 'shadow',
    name: 'Sable',
    calling: 'Shadow Wizard',
    role: 'Assassin',
    difficulty: 3,
    colour: '#ff47a8',
    about:
      'Turns invisible, gets behind you and strikes. Deadly from the back, and weaker in a fair fight.',
    looks:
      'Sable, a white-haired woman in a black hood, half her face behind a crescent moon mask',
    move: ['Wall-walker', 'Hold jump to run up walls.'],
    passive: ['Out of Sight', 'Stay unseen, and your next throw counts as a backstab.'],
    spells: [
      ['Shade Knives', 'Throw three knives that hurt far more from behind.'],
      ['Hex', 'Throw a bottle of darkness that blinds enemies.'],
      ['Shadowmeld', 'Turn invisible and move faster until you attack.'],
      ['False Self', 'Send out a copy of yourself to fool enemies.'],
      ['Nightfall', 'Blind every enemy. Every knife counts as a backstab.'],
    ],
    others: [
      ['Quiet Word', 'Hurt an enemy without giving yourself away.'],
      ['Trapdoors', 'Drop through the floor and come up somewhere else.'],
      ['Eleven of Her', 'Send ten copies of yourself after the enemy.'],
    ],
  },
  {
    id: 'stars',
    name: 'Lyra',
    calling: 'Star Wizard',
    role: 'Sniper',
    difficulty: 3,
    colour: '#ffd66b',
    about:
      'Takes enemies out from across the map with one aimed shot. Keep your distance: up close she is in trouble.',
    looks:
      'Lyra, a woman with white hair, a gold monocle, a tall blue hat with planets round it and a star over her hand',
    move: ['Featherfall', 'Hold jump to fall slowly.'],
    passive: ['Constellations', 'Three aimed shots join into a trap of light.'],
    spells: [
      ['Star Lance', 'An instant shot. Weak from the hip, deadly when aimed.'],
      ['Far Sight', 'Zoom in. The longer you aim, the harder you hit.'],
      ['Sky Hop', 'Hop into the air and push back anyone close.'],
      ['Gravity Well', 'Throw a dark star that pulls enemies in.'],
      ['Alignment', 'Shoot at full power, straight through walls.'],
    ],
    others: [
      ['Quick Stars', 'Fire three quick shots without aiming.'],
      ['Guiding Star', 'Throw a star that shows enemies through walls.'],
      ['Falling Star', 'Drop a star on one enemy. It follows them down.'],
    ],
  },
  {
    id: 'bones',
    name: 'Ambrose',
    calling: 'Necromancer',
    role: 'Bruiser',
    difficulty: 2,
    colour: '#c2f5d1',
    about:
      'Drains life from whoever is close to keep himself and his team going, and raises the dead to help.',
    looks:
      'Ambrose, a gaunt grey man with long white hair, tipping a tall top hat with candles on its brim',
    move: ['Dead Weight', 'Hard to push, and hard to slow.'],
    passive: ['The Ledger', 'Every knock-out near you makes your spells stronger.'],
    spells: [
      ['Soul Tithe', 'Drain an enemy’s life to heal you and friends nearby.'],
      ['Pallbearers', 'Raise the dead to go after your enemies.'],
      ['Six Feet Under', 'Sink into the ground and rise somewhere else.'],
      ['Headstone', 'Put up a stone that saves friends from a knock-out.'],
      ['The Long Procession', 'Send the dead marching over everyone ahead.'],
    ],
    others: [
      ['Shroud', 'Shelter a friend by taking half of their damage.'],
      ['Open Grave', 'Dig a grave that traps an enemy and heals you.'],
      ['Dearly Departed', 'Whoever is knocked out gets up on your side.'],
    ],
  },
  {
    id: 'time',
    name: 'Tamsin',
    calling: 'Time Wizard',
    role: 'Support',
    difficulty: 3,
    colour: '#24e6eb',
    about:
      'Rewinds the damage friends have taken, speeds them up and slows the enemy down. Quick on her feet.',
    looks:
      'Tamsin, a laughing young woman with teal hair and one white streak, in front of a big brass clock wheel',
    move: ['Spare Second', 'Jump again in the air to dash.'],
    passive: ['On Credit', 'Cast a spell early, and wait longer for the next.'],
    spells: [
      ['Second Hand', 'Throw a blade that cuts going out and coming back.'],
      ['Take It Back', 'Rewind a friend, or yourself, by three seconds.'],
      ['Double Time', 'You and nearby friends run faster.'],
      ['Slow Hours', 'Throw a bubble that slows enemies and their shots.'],
      ['Midnight', 'Lay down a giant clock that hits hard when it strikes.'],
    ],
    others: [
      ['Again', 'Repeat the last spell a friend cast.'],
      ['Stopwatch', 'Freeze an enemy in time for three seconds.'],
      ['Yesterday', 'Rewind your whole team by five seconds.'],
    ],
  },
  {
    id: 'potions',
    name: 'Juniper',
    calling: 'Alchemist',
    role: 'Healer',
    difficulty: 1,
    colour: '#e0f524',
    about:
      'Throws potions that heal friends and burst on enemies. Makes her team hit harder. Easy to pick up.',
    looks:
      'Juniper, a cheerful woman with auburn curls and round glasses, holding up a bubbling potion',
    move: ['Rubber Soles', 'Jump again as you land to go higher.'],
    passive: ['Mixing', 'Your Fizz sets off the potions you have left lying about.'],
    spells: [
      ['Fizz', 'Throw a bouncing potion that hurts enemies and heals friends.'],
      ['Tonic', 'Throw a healing potion that always finds your friend.'],
      ['Corker', 'Pop a cork to blast enemies away and yourself back.'],
      ['On the Boil', 'Set up a cauldron that heals friends and powers them up.'],
      ['Toad in the Hole', 'Heal your friends and turn enemies into toads.'],
    ],
    others: [
      ['Nightcap', 'Put an enemy to sleep until something hurts them.'],
      ['Black Treacle', 'Spill sticky treacle to slow enemies. It burns, too.'],
      ['The Good Stuff', 'Heal your team and get everyone’s spells back fast.'],
    ],
  },
]
