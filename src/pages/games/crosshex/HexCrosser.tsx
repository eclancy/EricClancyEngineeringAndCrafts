import { useState, type CSSProperties } from 'react'
import { ART } from './art'
import { hexes, wizards, type Wizard } from './wizards'

// The rule the story turns on: a hex left by one wizard goes off when another one's spell hits it.
export function HexCrosser() {
  const [first, setFirst] = useState(wizards.findIndex((w) => w.id === 'fire'))
  const [second, setSecond] = useState(wizards.findIndex((w) => w.id === 'frost'))
  const you = wizards[first]
  const friend = wizards[second]
  const alone = first === second
  const hex = hexes[you.hex]
  // One of the three spells between the staff and the ultimate, a different one for each pairing.
  const spell = friend.spells[1 + (first % 3)]

  return (
    <div
      className="cx-cross"
      style={{ '--one': you.colour, '--two': friend.colour } as CSSProperties}
    >
      <Row
        legend="You leave the hex"
        picked={first}
        onPick={setFirst}
        hint={`with ${you.spells[0].name}`}
      />
      <Row
        legend="A friend crosses it"
        picked={second}
        onPick={setSecond}
        hint={alone ? 'with nothing at all' : `with ${spell.name}`}
      />
      <div className="cx-cross__result" data-alone={alone} aria-live="polite">
        <Sigil />
        <p>
          <strong>{alone ? 'Nothing happens' : hex.title}</strong>{' '}
          {alone ? 'On your own you cannot. Somebody else has to cross it.' : hex.text}
        </p>
      </div>
    </div>
  )
}

function Row({
  legend,
  hint,
  picked,
  onPick,
}: {
  legend: string
  hint: string
  picked: number
  onPick: (i: number) => void
}) {
  return (
    <div className="cx-cross__row" role="group" aria-label={legend}>
      <p className="cx-cross__legend">
        {legend} <span>{hint}</span>
      </p>
      <div className="cx-cross__faces">
        {wizards.map((w: Wizard, i) => (
          <button
            key={w.id}
            type="button"
            className="cx-mini"
            aria-pressed={i === picked}
            aria-label={w.name}
            title={w.name}
            style={{ '--wizard': w.colour } as CSSProperties}
            onClick={() => onPick(i)}
          >
            <img
              src={`${ART}faces/${w.id}.webp`}
              alt=""
              width={192}
              height={192}
              loading="lazy"
            />
          </button>
        ))}
      </div>
    </div>
  )
}

/** The game's crosshair, with the two wizards' colours crossing over it. */
function Sigil() {
  return (
    <svg className="cx-sigil" viewBox="0 0 120 120" aria-hidden="true">
      <polygon points="42,14 78,14 106,42 106,78 78,106 42,106 14,78 14,42" />
      <path className="cx-sigil__one" d="M22 98 L98 22" />
      <path className="cx-sigil__two" d="M22 22 L98 98" />
      <path className="cx-sigil__ticks" d="M60 4v20M60 96v20M4 60h20M96 60h20" />
    </svg>
  )
}
