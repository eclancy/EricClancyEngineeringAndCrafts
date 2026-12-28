// The game's forty-five spells, in the words of its SpellData resources (v0.25.2). The fused ones,
// made from two of these in a run, are left for the player to find.
// Icons are the game's own, copied to public/games/the-last-wizard-survivors/v2/spells/<id>.png.

export type Element =
  | 'Fire'
  | 'Ice'
  | 'Arcane'
  | 'Darkness'
  | 'Light'
  | 'Grass'
  | 'Earth'
  | 'Wind'
  | 'Lightning'
  | 'Poison'
  | 'Metal'
  | 'Water'

export interface Spell {
  id: string
  name: string
  elements: Element[]
  text: string
}

// The light end of each element's ramp in the game's palette (.ai/art-direction.md, section 3).
export const elementColour: Record<Element, string> = {
  Fire: '#FFC848',
  Ice: '#7FDCF8',
  Arcane: '#C08CFF',
  Darkness: '#B48CE8',
  Light: '#FFF0A8',
  Grass: '#9BD455',
  Earth: '#E8C48C',
  Wind: '#B4EEE0',
  Lightning: '#FFF06A',
  Poison: '#B4E04A',
  Metal: '#C4D4E8',
  Water: '#6FB8F0',
}

export const elements = Object.keys(elementColour) as Element[]

