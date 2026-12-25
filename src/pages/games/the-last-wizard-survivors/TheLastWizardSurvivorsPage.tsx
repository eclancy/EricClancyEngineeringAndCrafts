import { useEffect, useRef, useState } from 'react'
import type { GamePageProps } from '../types'
import { useGoogleFonts } from '../../../lib/useGoogleFonts'
import { LoopVideo } from '../../../components/LoopVideo'
import { Lightbox } from '../../../components/Lightbox'
import { UpdatesSignup } from '../../../components/UpdatesSignup'
import { UpdatesLink } from '../../../components/UpdatesLink'
import { TitleArt } from './TitleArt'
import { SurviveDemo } from './SurviveDemo'
import { Grimoire } from './Grimoire'
import { gameSeo } from '../../../data/seo'
import './the-last-wizard-survivors.css'

const CLIPS = '/games/the-last-wizard-survivors/v2/clips/'

const clips = [
  {
    name: 'spells',
    title: 'The spells do the work',
    text: 'Meteors, scorching rays, falling stars and a void lance, all casting on their own while the wizard keeps moving.',
    label:
      'Gameplay: a red-robed wizard circles a crowd in the Enchanted Forest while meteors crater the ground, red rays fork out and a long violet lance sweeps through them.',
  },
  {
    name: 'boss',
    title: 'Elderbark, the Treant',
    text: 'Fifteen minutes in, the chapter boss arrives. Each of the thirteen is built around one idea; this one is slow, immense and impossible to burst down.',
    label:
      'Gameplay: the red-robed wizard fights Elderbark, a giant dark tree whose roots spread across the forest floor, through rays, lightning and meteors.',
  },
  {
    name: 'circle',
    title: 'The Ninth Stone',
    text: 'In the Broken Circle the stones close in around you. Find the gap and get out before the middle falls.',
    label:
      'Gameplay: standing stones drop in a ring around the wizard and the cracked stone boss, as spells burst among a crowd of stone creatures.',
  },
  {
    name: 'sands',
    title: 'The Scorched Sands',
    text: 'Every chapter keeps its own creatures. Out here a rolling tide, a gravity well and falling stars hold off the caravan dead.',
    label:
      'Gameplay: a wizard in gold crosses dark sand at night as a blue wave rolls through a crowd of hooded figures and birds and a purple spiral pulls them together.',
  },
]

const facts: [string, string][] = [
  ['13', 'chapters'],
  ['13', 'bosses'],
  ['42', 'spells'],
  ['12', 'elements'],
  ['21', 'wizards'],
  ['59', 'relics'],
  ['21', 'boons'],
  ['15', 'minutes a run'],
]

