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
    text: 'Lantern Row in the rain: neon, pipes and barrels, a big pack of strays, and four rounds to last.',
    label:
      'Gameplay: on a rainy undercity street of barrels, pipes and neon, a squad of five beasts holds together against a pack of strays.',
  },
  {
    name: 'gardens',
    title: 'The city above',
    text: 'The Gilded Gardens: fountains, statues and clipped hedges, and a fight in the middle of them.',
    label:
      'Gameplay: beasts fight round a fountain, among the hedges, statues and pools of the city above.',
  },
  {
    name: 'frost',
    title: 'Outside the city',
    text: 'Frostfang Pass, up in the snow. Every place on the map has strays of its own.',
    label:
      'Gameplay: on a snowy mountain pass, a squad of beasts meets a herd of frost stags beside a frozen pool.',
  },
  {
    name: 'home',
    title: 'Home',
    text: 'The farm you come back to: beasts loose in the yard, and machines that work while you are away.',
    label:
      'Gameplay: the tamer stands in a farmyard of machines while beasts wander round them.',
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
    text: 'Its stats, its size or its bloodline changed with draughts at the lab.',
  },
  {
    name: 'Chimera',
    glyph: 'helix',
    hex: '#c08cff',
    text: 'Bred across bloodlines, spliced or grafted: the abilities of other species.',
  },
  {
    name: 'Rigged',
    glyph: 'gear',
    hex: '#4fe3ff',
    text: 'Augments bolted on: abilities no natural creature has, for upkeep and a little risk.',
  },
  {
    name: 'Abomination',
    glyph: 'skull',
    hex: '#ff5a6a',
    text: 'All three at once. Huge stats, never quite stable, and it can go berserk when hurt.',
  },
]

const facts: [string, string][] = [
  ['30', 'forms'],
  ['70', 'classes'],
  ['300', 'skills'],
  ['38', 'battlefields'],
  ['15', 'cups to win'],
  ['6', 'rival tamers'],
  ['85', 'pieces of gear'],
  ['67', 'songs'],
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
        style={{ '--hero': `url(${ART}hero.jpg)` } as CSSProperties}
      >
        <div className="tfws-hero__inner">
          <div className="tfws-hero__text">
            <p className="tfws-eyebrow">A creature tactics game</p>
            <h1 className="tfws-title">
              <img src={`${ART}logo.png`} alt={project.name} width={900} height={449} />
            </h1>
            <p className="tfws-tag">
              Catch strays. Breed your beasts. <em>Lead them into battle.</em>
            </p>
            <p className="tfws-sub">
              Turn-based tactics on isometric maps, from your farmyard home out to a
              gilded city and the undercity beneath it. Every stray is rolled fresh, from
              its horns to its temper, and no two are alike.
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
              One stray of each of the game&rsquo;s thirty forms, just as they look in
              battle. Poke one to see its temper, and catch three for a squad.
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
            <p className="tfws-eyebrow">The lab and the breeding pen</p>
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
                no two beasts alike, and every song made by code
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
              label="The Farther We Stray screenshots"
            />
          </section>
        )}

        <section className="tfws-section" aria-label="Get updates">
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
          <p>Coming soon.</p>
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
          Made by Eric Clancy. Every sound and song in the game is made by code.
        </p>
      </footer>
    </div>
  )
}