export const spells: Spell[] = [
  {
    id: 'magic_missile',
    name: 'Magic Missile',
    elements: ['Arcane'],
    text: 'Looses a fan of seeking darts at nearby enemies.',
  },
  {
    id: 'arcane_explosion',
    name: 'Canticle',
    elements: ['Arcane'],
    text: 'Notes gather around you, then burst to one side as a wave of sound. Each wave turns further around you. Casting your other spells makes it sing sooner.',
  },
  {
    id: 'familiar',
    name: 'Familiar',
    elements: ['Arcane'],
    text: 'A companion that fights for you. Choose a hound, a crow or a cat; each fights its own way.',
  },
  {
    id: 'spiritual_weapon',
    name: 'Spiritual Weapon',
    elements: ['Arcane', 'Light'],
    text: 'Conjures a weapon of light that floats at your side, rises over an enemy and swings down onto it. Take it as an axe, a hammer or a sword.',
  },
  {
    id: 'prismatic_spray',
    name: 'Prismatic Spray',
    elements: ['Arcane', 'Light'],
    text: "Splits your light into a fan of rays, one for each element you hold. Each ray pierces enemies and leaves its element's effect.",
  },
  {
    id: 'vorpal_blade',
    name: 'Vorpal Blade',
    elements: ['Arcane', 'Metal'],
    text: 'A sword leaps from enemy to enemy, and every cut is a critical hit. Enemies your other spells crit are struck first and harder. +6% crit chance for all your spells.',
  },
  {
    id: 'void_lance',
    name: 'Void Lance',
    elements: ['Arcane', 'Darkness'],
    text: 'A lance of shadow that pierces the crowd, hitting everything it touches again and again.',
  },
  {
    id: 'cinderbreath',
    name: 'Cinderbreath',
    elements: ['Fire'],
    text: 'Breathes fire in a wide arc, then recharges.',
  },
  {
    id: 'fireball',
    name: 'Fireball',
    elements: ['Fire'],
    text: 'Heaves a slow, heavy fireball over the swarm to burst in a wide blast where the pack is thickest.',
  },
  {
    id: 'meteor_swarm',
    name: 'Meteor Swarm',
    elements: ['Fire', 'Earth'],
    text: 'Calls down a volley of meteors, one after another, each streaking onto an enemy in range.',
  },
  {
    id: 'molten_shard',
    name: 'Molten Shard',
    elements: ['Fire', 'Metal'],
    text: 'Hurls a molten metal shard that pierces enemies and leaves each one it strikes ablaze.',
  },
  {
    id: 'scorching_ray',
    name: 'Scorching Ray',
    elements: ['Fire', 'Arcane'],
    text: 'Burns several enemies at once with beams. A beam that stays on one enemy gets hotter, up to triple damage.',
  },
  {
    id: 'solar_flare',
    name: 'Solar Flare',
    elements: ['Fire', 'Light'],
    text: 'A blinding flare burns nearby enemies and makes them hit less hard. Stand still and it grows wider and hotter; a step resets it.',
  },
  {
    id: 'kindled_ward',
    name: 'Kindled Ward',
    elements: ['Light'],
    text: 'Lights that never go out. Each drifts to an enemy and burns everything near it.',
  },
  {
    id: 'starfall',
    name: 'Starfall',
    elements: ['Light'],
    text: 'Stars rain down around you at random, each with a small burst. Walk to bring the rain to the crowd.',
  },
  {
    id: 'aegis_ward',
    name: 'Aegis Ward',
    elements: ['Light', 'Metal'],
    text: 'Raises a shield that absorbs damage. Once it breaks, it comes back after its recharge.',
  },
  {
    id: 'orb_of_ages',
    name: 'Orb of Ages',
    elements: ['Light', 'Earth'],
    text: 'Draws a circle where you stand. An orb bounces around inside it, hitting and weakening enemies.',
  },
  {
    id: 'cone_of_cold',
    name: 'Cone of Cold',
    elements: ['Ice'],
    text: 'Unleashes a cone of freezing air the way you are facing, damaging and slowing everything caught in it. Walk to aim it.',
  },
  {
    id: 'frost_shard',
    name: 'Frost Shard',
    elements: ['Ice', 'Water'],
    text: 'Every enemy that dies shatters, spraying ice into whatever is beside it.',
  },
  {
    id: 'glacial_spike',
    name: 'Glacial Spike',
    elements: ['Ice', 'Earth'],
    text: 'Erupts spikes of ice from the ground, impaling nearby enemies before they sink away.',
  },
  {
    id: 'sleet_runes',
    name: 'Sleet Runes',
    elements: ['Ice', 'Wind'],
    text: 'Throws ice runes straight ahead, the way you last moved, through everything in front of you. Walk to aim them.',
  },
  {
    id: 'riptide',
    name: 'Riptide',
    elements: ['Water'],
    text: 'Sends a surge of water tearing through everything in a line, dragging what it passes.',
  },
  {
    id: 'corposant',
    name: 'Ball Lightning',
    elements: ['Lightning'],
    text: 'A ball of storm-fire that bounces off the edges of the screen for a few seconds, burning every enemy it passes.',
  },
  {
    id: 'chain_lightning',
    name: 'Chain Lightning',
    elements: ['Lightning'],
    text: 'Arcs a heavy bolt that jumps to a nearby enemy, losing almost no force on the way.',
  },
  {
    id: 'stormsweep',
    name: 'Stormsweep',
    elements: ['Lightning'],
    text: 'Lightning sweeps the ground on the side you face, then again on the other side. Turn to aim it.',
  },
  {
    id: 'stormguard',
    name: 'Stormguard',
    elements: ['Lightning', 'Water'],
    text: 'Charges over time. The next hit you take blasts nearby enemies away, hurting and slowing them. Then it charges again.',
  },
  {
    id: 'cyclone_slash',
    name: 'Bladewind',
    elements: ['Wind'],
    text: 'A whirlwind around you that widens and spins faster the longer you keep moving, and collapses when you stop.',
  },
  {
    id: 'folio',
    name: 'Folio',
    elements: ['Wind'],
    text: 'Throws homing pages at enemies. Every experience orb you pick up throws more: the bigger the orb, the more pages.',
  },
  {
    id: 'gale_blade',
    name: 'Gale Blade',
    elements: ['Wind', 'Lightning'],
    text: 'Throws a spinning wind blade out past the nearest enemy and back to your hand, cutting everything on both legs.',
  },
  {
    id: 'hunters_draw',
    name: "Hunter's Draw",
    elements: ['Wind', 'Metal'],
    text: 'Charges while you run and shoots when you stop. The longer you run, the harder it hits.',
  },
  {
    id: 'toxic_spore_burst',
    name: 'Spore Burst',
    elements: ['Wind', 'Poison'],
    text: 'Plants mushrooms among the enemies around you. They swell and burst in a cloud of poison.',
  },
  {
    id: 'iron_palisade',
    name: 'Iron Palisade',
    elements: ['Metal'],
    text: 'Drives a line of iron stakes up between you and the nearest pack, shoving back and cutting whatever walks into it.',
  },
  {
    id: 'obsidian_spike',
    name: 'Obsidian Spike',
    elements: ['Earth'],
    text: 'Erupts a spike of black stone beneath the nearest enemy.',
  },
  {
    id: 'hollow_star',
    name: 'Hollow Star',
    elements: ['Darkness'],
    text: 'Opens a dark well in the swarm that drags enemies together, then collapses on them. Hits hardest at its center.',
  },
  {
    id: 'black_tentacles',
    name: 'Black Tentacles',
    elements: ['Darkness', 'Poison'],
    text: 'Opens a rift under the thickest pack. Enemies inside are slowed while tentacles lash them.',
  },
  {
    id: 'gloam_veil',
    name: 'Gloam Veil',
    elements: ['Darkness', 'Wind'],
    text: 'While you move, a veil of dusk rises around you and you dodge more hits. Standing still, it falls away.',
  },
  {
    id: 'gravewell',
    name: 'Gravewell',
    elements: ['Darkness', 'Earth'],
    text: 'Opens a pit ahead of the swarm. When an enemy steps on it, it collapses, damaging everything close and holding them in place.',
  },
  {
    id: 'ink_ring',
    name: 'Ink Ring',
    elements: ['Darkness', 'Water'],
    text: 'You trail a line of ink as you walk. Walk back to your own line to close a ring: everything inside is hit and slowed.',
  },
  {
    id: 'contagion',
    name: 'Contagion',
    elements: ['Poison'],
    text: 'Infects one enemy with a plague that jumps to everything around it when it dies.',
  },
  {
    id: 'lancet',
    name: 'Lancet',
    elements: ['Poison', 'Metal'],
    text: 'Fires needles at a boss or elite, or else at the most wounded enemy. They cause bleeding and hit harder the more hurt the target is. Ordinary enemies under 10% health die at once.',
  },
  {
    id: 'bramble_seed',
    name: 'Bramble Seed',
    elements: ['Grass'],
    text: 'Plants a seed at your feet that grows over several seconds into a wide patch of thorns.',
  },
  {
    id: 'harvest_home',
    name: 'Harvest Home',
    elements: ['Grass'],
    text: 'A hare runs the field, and every experience orb on the map flies to you. Once a minute at first, then more often.',
  },
  {
    id: 'mirefoot',
    name: 'Mirefoot',
    elements: ['Grass', 'Water'],
    text: 'Leaves a trail of bog behind you that slows the enemies following you.',
  },
  {
    id: 'thorn_vine',
    name: 'Thorned Vine',
    elements: ['Grass', 'Poison'],
    text: 'A thorned vine lashes across the thickest pack, poisoning enemies and throwing them aside.',
  },
  {
    id: 'windfall',
    name: 'Windfall',
    elements: ['Grass', 'Metal'],
    text: 'Plants a fruit tree behind you. Enemies that run into it shake the fruit onto themselves; walk under it yourself to drop it all for +50% damage.',
  },
]

export const spellById = (id: string) => spells.find((s) => s.id === id)!

export const iconSrc = (id: string) =>
  `/games/the-last-wizard-survivors/v2/spells/${id}.png`
