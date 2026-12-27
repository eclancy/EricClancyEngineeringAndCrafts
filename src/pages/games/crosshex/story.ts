// The twelve nights, the modes and the maps, as the game has them (scripts/story/Chapter*.cs,
// scripts/match/Modes.cs and scripts/arena/Maps.cs). Who is waiting at the end of each night is
// left out on purpose, and so is the start of the third letter, which gives one of them away.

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
      'I have written to all ten of you about the wakings, and only Wren was kind enough to answer. Each is longer than the last, and soon there will be one that does not end. If you do not believe me, go and look at the golem road. One of the golems has got up without being asked.',
    work: 'Walk with a golem that has set off for the well by itself.',
  },
  {
    map: 'longacre',
    title: 'Nobody Gets Up',
    letter:
      'Somebody at the Long Acre was knocked out on Tuesday, over a hedge. It is Friday, and they have not got up. I have looked at every book there is and there is no word for it. Ambrose says there is, and that he has not used it in a hundred years.',
    work: 'Hold the churchyard until morning.',
  },
  {
    map: 'frostspan',
    title: 'Both Ends at Once',
    letter:
      '… the bridge at Frostspan, which has been open since before Brynja was born. She says there is only one person who ever shut it. She will not say who, but she has put on her good boots.',
    work: 'Hold a bridge from both ends at once.',
  },
  {
    map: 'emberforge',
    title: 'The Speech',
    letter:
      'Emberforge has gone cold. It is inside a volcano. Brandt says it is nothing, and has said so four times. There is somebody in the hall, giving a speech. The students clapped at first.',
    work: 'Free the bellows, light the forge, and hear him out.',
  },
  {
    map: 'tidewater',
    title: 'By Invitation',
    letter:
      'The sea at Tidewater comes in at the door twice a day, by invitation. On Thursday it came eleven times. Merrow is not worried. He has asked, quite calmly, whether anybody owns a boat.',
    work: 'Ring three bells in a cloister that is under water half the time.',
  },
  {
    map: 'stormspire',
    title: 'The Stair',
    letter:
      'Somebody has let the storm out of the Stormspire. It has been in there for four hundred years and it has a great deal to catch up on. Tesk says he can put it back. He has asked me to write down that it was not him this time.',
    work: 'Climb faster than the storm, and find out who opened the cage.',
  },
  {
    map: 'hollowroot',
    title: 'Follow the Beasts',
    letter:
      'Wren says that the beasts have stopped running away. They are all going the same way now, quite slowly, down into Hollowroot. She thinks they are showing us something. Grumbold thinks they are after his mushrooms.',
    work: 'Follow the beasts down, and cut what is drinking from the tree.',
  },
  {
    map: 'stillhouse',
    title: 'Three Things and a Pot',
    letter:
      'Juniper has found a recipe in the back of the oldest cookbook at the Stillhouse. It is in Aunt Comfrey’s hand and it is dated on the ninth night of the war. It is called Peace. It serves eleven. Nobody has ever made it twice.',
    work: 'Fetch three things while a pot boils.',
  },
  {
    map: 'meridian',
    title: 'The Same Ten Minutes',
    letter:
      'I had written the next letter when it arrived. It is in my own hand. It says: hold the square until the clock strikes, and when Tamsin tells you that you have done this before, believe her. It is dated tomorrow.',
    work: 'Hold a square until the clock strikes. Then do it again.',
  },
  {
    map: 'orrery',
    title: 'Wrong by One Night',
    letter:
      'This is the last letter, because it is about me. Somebody has got into the Orrery and turned the sky round to a night a hundred years ago. I cannot work out when the moon will come until it is turned back. Please hurry. And please do not touch the small brass one.',
    work: 'Line up the sky while they try to stop you.',
  },
  {
    map: 'court',
    title: 'The Twelfth Night, as It Was',
    letter:
      'Moonwell Court. The well is awake, and it is remembering. If you go in now you will be in the last night of the war, with everybody in it. Do not try to win. I want to know one thing only: who broke it?',
    work: 'Get through the last night of the war, and see who broke the well.',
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
    blurb: 'One wizard against another. No second chances until the next round.',
    goal: 'Knock out the other wizard. First to three rounds.',
  },
  {
    id: 'clash',
    name: 'Rune Clash',
    who: '3 v 3',
    blurb: 'Two teams fight over one rune. Take it, then hold it.',
    goal: 'Take the rune and hold it to a hundred. Best of three.',
  },
  {
    id: 'siege',
    name: 'Golem Siege',
    who: '4 v 4',
    blurb:
      'Take the rune, wake the golem under it, and walk it through their gate. Then it is their turn.',
    goal: 'Attack and defend by turns. Whoever takes the golem further wins.',
  },
  {
    id: 'march',
    name: 'Golem March',
    who: '3 v 3',
    blurb: 'A stone golem follows whoever stands beside it.',
    goal: 'Walk the golem to the enemy gate.',
  },
  {
    id: 'coven',
    name: 'Coven Clash',
    who: '3 v 3',
    blurb: 'Three on a side and nobody comes back until the round is over.',
    goal: 'Knock out the whole enemy coven. First to three rounds.',
  },
  {
    id: 'wild',
    name: 'Wild Magic',
    who: '6 alone',
    blurb: 'Six wizards, no friends.',
    goal: 'Everyone for themselves. First to twelve knock-outs.',
  },
  {
    id: 'practice',
    name: 'Practice',
    who: 'Alone',
    blurb:
      'Straw wizards who never hit back, and one on your side. Spells come back at once.',
    goal: 'Try everything. Nothing in here hits back.',
  },
]

