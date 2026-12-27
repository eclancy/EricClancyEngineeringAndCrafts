import { ART, hexes, wizards, type Wizard } from './wizards'

// Forty-five seconds at the bottom of the well: a small, flat version of the one idea the story
// is built on. Your plain shots leave a hex on whoever they hit, and only somebody else's spell
// sets it off. What it does then is up to whose hex it was, as in the game. Drawn on a canvas
// with the game's own creatures; nothing in here knows about React.

export const WIDE = 960
export const TALL = 540
const LASTS = 45
const WELL = { x: 0.51 * WIDE, y: 0.665 * TALL }

/** What a friend throws in: a spell of theirs from the game that would do for this. */
const THROWN: Record<string, string> = {
  fire: 'Dragon Breath',
  earth: 'Tremor',
  water: 'Riptide',
  electricity: 'Ball Lightning',
  frost: 'Avalanche',
  beasts: 'Whistle',
  shadow: 'Hex',
  stars: 'Gravity Well',
  bones: 'Pallbearers',
  time: 'Slow Hours',
  potions: 'Corker',
}
export const thrownBy = (id: string) => THROWN[id]

type Kind = 'dreg' | 'slinger' | 'leech' | 'lid' | 'hulk'

const KINDS: Record<Kind, { life: number; pace: number; size: number; bite: number }> = {
  dreg: { life: 5, pace: 0.105, size: 1, bite: 15 },
  slinger: { life: 4, pace: 0.135, size: 0.95, bite: 15 },
  leech: { life: 4, pace: 0.15, size: 0.9, bite: 10 },
  lid: { life: 7, pace: 0.08, size: 1.15, bite: 20 },
  hulk: { life: 16, pace: 0.055, size: 1.7, bite: 40 },
}

interface Foe {
  kind: Kind
  life: number
  /** 0 as it climbs out of the well, 1 when it has reached you. */
  near: number
  /** Where it is heading, -1 far left to 1 far right. */
  lane: number
  sway: number
  hits: number
  hexed: boolean
  stopped: number
  turned: number
  bare: boolean
  hurt: number
  gone: number
}

interface Spark {
  x: number
  y: number
  vx: number
  vy: number
  left: number
  size: number
  colour: string
}

interface Ring {
  x: number
  y: number
  from: number
  to: number
  age: number
  lasts: number
  colour: string
}

interface Word {
  x: number
  y: number
  text: string
  age: number
  colour: string
  big: boolean
}

export interface Tally {
  seconds: number
  health: number
  out: number
  crossed: number
  /** 0 to 1: how ready your friend is. */
  ready: number
}

export interface Ending extends Tally {
  won: boolean
}

const pick = <T>(from: readonly T[]) => from[Math.floor(Math.random() * from.length)]
const clamp = (v: number, low: number, high: number) => Math.min(high, Math.max(low, v))

const pictures = new Map<string, HTMLImageElement>()
function picture(path: string) {
  let image = pictures.get(path)
  if (!image) {
    image = new Image()
    image.src = `${ART}${path}`
    pictures.set(path, image)
  }
  return image
}

type Look = 'plain' | 'hurt' | 'turned' | 'stopped'
const TINTS: Record<Look, [string, number]> = {
  plain: ['#000', 0],
  hurt: ['#ffffff', 0.62],
  turned: ['#ff4fd8', 0.42],
  stopped: ['#9fc4ff', 0.55],
}
const painted = new Map<string, HTMLCanvasElement>()

/** One of the Kept, its foot lost in the mist, in the colour of what has happened to it. Each is
    painted once and kept: filters on a canvas are slow, and Safari has none. */
