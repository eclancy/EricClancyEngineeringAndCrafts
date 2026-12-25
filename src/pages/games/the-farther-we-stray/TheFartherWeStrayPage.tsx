import { useEffect, useState, type CSSProperties } from 'react'
import type { GamePageProps } from '../types'
import { useGoogleFonts } from '../../../lib/useGoogleFonts'
import { LoopVideo } from '../../../components/LoopVideo'
import { Lightbox } from '../../../components/Lightbox'
import { UpdatesSignup } from '../../../components/UpdatesSignup'
import { UpdatesLink } from '../../../components/UpdatesLink'
import { gameSeo } from '../../../data/seo'
import { ART, Glyph } from './Pixels'
import { StrayPen } from './StrayPen'
import './the-farther-we-stray.css'

const CLIPS = `${ART}clips/`

const clips = [
  {
    name: 'lantern',
    title: 'The undercity',
    text: 'Lantern Row: lamps and neon, a market stall, and a pack of strays by the boiler.',
    label:
      'Gameplay: at night on an undercity quay, a fox, a dragon and a blue horned beast fight a pack of dark strays as a Toxic Flask bursts in green.',
  },
  {
    name: 'gardens',
    title: 'The city above',
    text: 'The Gilded Gardens: pools, clipped hedges and town houses, and a fight round the fountain.',
    label:
      'Gameplay: in a garden square of the city above, a squad of beasts fights strays around a tall bronze and blue fountain.',
  },
  {
    name: 'skills',
    title: 'Sixty-five classes',
    text: 'Every class brings its own skills. A Hex Bolt, an Acid Splash and a Lullaby, each with its own burst.',
    label:
      'Gameplay: in a marsh of glowing green pools, a red dragon tries skills on a stray one after another: lightning, a purple splash, a lullaby and a mending light.',
  },
  {
    name: 'summons',
    title: 'Signature classes',
    text: "Eight of them, each opened by its own trial. A Conjurer calls up a great beast's ghost.",
    label:
      'Gameplay: in the coliseum, a red dragon calls up the ghost of a great fiery drake, then a storm bird, over a horned stray.',
  },
]

// The tiers, as the game names and colours them (Classes/Tiers.cs): a creature goes by the most
// extreme thing done to it.
const tiers = [
  {
    name: 'Stray',
    glyph: 'paw',
    hex: '#b8ad9c',
    text: 'Uncaught, and rolled fresh: no two alike.',
  },
  {
    name: 'Thoroughbred',
    glyph: 'crown',
    hex: '#9ac25a',
    text: 'Caught and left natural, with a bonus from its own species.',
  },
  {
    name: 'Infused',
    glyph: 'flask',
    hex: '#4ff0a0',
    text: 'Its stats tuned with infusions at the lab, or new blood brewed in.',
  },
  {
    name: 'Chimera',
    glyph: 'helix',
    hex: '#c08cff',
    text: 'Bred across bloods or spliced: the abilities of other species.',
  },
  {
    name: 'Rigged',
    glyph: 'gear',
    hex: '#4fe3ff',
    text: 'Augments bolted on: abilities no natural creature has, for upkeep.',
  },
  {
    name: 'Abomination',
    glyph: 'skull',
    hex: '#ff5a6a',
    text: 'All three at once. Huge stats, and never quite stable between missions.',
  },
]

const facts: [string, string][] = [
  ['30', 'forms'],
  ['65', 'classes'],
  ['13', 'places'],
  ['9', 'elements'],
  ['6', 'rival tamers'],
  ['12', 'challenge cups'],
  ['3', 'endings'],
]

