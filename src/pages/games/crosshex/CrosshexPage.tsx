import { useEffect, useState, type ReactNode } from 'react'
import type { GamePageProps } from '../types'
import { useGoogleFonts } from '../../../lib/useGoogleFonts'
import { LoopVideo } from '../../../components/LoopVideo'
import { Lightbox } from '../../../components/Lightbox'
import { UpdatesSignup } from '../../../components/UpdatesSignup'
import { UpdatesLink } from '../../../components/UpdatesLink'
import { gameSeo } from '../../../data/seo'
import { Roster } from './Roster'
import { CrossDemo } from './CrossDemo'
import { Nights } from './Nights'
import { Places } from './Places'
import { ART, wizards } from './wizards'
import './crosshex.css'

const clip = (file: string) => `${ART}clips/${file}`

const clips = [
  {
    name: 'duel',
    title: 'One of them can fly',
    caption:
      'Duel, Moonwell Court. Brandt holds jump, and rains fire on Tesk from where Tesk is not.',
    label:
      'Brandt, the fire wizard, flies over a chessboard courtyard at dusk and throws fireballs at a storm wizard below',
  },
  {
    name: 'march',
    title: 'The golem is with us',
    caption:
      'Golem March, Sunscar Causeway. It follows whoever stands beside it, so everybody does.',
    label:
      'Seen by Ambrose, the bone wizard: six wizards fight round a stone golem as it walks down a red desert road',
  },
  {
    name: 'farsight',
    title: 'Looking through the staff',
    caption:
      'Wild Magic, the Grand Orrery. The longer Lyra focuses, the harder it lands, and every focused shot leaves a star.',
    label:
      'Lyra aims through the turning golden rings of her staff at wizards across a model of the night sky',
  },
  {
    name: 'maelstrom',
    title: '“I forgive you! Goodbye!”',
    caption: 'Merrow’s ultimate, Maelstrom. He means both parts.',
    label:
      'Merrow, the water wizard, raises his staff and a whirlpool swallows the courtyard and the fire wizard in it',
  },
]

const numbers: [string, string][] = [
  ['11', 'wizards in four roles'],
  ['88', 'spells, eight each'],
  ['110', 'bends: one thing better, another worse'],
  ['12', 'nights of story'],
  ['7', 'more modes on eleven maps'],
  ['8', 'players online, or two at one screen'],
]

// From the game's README. Every one but Esc can be changed.
const controls: [string, string, string][] = [
  ['Move', 'W A S D', 'Left stick'],
  ['Look', 'Mouse', 'Right stick'],
  ['Primary fire', 'Left button', 'RT'],
  ['Second fire', 'Right button', 'LT'],
  ['First ability', 'Shift', 'LB'],
  ['Second ability', 'E', 'RB'],
  ['Ultimate', 'Q', 'Y'],
  ['Jump', 'Space', 'A'],
  ['Crouch, and slide', 'Ctrl', 'B'],
  ['Reload', 'R', 'X'],
  ['Point something out', 'Middle button', 'D-pad left'],
  ['Say something', 'T', 'D-pad up'],
  ['Scores', 'Tab', 'Back'],
  ['Pause', 'Esc', 'Start'],
]

