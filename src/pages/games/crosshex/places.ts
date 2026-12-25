export interface Place {
  /** Also the name of its picture in public/games/crosshex/art/maps. */
  id: string
  name: string
  text: string
  modes: string
  alt: string
}

// The places and their lines are the game's own (docs/WORLD.md). The twelfth is only in the story,
// so it is not shown.
export const places: Place[] = [
  {
    id: 'court',
    name: 'Moonwell Court',
    text: 'Where it started. The well is still here, in pieces, and still damp.',
    modes: 'Every mode but the golems',
    alt: 'A ruined courtyard at violet dusk, with a chequered platform round the broken well.',
  },
  {
    id: 'frostspan',
    name: 'Frostspan',
    text: "Brynja's bridge, a mile over nothing. It has two ends and one rule.",
    modes: 'Duel, Coven Clash',
    alt: 'A stone bridge and bell tower in the snow, under a green aurora.',
  },
  {
    id: 'emberforge',
    name: 'Emberforge',
    text: 'A college built inside a volcano by people who found that funny.',
    modes: 'Rune Clash, Coven Clash',
    alt: 'An iron platform hung on four chains over glowing lava.',
  },
  {
    id: 'tidewater',
    name: 'Tidewater Cloister',
    text: 'White arcades with the sea coming in at the door, twice a day, by invitation.',
    modes: 'Rune Clash, Coven Clash',
    alt: 'White arches and blue chequered tiles by the sea, with a striped lighthouse.',
  },
  {
    id: 'hollowroot',
    name: 'Hollowroot',
    text: 'A tree so big that people have been born, married and lost inside it.',
    modes: 'Wild Magic',
    alt: 'Wooden walkways inside a giant hollow tree, lit by small windows and glowing mushrooms.',
  },
  {
    id: 'orrery',
    name: 'The Grand Orrery',
    text: 'A model of the sky, and since the cracking, the more accurate of the two.',
    modes: 'Wild Magic',
    alt: 'Brass walkways among hanging planets under a huge moon.',
  },
  {
    id: 'sunscar',
    name: 'Sunscar Causeway',
    text: 'The golem road. They built the wells here once. They remember the way.',
    modes: 'Golem March',
    alt: 'A red desert canyon with a giant stone golem sitting over the road.',
  },
  {
    id: 'stormspire',
    name: 'Stormspire Stair',
    text: 'A stair round a tower round a storm.',
    modes: 'Golem March',
    alt: 'A round stone tower with a stair winding up it, above purple storm clouds.',
  },
  {
    id: 'longacre',
    name: 'The Long Acre',
    text: "Ambrose's village, and the ground it lives off. The dead are at the far end, where it is quieter.",
    modes: 'Golem Siege',
    alt: 'A timbered village street at dusk, with lit windows and a full moon.',
  },
  {
    id: 'meridian',
    name: 'The Meridian',
    text: "Tamsin's town, on the line where one day becomes the next. No two clocks agree and all of them are right.",
    modes: 'Golem Siege',
    alt: 'A bright town square with green roofs, a yellow house and a clock tower.',
  },
  {
    id: 'stillhouse',
    name: 'The Stillhouse',
    text: "Juniper's old kitchen: a garden, a mill, and a hall of copper stills the size of houses.",
    modes: 'Golem Siege',
    alt: 'A brick hall with an enormous copper still over a fire.',
  },
]

export const modes = [
  {
    name: 'Duel',
    who: '1 v 1',
    text: 'One wizard against another. No second chances until the next round.',
  },
  {
    name: 'Rune Clash',
    who: '3 v 3',
    text: 'Two teams fight over one rune. Take it, then hold it.',
  },
  {
    name: 'Golem Siege',
    who: '4 v 4',
    text: 'Take the rune, wake the golem under it, and walk it through their gate. Then it is their turn.',
  },
  {
    name: 'Golem March',
    who: '3 v 3',
    text: 'A stone golem follows whoever stands beside it. Walk it to the enemy gate.',
  },
  {
    name: 'Coven Clash',
    who: '3 v 3',
    text: 'Three on a side, and nobody comes back until the round is over.',
  },
  {
    name: 'Wild Magic',
    who: '6, all enemies',
    text: 'Six wizards, no friends.',
  },
  {
    name: 'Practice',
    who: 'Alone',
    text: 'Straw wizards who never hit back, and spells that come back at once.',
  },
]