export default function TheFartherWeStrayPage({ project }: GamePageProps) {
  const game = project.game
  const images = project.images ?? []
  const [shown, setShown] = useState<number | null>(null)

  useGoogleFonts([
    'Limelight',
    'Lexend:wght@300;400;500;600',
    'Pixelify Sans:wght@500;700',
  ])

  useEffect(() => {
    document.title = gameSeo['the-farther-we-stray'].title
  }, [])

  return (
    <div className="tfws-root">
      <div className="tfws-smog" aria-hidden="true" />

      <a className="tfws-skip" href="#tfws-main">
        Skip to content
      </a>
      <nav className="tfws-topbar" aria-label="Site">
        <a href="/" className="tfws-topbar__home">
          <span aria-hidden="true">←</span> ecec.dev
        </a>
        <a href={`/#project-${project.id}`} className="tfws-topbar__link">
          All projects
        </a>
      </nav>

      <header
        className="tfws-hero"
        style={{ '--hero': `url(${ART}art/vista.webp)` } as CSSProperties}
      >
        <div className="tfws-hero__inner">
          <div className="tfws-hero__text">
            <p className="tfws-eyebrow">A creature tactics game</p>
            <h1 className="tfws-title">
              <img
                className="tfws-title__logo"
                src={`${ART}art/logo.webp`}
                alt="The Farther We Stray"
                width={960}
                height={117}
              />{' '}
              <span className="tfws-title__sub">Tactics</span>
            </h1>
            <p className="tfws-tag">
              Catch strays. Breed your beasts. <em>Lead them into battle.</em>
            </p>
            <p className="tfws-sub">
              Turn-based tactics on isometric maps, from your farmyard home out to a
              gilded city and the undercity beneath it. Every stray is grown from a seed
              of its own, so no two squads are alike.
            </p>
            <div className="tfws-actions">
              <p className="tfws-btn tfws-btn--gold tfws-btn--big tfws-soon">
                Coming soon
              </p>
              <a className="tfws-btn tfws-btn--cyan" href="#tfws-strays">
                Meet the strays
              </a>
            </div>
            <p className="tfws-meta">
              {game.platform} · {game.players} · early build
            </p>
            <UpdatesLink className="tfws-updates-link" />
          </div>
        </div>
      </header>

      <main id="tfws-main">
        <section
          id="tfws-strays"
          className="tfws-section"
          aria-labelledby="tfws-strays-title"
        >
          <div className="tfws-heading">
            <p className="tfws-eyebrow">Try it here</p>
            <h2 id="tfws-strays-title">Meet the strays</h2>
            <p className="tfws-lede">
              One stray of each of the game&rsquo;s thirty forms, straight out of the
              game. Poke one to see its temper, and catch three for a squad.
            </p>
          </div>
          <StrayPen />
        </section>

        <section className="tfws-section" aria-labelledby="tfws-clips-title">
          <div className="tfws-heading">
            <p className="tfws-eyebrow">How it plays</p>
            <h2 id="tfws-clips-title">Above and below</h2>
          </div>
          <div className="tfws-clips">
            {clips.map((clip) => (
              <figure key={clip.name} className="tfws-clip">
                <div className="tfws-frame tfws-panel">
                  <LoopVideo
                    src={`${CLIPS}${clip.name}.mp4`}
                    poster={`${CLIPS}${clip.name}.jpg`}
                    label={clip.label}
                    width={960}
                    height={540}
                    className="tfws-clip__video"
                  />
                </div>
                <figcaption>
                  <strong>{clip.title}</strong>
                  {clip.text}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="tfws-section" aria-labelledby="tfws-tiers-title">
          <div className="tfws-heading">
            <p className="tfws-eyebrow">The lab and the vats</p>
            <h2 id="tfws-tiers-title">How far will you take them?</h2>
            <p className="tfws-lede">
              A beast goes by the furthest thing done to it. The city above prizes pure
              bloodlines; the undercity runs on rigs and chemicals.
            </p>
          </div>
          <ol className="tfws-tiers">
            {tiers.map((t) => (
              <li key={t.name} style={{ '--tier': t.hex } as CSSProperties}>
                <span className="tfws-tiers__mark">
                  <Glyph name={t.glyph} />
                </span>
                <strong>{t.name}</strong>
                <span>{t.text}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="tfws-section" aria-labelledby="tfws-about-title">
          <div className="tfws-about">
            <div className="tfws-panel tfws-about__text">
              <h2 id="tfws-about-title">About the game</h2>
              {game.about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <ul className="tfws-facts" aria-label="By the numbers">
              {facts.map(([n, what]) => (
                <li key={what}>
                  <span className="tfws-facts__n">{n}</span>
                  <span className="tfws-facts__what">{what}</span>
                </li>
              ))}
              <li className="tfws-facts__note">
                every sound and every song made in code
              </li>
            </ul>
          </div>
        </section>

        {images.length > 0 && (
          <section className="tfws-section" aria-labelledby="tfws-shots-title">
            <div className="tfws-heading">
              <p className="tfws-eyebrow">Stills</p>
              <h2 id="tfws-shots-title">Screenshots</h2>
            </div>
            <ul className="tfws-shots">
              {images.map((image, i) => (
                <li key={image.src}>
                  <button type="button" className="tfws-shot" onClick={() => setShown(i)}>
                    <img src={image.src} alt={image.alt} loading="lazy" />
                    <span className="tfws-sr">Enlarge</span>
                  </button>
                </li>
              ))}
            </ul>
            <Lightbox
              images={images}
              index={shown}
              onIndexChange={setShown}
              onClose={() => setShown(null)}
              label={`${project.name} screenshots`}
            />
          </section>
        )}

        <section className="tfws-section tfws-split" aria-label="Controls and what's new">
          <div className="tfws-panel tfws-controls">
            <h2>Controls</h2>
            <h3>Mouse and keyboard</h3>
            <dl>
              <div>
                <dt>
                  <span className="tfws-kbd">Click</span>{' '}
                  <span className="tfws-kbd">WASD</span>
                </dt>
                <dd>Walk round your base</dd>
              </div>
              <div>
                <dt>
                  <span className="tfws-kbd">E</span>
                </dt>
                <dd>Use a station: the pens, the yard, the gate</dd>
              </div>
              <div>
                <dt>
                  <span className="tfws-kbd">Click</span>{' '}
                  <span className="tfws-kbd">←↑↓→</span>{' '}
                  <span className="tfws-kbd">Enter</span>
                </dt>
                <dd>In battle: pick a tile, move, act</dd>
              </div>
              <div>
                <dt>
                  <span className="tfws-kbd">WASD</span>{' '}
                  <span className="tfws-kbd">Wheel</span>
                </dt>
                <dd>Pan and zoom the battle</dd>
              </div>
              <div>
                <dt>
                  <span className="tfws-kbd">Esc</span>
                </dt>
                <dd>Back, or the menu</dd>
              </div>
            </dl>
            <h3>On a phone, held sideways</h3>
            <dl>
              <div>
                <dt>
                  <span className="tfws-kbd">D-pad</span>
                </dt>
                <dd>Walk, pick, move the cursor</dd>
              </div>
              <div>
                <dt>
                  <span className="tfws-kbd">A</span> <span className="tfws-kbd">B</span>
                </dt>
                <dd>Select, and back</dd>
              </div>
              <div>
                <dt>
                  <span className="tfws-kbd">Start</span>
                </dt>
                <dd>The menu</dd>
              </div>
              <div>
                <dt>
                  <span className="tfws-kbd">Tap</span>
                </dt>
                <dd>Tap a tile, tap again to act, drag to look around</dd>
              </div>
            </dl>
          </div>

          <div className="tfws-panel tfws-news">
            <h2>Coming soon</h2>
            <p className="tfws-muted">
              {project.name} is coming soon. Sign up below to hear when it launches.
            </p>
            <UpdatesSignup
              game={project.id}
              name={project.name}
              className="tfws-signup"
            />
          </div>
        </section>

        <section className="tfws-section tfws-final" aria-labelledby="tfws-final-title">
          <h2 id="tfws-final-title">The strays are waiting</h2>
          <p>Coming soon, with a whole story to play and three ways it can end.</p>
          <a className="tfws-btn tfws-btn--gold tfws-btn--big" href="#get-updates">
            Hear when it launches
          </a>
        </section>
      </main>

      <footer className="tfws-footer">
        <span className="tfws-footer__rule" aria-hidden="true" />
        <p>
          <a href="/">ecec.dev</a>
          <span aria-hidden="true"> · </span>
          <a href="/privacy">Privacy</a>
        </p>
        <p className="tfws-footer__small">
          Made by Eric Clancy. Beasts, people and places were drawn with ChatGPT and
          brought into the game by its own code, which also makes every sound and song.
        </p>
      </footer>
    </div>
  )
}