function sprite(kind: Kind, look: Look): CanvasImageSource | null {
  const key = `${kind}-${look}`
  const kept = painted.get(key)
  if (kept) return kept
  const image = picture(`kept/${kind}.png`)
  if (!image.complete || !image.naturalWidth) return null
  const canvas = document.createElement('canvas')
  const size = (canvas.width = canvas.height = image.naturalWidth)
  const pen = canvas.getContext('2d')!
  pen.drawImage(image, 0, 0)
  const [colour, much] = TINTS[look]
  pen.globalCompositeOperation = 'source-atop'
  pen.globalAlpha = much
  pen.fillStyle = colour
  pen.fillRect(0, 0, size, size)
  pen.globalAlpha = 1
  pen.globalCompositeOperation = 'destination-out'
  const mist = pen.createLinearGradient(0, size * 0.72, 0, size * 0.98)
  mist.addColorStop(0, 'rgba(0, 0, 0, 0)')
  mist.addColorStop(1, '#000')
  pen.fillStyle = mist
  pen.fillRect(0, size * 0.7, size, size * 0.3)
  painted.set(key, canvas)
  return canvas
}

export class CrossGame {
  private readonly pen: CanvasRenderingContext2D
  private readonly you: Wizard
  private readonly friend: Wizard
  private readonly calm: boolean
  private readonly onTally: (tally: Tally) => void
  private readonly onEnd: (ending: Ending) => void
  private foes: Foe[] = []
  private sparks: Spark[] = []
  private rings: Ring[] = []
  private words: Word[] = []
  private bolt: { x: number; y: number; age: number } | null = null
  private aim = { x: WIDE / 2, y: TALL * 0.5 }
  private keys = new Set<string>()
  private firing = false
  private wait = 0
  private friendWait = 0
  private next = 0.4
  private time = 0
  private health = 100
  private out = 0
  private crossed = 0
  private hulks = 0
  private frame = 0
  private before = 0
  private told = 0
  private running = false
  private byTouch = false
  private bite = 0

  constructor(
    canvas: HTMLCanvasElement,
    you: Wizard,
    friend: Wizard,
    calm: boolean,
    onTally: (tally: Tally) => void,
    onEnd: (ending: Ending) => void,
  ) {
    this.you = you
    this.friend = friend
    this.calm = calm
    this.onTally = onTally
    this.onEnd = onEnd
    const dense = Math.min(2, window.devicePixelRatio || 1)
    canvas.width = WIDE * dense
    canvas.height = TALL * dense
    this.pen = canvas.getContext('2d')!
    this.pen.scale(dense, dense)
    for (const kind of Object.keys(KINDS)) picture(`kept/${kind}.png`)
    picture('art/well-floor.jpg')
  }

  start() {
    this.running = true
    this.before = performance.now()
    this.frame = requestAnimationFrame(this.step)
  }

  stop() {
    this.running = false
    cancelAnimationFrame(this.frame)
  }

  /** Aim at a place on the canvas, given in its own 960 by 540. */
  point(x: number, y: number, touch = false) {
    this.aim = { x: clamp(x, 0, WIDE), y: clamp(y, 0, TALL) }
    this.byTouch = touch
  }

  trigger(held: boolean) {
    this.firing = held
    if (held && this.wait <= 0) this.shoot()
  }

  key(code: string, held: boolean) {
    if (held) this.keys.add(code)
    else this.keys.delete(code)
    if (code === 'Space') this.trigger(held)
    if (held && code === 'KeyE') this.cross()
  }

  letGo() {
    this.keys.clear()
    this.firing = false
  }

  /** Your friend's spell, where you point; or, on a touch screen, where it is wanted most. */
  cross() {
    if (!this.running || this.friendWait > 0) return
    const reach = 165
    let at = { ...this.aim }
    if (this.byTouch) {
      let best = -1
      for (const foe of this.foes) {
        if (!foe.hexed || foe.gone) continue
        const here = this.place(foe)
        const near = this.around(here.x, here.middle, reach).filter((f) => f.hexed).length
        if (near > best) [best, at] = [near, { x: here.x, y: here.middle }]
      }
    }
    this.friendWait = 2.4
    this.ring(at.x, at.y, reach, this.friend.colour, 0.5)
    this.burst(at.x, at.y, this.friend.colour, 26, 260)
    for (const foe of this.around(at.x, at.y, reach)) {
      if (foe.hexed) this.setOff(foe)
      else this.hurt(foe, 2)
    }
  }

  // --- What happens -------------------------------------------------------------------------

