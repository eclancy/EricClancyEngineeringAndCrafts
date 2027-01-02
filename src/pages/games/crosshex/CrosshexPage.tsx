import { useEffect, useState, type CSSProperties, type ReactNode } from 'react'
import type { GamePageProps } from '../types'
import { useGoogleFonts } from '../../../lib/useGoogleFonts'
import { LoopVideo } from '../../../components/LoopVideo'
import { Lightbox } from '../../../components/Lightbox'
import { UpdatesSignup } from '../../../components/UpdatesSignup'
import { UpdatesLink } from '../../../components/UpdatesLink'
import { gameSeo } from '../../../data/seo'
import { Roster } from './Roster'
import { Film } from './Film'
import { Nights } from './Nights'
import { Places } from './Places'
import { fresh, wizards } from './wizards'
import './crosshex.css'

const clip = (file: string) => fresh(`clips/${file}`)

// One clip for each mode, and each seen through somebody else's eyes: what the mode is, and what
// that wizard is good for in it.
const clips = [
  {
    name: 'duel',
    title: 'Duel',
    who: '1 v 1',
    what: 'One wizard against another, with nobody to help. Win three rounds to win the match.',
    wizard: 'electricity',
    plays: 'Made for this. He dashes in, locks on with lightning and does not let go.',
    label: 'Seen by Tesk, the storm wizard, as he fights one other wizard',
  },
  {
    name: 'clash',
    title: 'Rune Clash',
    who: '3 v 3',
    what: 'Two teams fight over one rune in the middle of the map. Stand on it to score.',
    wizard: 'fire',
    plays: 'Everybody crowds onto the rune, right where he drops his fireballs.',
    label:
      'Seen by Brandt, the fire wizard, as he throws fireballs at a crowd round a rune',
  },
  {
    name: 'siege',
    title: 'Golem Siege',
    who: '4 v 4',
    what: 'Attack, then defend. Wake a stone golem and escort it through the enemy’s gate.',
    wizard: 'frost',
    plays: 'Her ice shield gives the whole team something to walk behind.',
    label:
      'Seen by Brynja, the frost wizard, as she shields her team, then freezes and knocks out three enemies',
  },
  {
    name: 'march',
    title: 'Golem March',
    who: '3 v 3',
    what: 'One golem, two teams. It walks for whoever stands beside it, so push it to the enemy’s gate.',
    wizard: 'water',
    plays: 'The team has to stay close to the golem, and he keeps them healed.',
    label: 'Seen by Merrow, the water wizard, beside a stone golem on a desert road',
  },
  {
    name: 'coven',
    title: 'Coven Clash',
    who: '3 v 3',
    what: 'Once you are knocked out, you are out until the next round. Last team standing wins it.',
    wizard: 'shadow',
    plays:
      'She sneaks up on whoever strays from the team, and makes it three against two.',
    label:
      'Seen by Sable, the shadow wizard, as she goes unseen round a wall and attacks from behind',
  },
  {
    name: 'wild',
    title: 'Wild Magic',
    who: 'Free-for-all',
    what: 'Six wizards and no teams. The first to twelve knock-outs wins.',
    wizard: 'stars',
    plays: 'With this many targets, she stays far away and picks them off one by one.',
    label: 'Seen by Lyra, the star wizard, as she aims at other wizards across the map',
  },
]

const numbers: [string, string][] = [
  ['11', 'wizards to play'],
  ['88', 'spells, eight for each wizard'],
  ['110', 'ways to change how a spell works'],
  ['12', 'story missions'],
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
            <source media="(max-width: 700px)" srcSet={fresh('art/hero-narrow.jpg')} />
            <img
              src={fresh('art/hero.jpg')}
              alt="Tesk, the storm wizard, in purple, and Brandt, the fire wizard, in red, grin at each other over their crossed staffs, on a magic circle under a crescent moon"
              width={2200}
              height={710}
              fetchPriority="high"
            />
          </picture>
          <h1 id="ch-title" className="ch-hero__logo">
            <img src={fresh('art/logo.png')} alt="Crosshex" width={1000} height={259} />
          </h1>
          <div className="ch-hero__foot">
            <div>
              <p className="ch-hero__line">
                Fast, first-person <em>wizard battles.</em>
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
          <Head id="ch-h-roster" title="Choose your wizard" />
          <Roster />
        </section>

        {/* ---------- Gameplay ---------- */}
        <section className="ch-section ch-section--well" aria-labelledby="ch-h-play">
          <Head id="ch-h-play" title="See it in action">
            A few seconds with each of the eleven.
          </Head>
          <Film />
        </section>

        {/* ---------- The story ---------- */}
        <section className="ch-section" aria-labelledby="ch-h-story">
          <Head id="ch-h-story" title="The Thirteenth Night">
            A story in twelve missions, for one to four players. Something is waking up at
            the bottom of an old magic well, and eleven rival wizards have to stop it
            together.
          </Head>
          <Nights />
          <div className="ch-pair">
            <Clip
              name="couch"
              title="Two at one screen"
              label="Two players share a screen, one view above the other, holding a churchyard at dusk with lightning and potions"
            >
              Play the story with a friend on the same sofa, or with up to three online.
              The computer plays any wizard who is missing.
            </Clip>
            <Clip
              name="well"
              title="A long way down"
              label="At the bottom of the well, Brynja sweeps a wave of frost over a creature with a stone shield while a friend burns it"
            >
              Fight your way down together. If you are knocked out, a friend can get you
              back up. Every mission you finish unlocks new clothes.
            </Clip>
          </div>
        </section>

        {/* ---------- Clips ---------- */}
        <section className="ch-section ch-section--dusk" aria-labelledby="ch-h-clips">
          <Head id="ch-h-clips" title="Straight from the game">
            Six ways to fight, and who shines in each.
          </Head>
          <div className="ch-clips">
            {clips.map((c) => {
              const wizard = wizards.find((w) => w.id === c.wizard)
              return (
                <Clip
                  key={c.name}
                  name={c.name}
                  title={c.title}
                  who={c.who}
                  label={c.label}
                >
                  {c.what}
                  {wizard && (
                    <span
                      className="ch-with"
                      style={{ '--who': wizard.colour } as CSSProperties}
                    >
                      <img
                        src={fresh(`wizards/${wizard.id}-face.jpg`)}
                        alt=""
                        width={240}
                        height={240}
                        loading="lazy"
                      />
                      <span>
                        <b>
                          {wizard.name} <small>{wizard.role}</small>
                        </b>
                        {c.plays}
                      </span>
                    </span>
                  )}
                </Clip>
              )
            })}
          </div>
        </section>

        {/* ---------- Modes and maps ---------- */}
        <section className="ch-section" aria-labelledby="ch-h-modes">
          <Head id="ch-h-modes" title="Modes and maps">
            Play with friends or against the computer, on Gentle, Easy, Normal or Hard.
            Pick a mode to see its maps.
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
          <picture>
            <source
              media="(max-width: 760px)"
              srcSet={fresh('art/together-narrow.jpg')}
            />
            <img
              className="ch-together"
              src={fresh('art/together.jpg')}
              alt="All eleven wizards of Crosshex, side by side"
              width={2400}
              height={1000}
              loading="lazy"
            />
          </picture>
          <Head id="ch-h-soon" title="Coming soon">
            Leave your email address, and hear when {project.name} is out.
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
  who,
  label,
  children,
}: {
  name: string
  title: string
  who?: string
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
        <h3>
          {title} {who && <small>{who}</small>}
        </h3>
        <div className="ch-clip__what">{children}</div>
      </figcaption>
    </figure>
  )
}
