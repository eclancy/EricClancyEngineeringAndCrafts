import { useEffect, useId, useRef, useState, type CSSProperties } from 'react'
import { ART, hexes, wizards } from './wizards'
import {
  CrossGame,
  TALL,
  WIDE,
  thrownBy,
  wizardOf,
  type Ending,
  type Tally,
} from './cross'

interface CrossDemoProps {
  you: string
  onYou: (id: string) => void
}

const FRESH: Tally = { seconds: 45, health: 100, out: 0, crossed: 0, ready: 1 }

const verdict = ({ won, crossed }: Ending) => {
  if (!won) return 'They got you. In the game, a friend would stand by your embers.'
  if (crossed >= 25) return 'An archmage would be pleased. None of them is ever pleased.'
  if (crossed >= 14) return 'You two should not get on this well.'
  if (crossed >= 4) return 'It opens a little more every time. Go again?'
  return 'You held out. Leave more hexes for your friend, and it goes quicker.'
}

export function CrossDemo({ you, onYou }: CrossDemoProps) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const game = useRef<CrossGame | null>(null)
  const [other, setOther] = useState('frost')
  const [playing, setPlaying] = useState(false)
  const [tally, setTally] = useState(FRESH)
  const [ending, setEnding] = useState<Ending | null>(null)

  const me = wizardOf(you)
  // The two are never the same wizard: a hex of your own is nothing to you.
  const friend = wizardOf(other === you ? (you === 'frost' ? 'fire' : 'frost') : other)

  useEffect(() => {
    if (!playing || !canvas.current) return
    const el = canvas.current
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const current = new CrossGame(
      el,
      wizardOf(me.id),
      wizardOf(friend.id),
      calm,
      setTally,
      (end) => {
        setTally(end)
        setEnding(end)
        setPlaying(false)
      },
    )
    game.current = current
    // All of it has to be on the screen, and for a finger the button underneath as well.
    const last = window.matchMedia('(hover: none)').matches ? button.current : el
    last?.scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' })
    el.focus({ preventScroll: true })
    current.start()

    const at = (e: PointerEvent) => {
      const box = el.getBoundingClientRect()
      current.point(
        ((e.clientX - box.left) / box.width) * WIDE,
        ((e.clientY - box.top) / box.height) * TALL,
        e.pointerType === 'touch',
      )
    }
    const down = (e: PointerEvent) => {
      e.preventDefault()
      el.focus({ preventScroll: true })
      at(e)
      if (e.button === 2) current.cross()
      else current.trigger(true)
    }
    const up = () => current.trigger(false)
    const menu = (e: Event) => e.preventDefault()
    const HELD = ['Space', 'KeyE', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown']
    const key = (e: KeyboardEvent) => {
      if (!HELD.includes(e.code) || e.ctrlKey || e.metaKey) return
      e.preventDefault()
      if (!e.repeat) current.key(e.code, e.type === 'keydown')
    }
    const away = () => current.letGo()
    el.addEventListener('pointermove', at)
    el.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)
    el.addEventListener('contextmenu', menu)
    el.addEventListener('keydown', key)
    el.addEventListener('keyup', key)
    el.addEventListener('blur', away)
    return () => {
      current.stop()
      game.current = null
      el.removeEventListener('pointermove', at)
      el.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
      el.removeEventListener('contextmenu', menu)
      el.removeEventListener('keydown', key)
      el.removeEventListener('keyup', key)
      el.removeEventListener('blur', away)
    }
  }, [playing, me.id, friend.id])

  function begin() {
    setEnding(null)
    setTally(FRESH)
    setPlaying(true)
  }

  return (
    <div
      className="ch-demo"
      style={{ '--you': me.colour, '--friend': friend.colour } as CSSProperties}
    >
      <div className="ch-demo__pair">
        <Pick
          label="You leave the hex"
          value={me.id}
          onPick={onYou}
          disabled={playing}
          className="ch-pick--you"
        />
        <span className="ch-demo__x" aria-hidden="true">
          ×
        </span>
        <Pick
          label="Your friend crosses it"
          value={friend.id}
          without={me.id}
          onPick={setOther}
          disabled={playing}
          className="ch-pick--friend"
        />
      </div>
      <p className="ch-demo__what">
        Cross <strong>{me.name}&rsquo;s</strong> hex, and {hexes[me.hex].text}.
      </p>

      <div className="ch-demo__stage">
        <canvas
          ref={canvas}
          width={WIDE}
          height={TALL}
          tabIndex={playing ? 0 : -1}
          data-playing={playing || undefined}
          aria-label="Creatures climb out of the well and come towards you. Arrow keys aim, Space shoots, E is your friend's spell."
        />
        {(playing || ending) && (
          <div className="ch-hud" aria-hidden="true">
            <span
              className="ch-hud__health"
              style={{ '--of': tally.health } as CSSProperties}
            >
              <b>{tally.health}</b>
              <i />
            </span>
            <span className="ch-hud__time">
              0:{String(tally.seconds).padStart(2, '0')}
            </span>
            <span className="ch-hud__score">
              {tally.crossed} <small>crossed</small>
            </span>
          </div>
        )}
        {!playing && (
          <div className="ch-demo__veil">
            {ending ? (
              <div role="status">
                <h3>{ending.won ? 'Moonrise' : 'Knocked out'}</h3>
                <p className="ch-demo__sum">
                  <b>{ending.crossed}</b> spells crossed, <b>{ending.out}</b> sent back
                  down
                </p>
                <p>{verdict(ending)}</p>
              </div>
            ) : (
              <div>
                <h3>Forty-five seconds under the well</h3>
                <p className="ch-mouse">
                  <kbd>Click</kbd> to shoot: two hits leave a hex. Then <kbd>E</kbd> or{' '}
                  <kbd>right click</kbd> for {friend.name}&rsquo;s {thrownBy(friend.id)},
                  on as many hexes at once as you can.
                </p>
                <p className="ch-touch">
                  <kbd>Tap</kbd> to shoot: two hits leave a hex. Then the button
                  underneath for {friend.name}&rsquo;s {thrownBy(friend.id)}, which finds
                  the hexes by itself.
                </p>
              </div>
            )}
            <button type="button" className="ch-btn ch-btn--gold" onClick={begin}>
              {ending ? 'Again' : 'Go down'}
            </button>
          </div>
        )}
      </div>
      <button
        ref={button}
        type="button"
        className="ch-btn ch-demo__cross"
        disabled={!playing || tally.ready < 1}
        onPointerDown={() => game.current?.cross()}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') game.current?.cross()
        }}
        style={{ '--ready': tally.ready } as CSSProperties}
      >
        {friend.name}: {thrownBy(friend.id)}
      </button>
      <p className="ch-demo__note">
        A small, flat version of the real thing. In the game it is first person, there are
        four of you, and the last night is won with nothing else.
      </p>
    </div>
  )
}

interface PickProps {
  label: string
  value: string
  without?: string
  disabled: boolean
  className: string
  onPick: (id: string) => void
}

function Pick({ label, value, without, disabled, className, onPick }: PickProps) {
  const id = useId()
  return (
    <div className={`ch-pick ${className}`}>
      <img
        src={`${ART}wizards/${value}-face.jpg`}
        alt=""
        width={200}
        height={200}
        loading="lazy"
      />
      <div>
        <label htmlFor={id}>{label}</label>
        <select
          id={id}
          value={value}
          disabled={disabled}
          onChange={(e) => onPick(e.target.value)}
        >
          {wizards
            .filter((w) => w.id !== without)
            .map((w) => (
              <option key={w.id} value={w.id}>
                {w.name}
              </option>
            ))}
        </select>
      </div>
    </div>
  )
}