  private readonly step = (now: number) => {
    if (!this.running) return
    const dt = Math.min(0.05, (now - this.before) / 1000)
    this.before = now
    this.advance(dt)
    this.draw()
    if (this.time - this.told > 0.1) {
      this.told = this.time
      this.onTally(this.tally())
    }
    if (this.health <= 0 || this.time >= LASTS) {
      this.running = false
      this.onEnd({ ...this.tally(), won: this.health > 0 })
      return
    }
    this.frame = requestAnimationFrame(this.step)
  }

  private tally(): Tally {
    return {
      seconds: Math.max(0, Math.ceil(LASTS - this.time)),
      health: Math.max(0, Math.round(this.health)),
      out: this.out,
      crossed: this.crossed,
      ready: 1 - clamp(this.friendWait / 2.4, 0, 1),
    }
  }

  private advance(dt: number) {
    this.time += dt
    this.wait -= dt
    this.friendWait -= dt
    this.bite = Math.max(0, this.bite - dt * 2)
    if (this.firing && this.wait <= 0) this.shoot()

    const go = 520 * dt
    if (this.keys.has('ArrowLeft')) this.point(this.aim.x - go, this.aim.y)
    if (this.keys.has('ArrowRight')) this.point(this.aim.x + go, this.aim.y)
    if (this.keys.has('ArrowUp')) this.point(this.aim.x, this.aim.y - go)
    if (this.keys.has('ArrowDown')) this.point(this.aim.x, this.aim.y + go)

    this.next -= dt
    if (this.next <= 0 && this.time < LASTS - 3) this.climb()

    for (const foe of this.foes) {
      foe.hurt = Math.max(0, foe.hurt - dt * 5)
      if (foe.gone) {
        foe.gone += dt
        continue
      }
      foe.stopped -= dt
      if (foe.turned > 0) {
        foe.turned -= dt
        foe.near = Math.max(0.12, foe.near - dt * 0.06)
        const here = this.place(foe)
        for (const other of this.around(here.x, here.middle, 150))
          if (other !== foe && Math.random() < dt * 5) this.hurt(other, 1)
        continue
      }
      if (foe.stopped > 0) continue
      foe.near += KINDS[foe.kind].pace * dt * (1 + this.time / 60)
      foe.sway += dt * (foe.kind === 'leech' ? 5 : 2.4)
      if (foe.near >= 1) {
        foe.gone = 1
        this.health -= KINDS[foe.kind].bite
        this.bite = 1
      }
    }
    this.foes = this.foes.filter((foe) => foe.gone < 0.45)

    for (const s of this.sparks) {
      s.left -= dt
      s.x += s.vx * dt
      s.y += s.vy * dt
      s.vy += 420 * dt
    }
    this.sparks = this.sparks.filter((s) => s.left > 0)
    for (const r of this.rings) r.age += dt
    this.rings = this.rings.filter((r) => r.age < r.lasts)
    for (const w of this.words) w.age += dt
    this.words = this.words.filter((w) => w.age < 1)
    if (this.bolt && (this.bolt.age += dt) > 0.12) this.bolt = null
  }

  private climb() {
    const late = this.time / LASTS
    let kind: Kind = 'dreg'
    const luck = Math.random()
    if (this.time > 18 && this.hulks < Math.floor((this.time - 4) / 14)) {
      kind = 'hulk'
      this.hulks++
    } else if (luck < 0.18) kind = 'slinger'
    else if (luck < 0.34 && this.time > 5) kind = 'leech'
    else if (luck < 0.48 && this.time > 9) kind = 'lid'
    // They come in twos and threes, close together: that is what a friend is for.
    const lane = Math.random() * 1.7 - 0.85
    const many = kind === 'hulk' ? 1 : pick([1, 2, 2, 3])
    for (let i = 0; i < many; i++)
      this.foes.push({
        kind: i === 0 ? kind : 'dreg',
        life: KINDS[i === 0 ? kind : 'dreg'].life,
        near: -0.05 * i,
        lane: clamp(lane + (i - (many - 1) / 2) * 0.34, -0.95, 0.95),
        sway: Math.random() * 6,
        hits: 0,
        hexed: false,
        stopped: 0,
        turned: 0,
        bare: false,
        hurt: 0,
        gone: 0,
      })
    this.next = 1.75 - late
  }

