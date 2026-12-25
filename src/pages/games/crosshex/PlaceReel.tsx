import { useState } from 'react'
import { ART } from './art'
import { places } from './places'

export function PlaceReel() {
  const [shown, setShown] = useState(0)
  const place = places[shown]

  return (
    <div className="cx-places">
      <figure className="cx-places__view">
        <img
          key={place.id}
          src={`${ART}maps/${place.id}.webp`}
          alt={place.alt}
          width={1280}
          height={720}
          loading="lazy"
        />
        <figcaption aria-live="polite">
          <h3>{place.name}</h3>
          <p>{place.text}</p>
          <p className="cx-places__modes">{place.modes}</p>
        </figcaption>
      </figure>
      <div className="cx-places__strip" role="group" aria-label="Choose a place">
        {places.map((p, i) => (
          <button
            key={p.id}
            type="button"
            className="cx-places__thumb"
            aria-pressed={i === shown}
            aria-label={p.name}
            title={p.name}
            onClick={() => setShown(i)}
          >
            <img
              src={`${ART}maps/${p.id}-480.webp`}
              alt=""
              width={480}
              height={270}
              loading="lazy"
            />
          </button>
        ))}
      </div>
    </div>
  )
}