export default function TheLastWizardSurvivorsPage({ project }: GamePageProps) {
  const game = project.game
  const images = project.images ?? []
  const [shown, setShown] = useState<number | null>(null)
  const stars = useRef<HTMLDivElement>(null)

  useGoogleFonts([
    'Pixelify Sans:wght@400;500;700',
    'Cinzel:wght@500;700',
    'Alegreya:ital,wght@0,400;0,500;1,400',
  ])

  useEffect(() => {
    document.title = gameSeo['the-last-wizard-survivors'].title
  }, [])

  // The starfield drifts at a fraction of the scroll, behind everything.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        stars.current?.style.setProperty(
          '--drift',
          `${Math.round(window.scrollY * -0.25)}px`,
        )
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div className="tohm-page-root">
      <div ref={stars} className="tohm-stars" aria-hidden="true" />
      <div className="tohm-fog" aria-hidden="true" />

      <a className="tohm-skip" href="#tohm-main">
        Skip to content
      </a>
      <nav className="tohm-topbar" aria-label="Site">
        <a href="/" className="tohm-topbar__home">
          <span aria-hidden="true">←</span> ecec.dev
        </a>
        <a href={`/#project-${project.id}`} className="tohm-topbar__link">
          All projects
        </a>
      </nav>

      <header className="tohm-hero">
        <h1 className="tohm-sr">The Last Wizard: Survivors</h1>
        <TitleArt />
        <div className="tohm-plaque">
          <p className="tohm-plaque__tag">
            You move. <em>Your spells fire themselves.</em>
          </p>
          <p className="tohm-plaque__sub">
            A dark wizard took every wizard who might rival him. He missed one: you. A
            roguelite auto-shooter on the road to his throne.
          </p>
          <div className="tohm-plaque__actions">
            <p className="tohm-btn tohm-btn--gold tohm-btn--big tohm-soon">Coming soon</p>
            <a className="tohm-btn tohm-btn--stone" href="#tohm-try">
              Play the demo
            </a>
          </div>
          <p className="tohm-plaque__meta">
            {game.platform ?? 'Windows'} · {game.players} · keyboard, controller or touch
          </p>
          <UpdatesLink className="tohm-updates-link" />
        </div>
      </header>

      <main id="tohm-main">
        <section id="tohm-try" className="tohm-section" aria-labelledby="tohm-try-title">
          <div className="tohm-heading">
            <p className="tohm-eyebrow">Try it here</p>
            <h2 id="tohm-try-title">Thirty seconds in the wood</h2>
            <p className="tohm-lede">
              A tiny version of the game, with its own sprites. You start with Chain
              Lightning; the dead drop light, and every level you get to pick another
              spell.
            </p>
          </div>
          <SurviveDemo />
        </section>

        <section className="tohm-section" aria-labelledby="tohm-clips-title">
          <div className="tohm-heading">
            <p className="tohm-eyebrow">How it plays</p>
            <h2 id="tohm-clips-title">From the field</h2>
          </div>
          <div className="tohm-clips">
            {clips.map((clip) => (
              <figure key={clip.name} className="tohm-clip">
                <div className="tohm-frame">
                  <LoopVideo
                    src={`${CLIPS}${clip.name}.mp4`}
                    poster={`${CLIPS}${clip.name}.jpg`}
                    label={clip.label}
                    width={960}
                    height={540}
                    className="tohm-clip__video"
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

        <section className="tohm-section tohm-wall" aria-labelledby="tohm-grimoire-title">
          <div className="tohm-heading">
            <p className="tohm-eyebrow">The grimoire</p>
            <h2 id="tohm-grimoire-title">Forty-two spells, twelve elements</h2>
            <p className="tohm-lede">
              Gather enough of one element and it answers with a power of its own. Pick an
              element to see which spells carry it.
            </p>
          </div>
          <Grimoire />
        </section>

        <section className="tohm-section" aria-labelledby="tohm-about-title">
          <div className="tohm-about">
            <div className="tohm-page tohm-about__page">
              <h2 id="tohm-about-title">About the game</h2>
              {game.about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <ul className="tohm-facts" aria-label="By the numbers">
              {facts.map(([n, what]) => (
                <li key={what}>
                  <span className="tohm-facts__n">{n}</span>
                  <span className="tohm-facts__what">{what}</span>
                </li>
              ))}
              <li className="tohm-facts__note">
                every sound and every note of music synthesised by code
              </li>
            </ul>
          </div>
        </section>

        {images.length > 0 && (
          <section className="tohm-section" aria-labelledby="tohm-shots-title">
            <div className="tohm-heading">
              <p className="tohm-eyebrow">Stills</p>
              <h2 id="tohm-shots-title">Screenshots</h2>
            </div>
            <ul className="tohm-shots">
              {images.map((image, i) => (
                <li key={image.src}>
                  <button type="button" className="tohm-shot" onClick={() => setShown(i)}>
                    <img src={image.src} alt={image.alt} loading="lazy" />
                    <span className="tohm-sr">Enlarge</span>
                  </button>
                </li>
              ))}
            </ul>
            <Lightbox
              images={images}
              index={shown}
              onIndexChange={setShown}
              onClose={() => setShown(null)}
              label="The Last Wizard: Survivors screenshots"
            />
          </section>
        )}

        <section className="tohm-section tohm-split" aria-label="Controls and what's new">
          <div className="tohm-panel tohm-controls">
            <h2>Controls</h2>
            <dl>
              <div>
                <dt>
                  <span className="tohm-kbd">W</span>
                  <span className="tohm-kbd">A</span>
                  <span className="tohm-kbd">S</span>
                  <span className="tohm-kbd">D</span> or{' '}
                  <span className="tohm-kbd">←↑↓→</span>
                </dt>
                <dd>Move. That is the whole job.</dd>
              </div>
              <div>
                <dt>
                  <span className="tohm-kbd">Left stick</span>
                </dt>
                <dd>Move, on an Xbox controller</dd>
              </div>
              <div>
                <dt>
                  <span className="tohm-kbd">Enter</span>{' '}
                  <span className="tohm-kbd">Ⓐ</span>
                </dt>
                <dd>Choose a card at a level-up</dd>
              </div>
              <div>
                <dt>
                  <span className="tohm-kbd">Esc</span>{' '}
                  <span className="tohm-kbd">Start</span>
                </dt>
                <dd>Pause, and read your build</dd>
              </div>
            </dl>
            <p className="tohm-controls__note">
              Spells aim and fire by themselves. You choose where to stand.
            </p>
          </div>

          <div className="tohm-panel tohm-news">
            <h2>Coming soon</h2>
            <p className="tohm-muted">
              {project.name} is coming soon. Sign up below to hear when it launches.
            </p>
            <UpdatesSignup
              game={project.id}
              name={project.name}
              className="tohm-signup"
            />
          </div>
        </section>

        <section className="tohm-section tohm-final" aria-labelledby="tohm-final-title">
          <h2 id="tohm-final-title">Step into the circle</h2>
          <p>The full game is coming soon. Until then, there&rsquo;s the demo.</p>
          <a className="tohm-btn tohm-btn--gold tohm-btn--big" href="#tohm-try">
            Play the demo
          </a>
        </section>
      </main>

      <footer className="tohm-footer">
        <img
          src="/games/the-last-wizard-survivors/v2/art/divider.png"
          alt=""
          width={96}
          height={24}
        />
        <p>
          <a href="/">ecec.dev</a>
          <span aria-hidden="true"> · </span>
          <a href="/privacy">Privacy</a>
        </p>
        <p className="tohm-footer__small">
          Made by Eric Clancy. The art is not for reuse.
        </p>
      </footer>
    </div>
  )
}
