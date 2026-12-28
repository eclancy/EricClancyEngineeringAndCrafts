import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { fresh, OTHER_COLUMNS, SPELL_COLUMNS, wizards } from './wizards'
import { Sign } from './Sign'

const KEYS = ['LMB', 'RMB', 'Shift', 'E', 'Q']
const OTHER_KEYS = ['RMB', 'E', 'Q']

// The picking screen: whoever is chosen on the left, what they can do on the right, and all eleven
// as cards along the foot. On a computer all of it fits on the screen at once.
export function Roster() {
  const [chosen, setChosen] = useState('stars')
  const [others, setOthers] = useState(false)
  const row = wizards.findIndex((w) => w.id === chosen)
  const wizard = wizards[row]
  const spells = others ? wizard.others : wizard.spells
  const columns = others ? OTHER_COLUMNS : SPELL_COLUMNS
  const keys = others ? OTHER_KEYS : KEYS

  // On a phone the cards are a strip that slides: whoever is chosen is brought to its middle.
  const cards = useRef<HTMLFieldSetElement>(null)
  useEffect(() => {
    const strip = cards.current
    const card = strip?.querySelector<HTMLElement>('.ch-card:has(:checked)')
    if (!strip || !card || strip.scrollWidth <= strip.clientWidth) return
    strip.scrollLeft = card.offsetLeft - (strip.clientWidth - card.offsetWidth) / 2
  }, [chosen])

  return (
    <div className="ch-roster" style={{ '--who': wizard.colour } as CSSProperties}>
      <div className="ch-stand">
        <img
          key={wizard.id}
          src={fresh(`wizards/${wizard.id}.jpg`)}
          alt={wizard.looks}
          width={880}
          height={1100}
        />
      </div>

      <div className="ch-panel ch-sheet">
        <header className="ch-sheet__head">
          <h3>{wizard.name}</h3>
          <p>{wizard.calling}</p>
        </header>
        <ul className="ch-sheet__facts">
          <li className="ch-role">{wizard.role}</li>
          <li>
            Difficulty{' '}
            <span aria-hidden="true" className="ch-stars">
              {'★'.repeat(wizard.difficulty)}
              <i>{'★'.repeat(3 - wizard.difficulty)}</i>
            </span>
            <span className="ch-sr">{wizard.difficulty} of 3</span>
          </li>
        </ul>
        <p className="ch-sheet__about">{wizard.about}</p>

        <div className="ch-switch" role="group" aria-label="Which spells to show">
          <button
            type="button"
            className="ch-btn"
            aria-pressed={!others}
            onClick={() => setOthers(false)}
          >
            Starting spells
          </button>
          <button
            type="button"
            className="ch-btn"
            aria-pressed={others}
            onClick={() => setOthers(true)}
          >
            Unlockable spells
          </button>
        </div>
        <ul className="ch-spells">
          {spells.map(([name, text], i) => (
            <li key={name} data-ultimate={keys[i] === 'Q' || undefined}>
              <Sign row={row} column={columns[i]} />
              <div>
                <h4>
                  {name} <kbd>{keys[i]}</kbd>
                  {keys[i] === 'Q' && <span className="ch-ult">Ultimate</span>}
                </h4>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ul>
        <dl className="ch-sheet__always">
          <div>
            <dt>
              {wizard.passive[0]} <span>Passive</span>
            </dt>
            <dd>{wizard.passive[1]}</dd>
          </div>
          <div>
            <dt>
              {wizard.move[0]} <span>Movement</span>
            </dt>
            <dd>{wizard.move[1]}</dd>
          </div>
        </dl>
      </div>

      <fieldset className="ch-cards" ref={cards}>
        <legend className="ch-sr">Choose your wizard</legend>
        {wizards.map((w) => (
          <label
            key={w.id}
            className="ch-card"
            style={{ '--who': w.colour } as CSSProperties}
          >
            <input
              type="radio"
              name="ch-wizard"
              value={w.id}
              checked={w.id === chosen}
              onChange={() => setChosen(w.id)}
            />
            <span className="ch-card__face">
              <img
                src={fresh(`wizards/${w.id}-face.jpg`)}
                alt=""
                width={240}
                height={240}
                loading="lazy"
              />
            </span>
            <span className="ch-card__name">{w.name}</span>
          </label>
        ))}
      </fieldset>
    </div>
  )
}
