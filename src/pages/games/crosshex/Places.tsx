import { useState } from 'react'
import { ART } from './wizards'
import { maps, modes } from './story'

// Choose a mode, and the places it is played in light up.
export function Places() {
  const [chosen, setChosen] = useState('siege')
  const mode = modes.find((m) => m.id === chosen) ?? modes[0]
  // Where it is played comes first, so that nobody has to look for it.
  const here = maps.filter((m) => m.modes.includes(chosen))
  const elsewhere = maps.filter((m) => !m.modes.includes(chosen))
  return (
    <div className="ch-places">
      <fieldset className="ch-modes">
        <legend className="ch-sr">Choose a mode to see its maps</legend>
        {modes.map((m) => (
          <label key={m.id} className="ch-btn">
            <input
              type="radio"
              name="ch-mode"
              checked={m.id === chosen}
              onChange={() => setChosen(m.id)}
            />
            {m.name} <small>{m.who}</small>
          </label>
        ))}
      </fieldset>
      <p className="ch-modes__what" aria-live="polite">
        <strong>{mode.blurb}</strong> {mode.goal}
      </p>
      <ul className="ch-maps">
        {[...here, ...elsewhere].map((m) => (
          <li key={m.id} data-lit={m.modes.includes(chosen) || undefined}>
            <img
              src={`${ART}maps/${m.id}.jpg`}
              alt=""
              width={640}
              height={360}
              loading="lazy"
            />
            <h3>{m.name}</h3>
            <p>{m.blurb}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
