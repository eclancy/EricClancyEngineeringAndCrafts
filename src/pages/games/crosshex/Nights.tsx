import { useState } from 'react'
import { ART } from './wizards'
import { chapters, nights } from './story'

const R = 20

/** The moon over the well, a little fuller every night. The thirteenth would be full. */
function Moon({ night }: { night: number }) {
  const lit = night / 13
  const wide = Math.abs(1 - 2 * lit) * R
  return (
    <svg viewBox="-24 -24 48 48" aria-hidden="true" className="ch-moon">
      <circle r={R} />
      <path
        d={`M0,${-R} A${R},${R} 0 0 1 0,${R} A${wide},${R} 0 0 ${lit < 0.5 ? 0 : 1} 0,${-R} Z`}
      />
    </svg>
  )
}

export function Nights() {
  const [chosen, setChosen] = useState(0)
  const night = nights[chosen]
  return (
    <div className="ch-nights">
      <div className="ch-nights__chapters">
        {chapters.map((name, c) => (
          <fieldset key={name}>
            <legend>{name}</legend>
            <div>
              {nights.slice(c * 3, c * 3 + 3).map((n, i) => {
                const at = c * 3 + i
                return (
                  <label key={n.map} title={n.title}>
                    <input
                      type="radio"
                      name="ch-night"
                      checked={at === chosen}
                      onChange={() => setChosen(at)}
                    />
                    <Moon night={at + 1} />
                    <span className="ch-sr">
                      Night {at + 1}: {n.title}
                    </span>
                  </label>
                )
              })}
            </div>
          </fieldset>
        ))}
      </div>
      <div className="ch-night" aria-live="polite">
        <img
          key={night.map}
          src={`${ART}maps/${night.map}.jpg`}
          alt=""
          width={640}
          height={360}
          className="ch-night__place"
        />
        <div className="ch-letter">
          <p className="ch-letter__no">Night {chosen + 1} of twelve</p>
          <h3>{night.title}</h3>
          {night.letter ? (
            <blockquote>
              <p>{night.letter}</p>
              <footer>Lyra, from the Grand Orrery</footer>
            </blockquote>
          ) : (
            <p className="ch-letter__none">There is no letter for this one.</p>
          )}
          <p className="ch-letter__work">{night.work}</p>
        </div>
      </div>
    </div>
  )
}