  private shoot() {
    if (!this.running) return
    this.wait = 0.2
    this.bolt = { ...this.aim, age: 0 }
    const hit = [...this.foes]
      .filter((foe) => !foe.gone && foe.near > 0)
      .sort((a, b) => b.near - a.near)
      .find((foe) => {
        const { x, middle, wide } = this.place(foe)
        // A finger is wider than a mouse.
        const slack = this.byTouch ? 30 : 4
        return (
          Math.abs(this.aim.x - x) < wide * 0.4 + slack &&
          Math.abs(this.aim.y - middle) < wide * 0.52 + slack
        )
      })
    this.burst(this.aim.x, this.aim.y, this.you.colour, hit ? 7 : 3, 130)
    if (!hit) return
    // A lid stops half of what comes from the front, until something takes it down.
    this.hurt(hit, hit.kind === 'lid' && !hit.bare ? 0.5 : 1)
    if (++hit.hits >= 2 && !hit.hexed && !hit.gone) {
      hit.hexed = true
      const { x, middle, wide } = this.place(hit)
      this.ring(x, middle, wide * 0.6, this.you.colour, 0.35)
    }
  }

  private setOff(foe: Foe) {
    const { x, middle } = this.place(foe)
    const { colour, hex } = this.you
    foe.hexed = false
    foe.hits = 0
    this.crossed++
    this.words.push({
      x,
      y: middle - 40,
      text: hexes[hex].word,
      age: 0,
      colour,
      big: true,
    })
    this.burst(x, middle, colour, 22, 330)
    const near = this.around(x, middle, 190).filter((other) => other !== foe)
    switch (hex) {
      case 'burst':
        this.ring(x, middle, 190, colour, 0.45)
        this.hurt(foe, 3)
        for (const other of near) this.hurt(other, 1)
        break
      case 'jump':
        this.hurt(foe, 3)
        for (const other of [...near].filter((o) => !o.hexed).slice(0, 3)) {
          const there = this.place(other)
          other.hexed = true
          this.ring(there.x, there.middle, there.wide * 0.6, colour, 0.35)
        }
        break
      case 'shatter':
        this.hurt(foe, 11)
        break
      case 'stagger':
        foe.stopped = 4
        foe.bare = true
        this.hurt(foe, 9)
        break
      case 'mend':
        this.hurt(foe, 8)
        this.health = Math.min(100, this.health + 20)
        break
      case 'turn':
        if (foe.kind === 'hulk') this.hurt(foe, 7)
        else foe.turned = 5
        break
    }
  }

  private hurt(foe: Foe, by: number) {
    if (foe.gone) return
    foe.life -= foe.stopped > 0 && foe.bare ? by * 2 : by
    foe.hurt = 1
    if (foe.life > 0) return
    foe.gone = 0.001
    this.out++
    const { x, middle } = this.place(foe)
    this.burst(x, middle, '#8ff5dc', 16, 240)
  }

  private around(x: number, y: number, reach: number) {
    return this.foes.filter((foe) => {
      if (foe.gone || foe.near < 0) return false
      const here = this.place(foe)
      return Math.hypot(here.x - x, here.middle - y) < reach + here.wide * 0.25
    })
  }

  private place(foe: Foe) {
    const near = clamp(foe.near, 0, 1)
    const wide = (44 + 250 * near ** 1.25) * KINDS[foe.kind].size
    const x =
      WELL.x +
      foe.lane * WIDE * 0.44 * near ** 0.8 +
      Math.sin(foe.sway) * (foe.kind === 'leech' ? 34 : 9) * (0.3 + near)
    const foot = WELL.y + (TALL * 1.0 - WELL.y) * near
    return { x, foot, wide, middle: foot - wide * 0.5 }
  }

  private ring(x: number, y: number, to: number, colour: string, lasts: number) {
    this.rings.push({ x, y, from: to * 0.2, to, age: 0, lasts, colour })
  }

  private burst(x: number, y: number, colour: string, many: number, speed: number) {
    for (let i = 0; i < (this.calm ? many / 3 : many); i++) {
      const way = Math.random() * Math.PI * 2
      const fast = speed * (0.3 + Math.random() * 0.9)
      this.sparks.push({
        x,
        y,
        vx: Math.cos(way) * fast,
        vy: Math.sin(way) * fast - 60,
        left: 0.25 + Math.random() * 0.35,
        size: 2 + Math.random() * 4,
        colour,
      })
    }
  }