export default function CrosshexPage({ project }: GamePageProps) {
  const { game } = project
  const images = project.images ?? []
  const [shot, setShot] = useState<number | null>(null)
  const [wizard, setWizard] = useState('stars')

  useGoogleFonts([
    'Barlow Condensed:ital,wght@0,600;0,800;1,700;1,900',
    'Barlow:ital,wght@0,400;0,600;1,400',
  ])

  useEffect(() => {
    document.title = gameSeo.crosshex.title
  }, [])

  return (
    <div className="ch">
      <a href="#ch-main" className="ch-skip">
        Skip to the game
      </a>
      <header className="ch-topbar">
        <a href="/">
          <span aria-hidden="true">←</span> ecec.dev
        </a>
        <a href={`/#project-${project.id}`}>All projects</a>
      </header>

      <main id="ch-main">
        {/* ---------- The painting ---------- */}
        <section className="ch-hero" aria-labelledby="ch-title">
          <picture className="ch-hero__art">
            <source media="(max-width: 700px)" srcSet={`${ART}art/hero-narrow.jpg`} />
            <img
              src={`${ART}art/hero.jpg`}
              alt="Lyra, the star wizard, winks and points her staff, with a glowing crosshair in it. Tesk throws lightning on the left, Brandt flies past on flames on the right."
              width={2200}
              height={710}
              fetchPriority="high"
            />
          </picture>
          <h1 id="ch-title" className="ch-hero__logo">
            <img src={`${ART}art/logo.png`} alt="Crosshex" width={1000} height={274} />
          </h1>
          <div className="ch-hero__foot">
            <div>
              <p className="ch-hero__line">
                Eleven colleges. One cracked well. <em>No referees.</em>
              </p>
              <p className="ch-hero__what">{project.tagline}</p>
            </div>
            <div className="ch-hero__do">
              <p className="ch-btn ch-btn--gold ch-btn--big">Coming soon</p>
              <UpdatesLink className="ch-updates-link" />
            </div>
            <ul className="ch-hero__facts" aria-label="At a glance">
              <li>{game.players}</li>
              <li>{game.platform ?? 'Windows'}</li>
              <li>Keyboard and mouse, or a controller</li>
            </ul>
          </div>
        </section>

        {/* ---------- The picking screen ---------- */}
        <section className="ch-section ch-section--court" aria-labelledby="ch-h-roster">
          <Head id="ch-h-roster" title="Choose your wizard">
            No two play alike. Point at one and they will tell you what they think of it.
          </Head>
          <Roster chosen={wizard} onChoose={setWizard} />
        </section>

        {/* ---------- Crossing spells ---------- */}
        <section className="ch-section ch-section--well" aria-labelledby="ch-h-cross">
          <Head id="ch-h-cross" title="Cross your spells">
            Your shots leave a hex. Only a spell from <em>somebody else</em> sets it off,
            and what happens then depends on whose hex it was. On your own you cannot.
          </Head>
          <CrossDemo you={wizard} onYou={setWizard} />
        </section>

        {/* ---------- The story ---------- */}
        <section className="ch-section" aria-labelledby="ch-h-story">
          <Head id="ch-h-story" title="The Thirteenth Night">
            Twelve wakings, for one to four who cannot stand each other. Something under
            the well has the old archmages, and wants the rest.
          </Head>
          <Nights />
          <div className="ch-pair">
            <Clip
              name="couch"
              title="Two at one screen"
              label="Two players share a screen, one view above the other, holding a churchyard at dusk with lightning and potions"
            >
              Half of the screen each, with a controller or the keyboard, or four of you
              online. Four go, always: the computer plays whoever is missing.
            </Clip>
            <Clip
              name="well"
              title="A long way down"
              label="At the bottom of the well, Brynja sweeps a wave of frost over a creature with a stone shield while a friend burns it"
            >
              Knocked out, you leave embers, and a friend who stands by them gets you back
              up. Every night leaves a robe in the wardrobe, too.
            </Clip>
          </div>
        </section>

        {/* ---------- Clips ---------- */}
        <section className="ch-section ch-section--dusk" aria-labelledby="ch-h-clips">
          <Head id="ch-h-clips" title="Straight from the game">
            Computer wizards at the staffs, nothing touched up.
          </Head>
          <div className="ch-clips">
            {clips.map((c) => (
              <Clip key={c.name} name={c.name} title={c.title} label={c.label}>
                {c.caption}
              </Clip>
            ))}
          </div>
        </section>

        {/* ---------- Modes and maps ---------- */}
        <section className="ch-section" aria-labelledby="ch-h-modes">
          <Head id="ch-h-modes" title="Seven more ways to fall out">
            Against the computer on Easy, Normal or Hard, or with friends. Pick a mode and
            see where it is played.
          </Head>
          <Places />
        </section>

        {/* ---------- About, by numbers ---------- */}
        <section className="ch-section ch-section--dusk" aria-labelledby="ch-h-about">
          <Head id="ch-h-about" title="What this is" />
          <ul className="ch-numbers">
            {numbers.map(([n, what]) => (
              <li key={what}>
                <b>{n}</b> <span>{what}</span>
              </li>
            ))}
          </ul>
          <div className="ch-about">
            <div className="ch-panel ch-prose">
              {game.about.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <p className="ch-tech">{project.tech.join('  ·  ')}</p>
            </div>
            <div className="ch-panel ch-keys">
              <h3 id="ch-h-keys">Keys and buttons</h3>
              <table aria-labelledby="ch-h-keys">
                <thead>
                  <tr>
                    <th scope="col">Action</th>
                    <th scope="col">Keyboard</th>
                    <th scope="col">Controller</th>
                  </tr>
                </thead>
                <tbody>
                  {controls.map(([what, key, pad]) => (
                    <tr key={what}>
                      <th scope="row">{what}</th>
                      <td>
                        <kbd>{key}</kbd>
                      </td>
                      <td>
                        <kbd>{pad}</kbd>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p>Every one of them but Esc can be changed.</p>
            </div>
          </div>
        </section>

        {/* ---------- Screenshots ---------- */}
        {images.length > 0 && (
          <section className="ch-section" aria-labelledby="ch-h-shots">
            <Head id="ch-h-shots" title="Have a look round" />
            <ul className="ch-shots">
              {images.map((img, i) => (
                <li key={img.src}>
                  <button
                    type="button"
                    onClick={() => setShot(i)}
                    aria-label={`Enlarge: ${img.alt}`}
                  >
                    <img src={img.src} alt="" loading="lazy" />
                  </button>
                </li>
              ))}
            </ul>
            <Lightbox
              images={images}
              index={shot}
              onIndexChange={setShot}
              onClose={() => setShot(null)}
              label={`${project.name} screenshots`}
            />
          </section>
        )}

        {/* ---------- Coming soon ---------- */}
        <section className="ch-section ch-section--soon" aria-labelledby="ch-h-soon">
          <div className="ch-line-up" aria-hidden="true">
            {wizards.map((w) => (
              <span key={w.id}>
                <img
                  src={`${ART}wizards/${w.id}-face.jpg`}
                  alt=""
                  width={200}
                  height={200}
                  loading="lazy"
                />
              </span>
            ))}
          </div>
          <Head id="ch-h-soon" title="The well is waking">
            {project.name} is coming soon. Leave your address, and hear when it launches.
          </Head>
          <UpdatesSignup game={project.id} name={project.name} className="ch-signup" />
        </section>
      </main>

      <footer className="ch-footer">
        <a href="/">ecec.dev</a>
        <a href="/privacy">Privacy</a>
        <span>Made by Eric Clancy.</span>
      </footer>
    </div>
  )
}

function Head({
  id,
  title,
  children,
}: {
  id: string
  title: string
  children?: ReactNode
}) {
  return (
    <header className="ch-head">
      <h2 id={id}>{title}</h2>
      {children && <p>{children}</p>}
    </header>
  )
}

function Clip({
  name,
  title,
  label,
  children,
}: {
  name: string
  title: string
  label: string
  children: ReactNode
}) {
  return (
    <figure className="ch-clip">
      <LoopVideo
        src={clip(`${name}.mp4`)}
        poster={clip(`${name}.jpg`)}
        label={label}
        width={960}
        height={540}
        className="ch-clip__frame"
      />
      <figcaption>
        <h3>{title}</h3>
        <p>{children}</p>
      </figcaption>
    </figure>
  )
}
