import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { ART, OTHER_COLUMNS, SPELL_COLUMNS, roles, wizards } from './wizards'
import { Sign } from './Sign'

const KEYS = ['LMB', 'RMB', 'Shift', 'E', 'Q']
const OTHER_KEYS = ['RMB', 'E', 'Q']

interface RosterProps {
  chosen: string
  onChoose: (id: string) => void
}

// The game's own picking screen: whoever is chosen stands on the left and says something, what
// they can do hangs on the right, and all eleven are cards along the foot.
export function Roster({ chosen, onChoose }: RosterProps) {
  const row = wizards.findIndex((w) => w.id === chosen)
  const wizard = wizards[row]
  const [line, setLine] = useState(0)
  const [others, setOthers] = useState(false)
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

  function choose(id: string) {
    onChoose(id)
    setLine(0)
  }

  return (
    <div className="ch-roster" style={{ '--who': wizard.colour } as CSSProperties}>
      <div className="ch-stand">
        <button
          type="button"
          className="ch-stand__poke"
          onClick={() => setLine((line + 1) % wizard.says.length)}
          aria-label={`Poke ${wizard.name}: they say something else`}
        >
          <img
            key={wizard.id}
            src={`${ART}wizards/${wizard.id}.jpg`}
            alt=""
            width={720}
            height={900}
          />
        </button>
        <p key={`${wizard.id}-${line}`} className="ch-bubble" aria-live="polite">
          {wizard.says[line]}
        </p>
      </div>

      <div className="ch-panel ch-sheet">
        <header className="ch-sheet__head">
          <h3>{wizard.name}</h3>
          <p>
            {wizard.calling}, {wizard.college}
          </p>
        </header>
        <ul className="ch-sheet__facts">
          <li title={roles[wizard.role]}>{wizard.role}</li>
          <li>
            {wizard.health} health
            {wizard.armour > 0 && ` + ${wizard.armour} armour`}
          </li>
          <li>
            Difficulty{' '}
            <span aria-hidden="true" className="ch-stars">
              {'★'.repeat(wizard.difficulty)}
              <i>{'★'.repeat(3 - wizard.difficulty)}</i>
            </span>
            <span className="ch-sr">{wizard.difficulty} of 3</span>
          </li>
        </ul>
        <p className="ch-sheet__story">{wizard.story}</p>
        <dl className="ch-sheet__rules">
          <div>
            <dt>{wizard.rule[0]}</dt>
            <dd>{wizard.rule[1]}</dd>
          </div>
          <div>
            <dt>{wizard.knack[0]}</dt>
            <dd>{wizard.knack[1]}</dd>
          </div>
        </dl>

        <div className="ch-switch" role="group" aria-label="Which spells to show">
          <button
            type="button"
            className="ch-btn"
            aria-pressed={!others}
            onClick={() => setOthers(false)}
          >
            Standard spells
          </button>
          <button
            type="button"
            className="ch-btn"
            aria-pressed={others}
            onClick={() => setOthers(true)}
          >
            To be earned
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
              onChange={() => choose(w.id)}
            />
            <span className="ch-card__face">
              <img
                src={`${ART}wizards/${w.id}-face.jpg`}
                alt=""
                width={200}
                height={200}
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