  // --- How it looks -------------------------------------------------------------------------

  private draw() {
    const { pen } = this
    const floor = picture('art/well-floor.jpg')
    pen.globalAlpha = 1
    if (floor.complete && floor.naturalWidth) pen.drawImage(floor, 0, 0, WIDE, TALL)
    else {
      pen.fillStyle = '#0a1024'
      pen.fillRect(0, 0, WIDE, TALL)
    }

    // The well glows a little more each time somebody climbs out.
    const glow = pen.createRadialGradient(WELL.x, WELL.y, 4, WELL.x, WELL.y, 130)
    glow.addColorStop(0, `rgba(90, 240, 200, ${0.3 + 0.12 * Math.sin(this.time * 3)})`)
    glow.addColorStop(1, 'rgba(90, 240, 200, 0)')
    pen.fillStyle = glow
    pen.fillRect(WELL.x - 140, WELL.y - 90, 280, 180)

    for (const foe of [...this.foes].sort((a, b) => a.near - b.near)) this.drawFoe(foe)

    pen.globalCompositeOperation = 'lighter'
    for (const r of this.rings) {
      const t = r.age / r.lasts
      const size = r.from + (r.to - r.from) * (1 - (1 - t) ** 3)
      pen.globalAlpha = 1 - t
      pen.strokeStyle = r.colour
      pen.lineWidth = 10 * (1 - t) + 2
      this.octagon(r.x, r.y, size, t * 0.5)
      pen.stroke()
      pen.globalAlpha = (1 - t) * 0.16
      pen.fillStyle = r.colour
      pen.fill()
    }
    if (this.bolt) {
      const t = this.bolt.age / 0.12
      pen.globalAlpha = 1 - t
      for (const [wide, colour] of [
        [12, this.you.colour],
        [4, '#ffffff'],
      ] as const) {
        pen.strokeStyle = colour
        pen.lineWidth = wide * (1 - t * 0.6)
        pen.lineCap = 'round'
        pen.beginPath()
        pen.moveTo(WIDE * 0.8, TALL + 10)
        pen.lineTo(this.bolt.x, this.bolt.y)
        pen.stroke()
      }
    }
    for (const s of this.sparks) {
      pen.globalAlpha = Math.min(1, s.left * 4)
      pen.fillStyle = s.colour
      pen.fillRect(s.x - s.size / 2, s.y - s.size / 2, s.size, s.size)
    }
    pen.globalCompositeOperation = 'source-over'

    for (const w of this.words) {
      pen.globalAlpha = clamp((1 - w.age) * 3, 0, 1)
      pen.font = `italic 900 ${w.big ? 40 : 26}px 'Barlow Condensed', sans-serif`
      pen.textAlign = 'center'
      pen.lineJoin = 'round'
      pen.lineWidth = 9
      pen.strokeStyle = '#0a0618'
      const y = w.y - 46 * (1 - (1 - w.age) ** 2)
      const x = clamp(w.x, 90, WIDE - 90)
      pen.strokeText(w.text.toUpperCase(), x, y)
      pen.fillStyle = w.colour
      pen.fillText(w.text.toUpperCase(), x, y)
    }

    if (this.bite > 0) {
      const red = pen.createRadialGradient(
        WIDE / 2,
        TALL / 2,
        TALL * 0.4,
        WIDE / 2,
        TALL / 2,
        WIDE * 0.62,
      )
      red.addColorStop(0, 'rgba(255, 50, 60, 0)')
      red.addColorStop(1, 'rgba(255, 50, 60, 0.75)')
      pen.globalAlpha = this.bite * (this.calm ? 0.5 : 1)
      pen.fillStyle = red
      pen.fillRect(0, 0, WIDE, TALL)
    }
    this.drawAim()
    pen.globalAlpha = 1
  }

