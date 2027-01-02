// The twelve nights, the modes and the maps (in the game: scripts/story/Chapter*.cs,
// scripts/match/Modes.cs and scripts/arena/Maps.cs). What is said of the maps is plainer here than
// in the game, for people who have never played it. Who is waiting at the end of each night is
// left out on purpose.

export interface Night {
  map: string
  title: string
  /** What Lyra has written about it. The last night has no letter. */
  letter?: string
  work: string
}

export const chapters = [
  'The Letters',
  'Three Old Friends',
  'What the Beasts Knew',
  'The Thirteenth Night',
]

export const nights: Night[] = [
  {
    map: 'sunscar',
    title: 'The One on the Road',
    letter:
      'One of the golems has got up without being asked. Please go and see where it is going.',
    work: 'Walk with the golem that woke up by itself.',
  },
  {
    map: 'longacre',
    title: 'Nobody Gets Up',
    letter: 'Mr Tully was knocked out on Tuesday. It is Friday, and he has not got up.',
    work: 'Hold the churchyard until morning.',
  },
  {
    map: 'frostspan',
    title: 'Both Ends at Once',
    letter:
      'The bridge at Frostspan has been open for a hundred years. Tonight, somebody shut it.',
    work: 'Hold a bridge from both ends at once.',
  },
  {
    map: 'emberforge',
    title: 'The Speech',
    letter:
      'Emberforge has gone cold. It is inside a volcano. Somebody is in the hall, giving a speech.',
    work: 'Light the forge, and stop the speech.',
  },
  {
    map: 'tidewater',
    title: 'By Invitation',
    letter:
      'The sea comes in at Tidewater twice a day. On Thursday it came eleven times. Does anybody own a boat?',
    work: 'Ring the bells that send the sea home.',
  },
  {
    map: 'stormspire',
    title: 'The Stair',
    letter:
      'Somebody has let the storm out of the Stormspire. Tesk would like it known that it was not him.',
    work: 'Put the storm back in its cage.',
  },
  {
    map: 'hollowroot',
    title: 'Follow the Beasts',
    letter:
      'The beasts have stopped running away. They are all walking into Hollowroot. Wren says to follow them.',
    work: 'Find out what is drinking from the tree.',
  },
  {
    map: 'stillhouse',
    title: 'Three Things and a Pot',
    letter:
      'Juniper has found a recipe called Peace. It serves eleven. Nobody has ever made it twice.',
    work: 'Fetch three things while a pot boils.',
  },
  {
    map: 'meridian',
    title: 'The Same Ten Minutes',
    letter:
      'A letter has come, in my own hand. It says to believe Tamsin. It is dated tomorrow.',
    work: 'Hold a square until the clock strikes. Then do it again.',
  },
  {
    map: 'orrery',
    title: 'Wrong by One Night',
    letter:
      'Somebody has turned my sky back by a hundred years. Please hurry, and do not touch the small brass one.',
    work: 'Put the sky back as it was.',
  },
  {
    map: 'court',
    title: 'The Twelfth Night, as It Was',
    letter:
      'The well is remembering the last night of the war. Go in, and see who broke it.',
    work: 'See who broke the well.',
  },
  { map: 'well', title: 'Under the Well', work: 'Go down.' },
]

export interface Mode {
  id: string
  name: string
  who: string
  blurb: string
  goal: string
}

export const modes: Mode[] = [
  {
    id: 'duel',
    name: 'Duel',
    who: '1 v 1',
    blurb: 'One against one.',
    goal: 'First to three rounds.',
  },
  {
    id: 'clash',
    name: 'Rune Clash',
    who: '3 v 3',
    blurb: 'Two teams fight over one spot.',
    goal: 'Take the rune, and hold it to 100%.',
  },
  {
    id: 'siege',
    name: 'Golem Siege',
    who: '4 v 4',
    blurb: 'Push a stone golem through the enemy gate. Then swap sides.',
    goal: 'Push the golem further than they do.',
  },
  {
    id: 'march',
    name: 'Golem March',
    who: '3 v 3',
    blurb: 'Two teams fight over one golem.',
    goal: 'Stand by the golem to push it to their gate.',
  },
  {
    id: 'coven',
    name: 'Coven Clash',
    who: '3 v 3',
    blurb: 'Three against three. If you are out, you wait for the next round.',
    goal: 'Knock out their whole team. First to three.',
  },
  {
    id: 'wild',
    name: 'Wild Magic',
    who: '6 alone',
    blurb: 'Everyone for themselves.',
    goal: 'First to twelve knock-outs wins.',
  },
  {
    id: 'practice',
    name: 'Practice',
    who: 'Alone',
    blurb: 'Try every spell on straw wizards.',
    goal: 'Nothing here hits back.',
  },
]

export const maps: { id: string; name: string; blurb: string; modes: string[] }[] = [
  {
    id: 'court',
    name: 'Moonwell Court',
    blurb:
      'A ruined castle courtyard, a garden whose walls rise and sink, and a moon dial with turning bridges.',
    modes: ['duel', 'coven', 'clash', 'wild', 'practice'],
  },
  {
    id: 'frostspan',
    name: 'Frostspan',
    blurb:
      'A bridge in the mountains, a pass with cable cars, and a frozen lake that gives way.',
    modes: ['duel', 'coven'],
  },
  {
    id: 'emberforge',
    name: 'Emberforge',
    blurb:
      'A forge inside a volcano, with a hammer as big as a house and ground that sinks into the lava.',
    modes: ['clash', 'coven'],
  },
  {
    id: 'tidewater',
    name: 'Tidewater Cloister',
    blurb: 'White arches by the sea, baths with lifts, and sandbars that come and go.',
    modes: ['clash', 'coven'],
  },
  {
    id: 'hollowroot',
    name: 'Hollowroot',
    blurb:
      'Three storeys inside a giant tree. Toadstools throw you up, or grow under your feet.',
    modes: ['wild'],
  },
  {
    id: 'orrery',
    name: 'The Grand Orrery',
    blurb:
      'A giant model of the planets, floating in the night sky. It turns while you fight on it.',
    modes: ['wild'],
  },
  {
    id: 'longacre',
    name: 'The Long Acre',
    blurb:
      'An autumn village with a graveyard on the hill, and a ferry that sails through the air.',
    modes: ['siege'],
  },
  {
    id: 'meridian',
    name: 'The Meridian',
    blurb: 'A sunny town of clockmakers. A cogwheel carries you over the gulf.',
    modes: ['siege'],
  },
  {
    id: 'stillhouse',
    name: 'The Stillhouse',
    blurb: 'A potion distillery in the woods. It starts on a hill and ends indoors.',
    modes: ['siege'],
  },
  {
    id: 'sunscar',
    name: 'Sunscar Causeway',
    blurb: 'A desert road over a deep gorge, and an oasis with flying carpets.',
    modes: ['march'],
  },
  {
    id: 'stormspire',
    name: 'Stormspire Stair',
    blurb: 'A road round a tower with a storm inside, and balloons up to its balcony.',
    modes: ['march'],
  },
]
