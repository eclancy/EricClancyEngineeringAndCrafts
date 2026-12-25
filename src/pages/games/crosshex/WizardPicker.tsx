import { useState, type CSSProperties } from 'react'
import { ART } from './art'
import { buttons, kinds, wizards } from './wizards'

// The game's picking screen: point at a wizard, and everything about them follows. The portraits
// are pictures the game takes of itself.
export function WizardPicker() {
  const [picked, setPicked] = useState(wizards.length - 1)
  const wizard = wizards[picked]

  return (
    <div className="cx-picker" style={{ '--wizard': wizard.colour } as CSSProperties}>
      <div className="cx-picker__kinds" role="group" aria-label="Choose a wizard">
        {kinds.map((kind) => (
          <div key={kind.name} className="cx-kind">
            <p className="cx-kind__name">
              {kind.name}s <span>{kind.text}</span>
            </p>
            <div className="cx-kind__row">
              {wizards.map((w, i) =>
                w.kind === kind.name ? (
                  <button
                    key={w.id}
                    type="button"
                    className="cx-face"
                    aria-pressed={i === picked}
                    style={{ '--wizard': w.colour } as CSSProperties}
                    onClick={() => setPicked(i)}
                    onPointerEnter={() => {
                      new Image().src = `${ART}wizards/${w.id}.webp`
                    }}
                  >
                    <span className="cx-face__frame">
                      <img
                        src={`${ART}faces/${w.id}.webp`}
                        alt=""
                        width={192}
                        height={192}
                        loading="lazy"
                      />
                    </span>
                    <span className="cx-face__name">{w.name}</span>
                  </button>
                ) : null,
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="cx-sheet" aria-live="polite">
        <div className="cx-sheet__stand">
          <img
            key={wizard.id}
            src={`${ART}wizards/${wizard.id}.webp`}
            alt={`${wizard.name}, the ${wizard.calling.toLowerCase()}, staff in hand.`}
            width={720}
            height={900}
            loading="lazy"
          />
          <p className="cx-sheet__cry">&ldquo;{wizard.cry}&rdquo;</p>
        </div>

        <div className="cx-sheet__body">
          <p className="cx-sheet__kind">
            {wizard.kind} · {wizard.college}
          </p>
          <h3 className="cx-sheet__name">{wizard.name}</h3>
          <p className="cx-sheet__epithet">{wizard.epithet}</p>
          <p className="cx-sheet__story">{wizard.story}</p>

          <ul className="cx-spells">
            {wizard.spells.map((spell, i) => (
              <li
                key={spell.name}
                className={i === 4 ? 'cx-spells__ultimate' : undefined}
              >
                <kbd className="cx-key" aria-label={buttons[i].label}>
                  {buttons[i].key}
                </kbd>
                <p>
                  <strong>{spell.name}</strong> {spell.text}
                </p>
              </li>
            ))}
          </ul>

          <dl className="cx-traits">
            <div>
              <dt>
                Only {wizard.name}: <strong>{wizard.rule.name}</strong>
              </dt>
              <dd>{wizard.rule.text}</dd>
            </div>
            <div>
              <dt>
                Getting about: <strong>{wizard.knack.name}</strong>
              </dt>
              <dd>{wizard.knack.text}</dd>
            </div>
          </dl>
          <p className="cx-sheet__swap">
            Can swap in {new Intl.ListFormat('en').format(wizard.others)}.
          </p>
        </div>
      </div>
    </div>
  )
}