  private drawFoe(foe: Foe) {
    if (foe.near < 0) return
    const { pen } = this
    const { x, foot, wide } = this.place(foe)
    const look: Look =
      foe.hurt > 0.35
        ? 'hurt'
        : foe.turned > 0
          ? 'turned'
          : foe.stopped > 0
            ? 'stopped'
            : 'plain'
    const image = sprite(foe.kind, look)
    const rise = clamp(foe.near / 0.07, 0, 1)
    const alpha = foe.gone ? clamp(1 - foe.gone / 0.4, 0, 1) : rise
    this.puddle(x, foot, wide * 0.6, alpha * 0.75, '4, 10, 24')

    pen.save()
    pen.globalAlpha = alpha
    pen.translate(x, foot)
    pen.rotate(Math.sin(foe.sway) * 0.06 * (foe.stopped > 0 ? 0 : 1))
    const squash = foe.gone ? 1 - foe.gone * 1.6 : 1
    if (image) {
      const tall = wide * squash * (0.4 + 0.6 * rise)
      pen.drawImage(image, -wide / 2, -tall, wide, tall)
    }
    pen.restore()

    this.puddle(x, foot - wide * 0.05, wide * 0.55, alpha * 0.4, '120, 215, 225')

    if (foe.hexed && !foe.gone) {
      const at = foot - wide * 0.52
      const line = Math.max(3, wide * 0.032)
      for (const [thick, colour, much] of [
        [line * 3.4, this.you.colour, 0.28],
        [line * 1.9, '#150a2c', 0.85],
        [line, this.you.colour, 1],
      ] as const) {
        pen.globalAlpha = much
        pen.strokeStyle = colour
        pen.lineWidth = thick
        this.octagon(x, at, wide * 0.4, this.time * 1.5)
        pen.stroke()
        pen.beginPath()
        for (let i = 0; i < 4; i++) {
          const way = (i * Math.PI) / 2
          pen.moveTo(x + Math.cos(way) * wide * 0.27, at + Math.sin(way) * wide * 0.27)
          pen.lineTo(x + Math.cos(way) * wide * 0.5, at + Math.sin(way) * wide * 0.5)
        }
        pen.stroke()
      }
    }
  }

  /** A soft flat pool on the ground: shade under somebody, or mist round their feet. */
  private puddle(x: number, y: number, wide: number, much: number, colour: string) {
    const { pen } = this
    pen.save()
    pen.translate(x, y)
    pen.scale(1, 0.26)
    const soft = pen.createRadialGradient(0, 0, 0, 0, 0, wide)
    soft.addColorStop(0, `rgba(${colour}, 1)`)
    soft.addColorStop(1, `rgba(${colour}, 0)`)
    pen.globalAlpha = much
    pen.fillStyle = soft
    pen.fillRect(-wide, -wide, wide * 2, wide * 2)
    pen.restore()
  }

  private octagon(x: number, y: number, size: number, turn: number) {
    const { pen } = this
    pen.beginPath()
    for (let i = 0; i < 8; i++) {
      const way = turn + ((i + 0.5) * Math.PI) / 4
      pen.lineTo(x + Math.cos(way) * size, y + Math.sin(way) * size)
    }
    pen.closePath()
  }

  private drawAim() {
    const { pen, aim } = this
    const ready = this.friendWait <= 0
    pen.globalAlpha = 1
    for (const [wide, colour] of [
      [6, 'rgba(5, 3, 15, 0.8)'],
      [3, '#ffffff'],
    ] as const) {
      pen.strokeStyle = colour
      pen.lineWidth = wide
      this.octagon(aim.x, aim.y, 19, 0)
      pen.stroke()
      pen.beginPath()
      for (let i = 0; i < 4; i++) {
        const way = (i * Math.PI) / 2
        pen.moveTo(aim.x + Math.cos(way) * 10, aim.y + Math.sin(way) * 10)
        pen.lineTo(aim.x + Math.cos(way) * 27, aim.y + Math.sin(way) * 27)
      }
      pen.stroke()
    }
    if (!ready) return
    pen.globalAlpha = 0.5
    pen.strokeStyle = this.friend.colour
    pen.lineWidth = 2
    pen.setLineDash([10, 12])
    this.octagon(aim.x, aim.y, 165, this.time * 0.25)
    pen.stroke()
    pen.setLineDash([])
  }
}

export const wizardOf = (id: string) => wizards.find((w) => w.id === id) ?? wizards[0]