export const maps: { id: string; name: string; blurb: string; modes: string[] }[] = [
  {
    id: 'court',
    name: 'Moonwell Court',
    blurb: 'The ruined courtyard round the well that all magic came from.',
    modes: ['duel', 'coven', 'clash', 'wild', 'practice'],
  },
  {
    id: 'frostspan',
    name: 'Frostspan',
    blurb: 'Brynja’s bridge, a mile over nothing. It has two ends and one rule.',
    modes: ['duel', 'coven'],
  },
  {
    id: 'emberforge',
    name: 'Emberforge',
    blurb: 'A college built inside a volcano, by people who found that funny.',
    modes: ['clash', 'coven'],
  },
  {
    id: 'tidewater',
    name: 'Tidewater Cloister',
    blurb:
      'White arcades with the sea coming in at the door, twice a day, by invitation.',
    modes: ['clash', 'coven'],
  },
  {
    id: 'hollowroot',
    name: 'Hollowroot',
    blurb: 'A tree so big that people have been born, married and lost inside it.',
    modes: ['wild'],
  },
  {
    id: 'orrery',
    name: 'The Grand Orrery',
    blurb: 'A model of the sky, and since the cracking, the more accurate of the two.',
    modes: ['wild'],
  },
  {
    id: 'longacre',
    name: 'The Long Acre',
    blurb:
      'Where all eleven colleges bury their dead, or would, if any of them would hold still.',
    modes: ['siege'],
  },
  {
    id: 'meridian',
    name: 'The Meridian',
    blurb:
      'It is always about to be noon somewhere in this town. Usually in the next street.',
    modes: ['siege'],
  },
  {
    id: 'stillhouse',
    name: 'The Stillhouse',
    blurb: 'Everything brewed here is medicinal. Nobody has yet asked for what.',
    modes: ['siege'],
  },
  {
    id: 'sunscar',
    name: 'Sunscar Causeway',
    blurb: 'The golem road. They built the wells here once, and they remember the way.',
    modes: ['march'],
  },
  {
    id: 'stormspire',
    name: 'Stormspire Stair',
    blurb: 'A stair round a tower round a storm.',
    modes: ['march'],
  },
]
