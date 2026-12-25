// The game's forty-two spells, as its SpellData resources describe them (v0.25.2), some shortened to
// fit the page. The fused ones, made from two of these in a run, are left for the player to find.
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
    text: "A chord of notes gathers around you, then sings out on the music's beat as a wave of sound. Every cast of your other spells adds a note.",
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
    id: 'void_lance',
    name: 'Void Lance',
    elements: ['Arcane', 'Darkness'],
    text: 'Unleashes a short-lived lance of shadow that pulses through all enemies it touches.',
  },
  {
    id: 'cinderbreath',
    name: 'Cinderbreath',
    elements: ['Fire'],
    text: 'Throws fire tongue by tongue into a wide arc, then recharges.',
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
    text: 'Burns several beams into the nearest enemies at once. A beam that stays on the same enemy burns hotter every cast.',
  },
  {
    id: 'solar_flare',
    name: 'Solar Flare',
    elements: ['Fire', 'Light'],
    text: 'A blinding flare that burns nearby enemies and dazzles them. Stand still and it builds: wider, and hotter.',
  },
  {
    id: 'kindled_ward',
    name: 'Kindled Ward',
    elements: ['Light'],
    text: 'Motes of light that never go out. Each drifts to its own enemy and burns everything close to it; one that strays too far comes back to you.',
  },
  {
    id: 'starfall',
    name: 'Starfall',
    elements: ['Light'],
    text: 'A drizzle of falling stars over the ground around you, aimed at nothing. Walk the rain into the crowd.',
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
    text: 'Draws a warded circle where you stand. The orb ricochets inside it, weakening all it strikes.',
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
    text: 'Runes of rime cast on the wind the way you last moved, flying straight through whatever is in front of you. Walk to aim them.',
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
    text: 'A ball of pale storm-fire that bounces off the edges of the screen, burning through every enemy it passes, over walls and all.',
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
    text: 'An arc of storm-light leaps from your hand and sweeps the side you face. A second sweep crackles down the other side.',
  },
  {
    id: 'stormguard',
    name: 'Stormguard',
    elements: ['Lightning', 'Water'],
    text: 'Charges over time. When you are hit while it is charged, it blasts nearby enemies away and slows them.',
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
    text: 'Throws a homing page every few seconds, and more for every orb you pick up. Saves up to five while no enemy is near.',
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
    text: 'Sows mushrooms among the enemies around you. Each sprouts, swells, and bursts in a cloud of spores.',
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
    text: 'Opens a dark well in the swarm, never on you, that drags everything nearby into one knot, then collapses on it - hardest at its core.',
  },
  {
    id: 'black_tentacles',
    name: 'Black Tentacles',
    elements: ['Darkness', 'Poison'],
    text: 'Tears open a rift on the thickest pack. Everything inside it is slowed, and tentacles burst up out of it to lash at what is trapped.',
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
    text: 'A thin line of ink trails behind you as you walk. Come back to it to close a ring, and everything inside is struck and slowed.',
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
    text: 'Steel needles fly at the most wounded enemy in reach, and strike harder the more health it has lost.',
  },
  {
    id: 'bramble_seed',
    name: 'Bramble Seed',
    elements: ['Grass'],
    text: 'Plants a seed at your feet that grows over several seconds into a wide patch of thorns.',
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
    text: 'A thorned vine bursts from the ground beside the thickest pack and lashes across it, poisoning what it hits and throwing it aside.',
  },
  {
    id: 'windfall',
    name: 'Windfall',
    elements: ['Grass', 'Metal'],
    text: 'Plants an iron-fruited tree behind you. Enemies running into it shake its ripe fruit down on them; walk back under it and the whole crop falls.',
  },
]

export const spellById = (id: string) => spells.find((s) => s.id === id)!

export const iconSrc = (id: string) =>
  `/games/the-last-wizard-survivors/v2/spells/${id}.png`
