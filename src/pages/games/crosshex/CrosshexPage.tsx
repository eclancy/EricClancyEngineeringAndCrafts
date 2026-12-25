import { useEffect, useState, type CSSProperties } from 'react'
import type { GamePageProps } from '../types'
import { useGoogleFonts } from '../../../lib/useGoogleFonts'
import { LoopVideo } from '../../../components/LoopVideo'
import { Lightbox } from '../../../components/Lightbox'
import { UpdatesSignup } from '../../../components/UpdatesSignup'
import { UpdatesLink } from '../../../components/UpdatesLink'
import { gameSeo } from '../../../data/seo'
import { ART, CLIPS } from './art'
import { HexCrosser } from './HexCrosser'
import { PlaceReel } from './PlaceReel'
import { WizardPicker } from './WizardPicker'
import { modes } from './places'
import './crosshex.css'

const clips = [
  {
    name: 'clash',
    title: 'Rune Clash at Emberforge',
    text: 'The rune wakes. Brandt stays in the air, and rains fire on whoever goes to stand on it.',
    label:
      'Gameplay, seen from the fire wizard’s eyes: hovering over a forge among chains and pools of lava, throwing fireballs down as a great rune lights up below.',
  },
  {
    name: 'stars',
    title: 'Lyra takes aim',
    text: 'The lance from the hip, a long look through the staff, a step up onto the air, and a small dark star.',
    label:
      'Gameplay, seen from the star wizard’s eyes: in a courtyard at dusk she fires from a golden lyre staff, then looks through it as rings close around a skeletal wizard, hops into the air and throws a small dark star that drags at everything near it.',
  },
  {
    name: 'march',
    title: 'Golem March on the Sunscar',
    text: 'The golem follows whoever stands beside it. Brynja freezes everyone else, and it walks with us.',
    label:
      'Gameplay, seen from the storm wizard’s eyes: a blizzard breaks over a red desert canyon, two rivals are knocked out, and a huge stone golem starts to walk with the team.',
  },
  {
    name: 'story',
    title: 'The Thirteenth Night',
    text: 'Something has its mouth on the roots of the great tree. Wren wakes an old friend to see to it.',
    label:
      'Gameplay from the story, seen from the beast wizard’s eyes: inside a giant hollow tree, a party of wizards fights creatures of tangled root, and a green spirit beast joins them.',
  },
]

const facts: [string, string][] = [
  ['11', 'wizards'],
  ['7', 'modes'],
  ['11', 'maps'],
  ['12', 'nights of story'],
  ['110', 'ways to bend a spell'],
  ['1–8', 'players'],
]

const controls: [string, string, string][] = [
  ['Move', 'W A S D', 'Left stick'],
  ['Look', 'Mouse', 'Right stick'],
  ['Primary fire', 'Left button', 'RT'],
  ['Second fire', 'Right button', 'LT'],
  ['Abilities', 'Shift and E', 'LB and RB'],
  ['Ultimate', 'Q', 'Y'],
  ['Jump', 'Space', 'A'],
  ['Crouch and slide', 'Ctrl', 'B'],
  ['Reload', 'R', 'X'],
]

export default function CrosshexPage({ project }: GamePageProps) {
  const game = project.game
  const images = project.images ?? []
  const [shown, setShown] = useState<number | null>(null)

  useGoogleFonts([
    'Barlow Condensed:ital,wght@0,600;1,700;1,800',
    'Barlow:wght@400;500;600',
  ])

  useEffect(() => {
    document.title = gameSeo.crosshex.title
  }, [])

  return (
    <div className="cx-root">
      <a className="cx-skip" href="#cx-main">
        Skip to content
      </a>
      <nav className="cx-topbar" aria-label="Site">
        <a href="/">
          <span aria-hidden="true">←</span> ecec.dev
        </a>
        <a href={`/#project-${project.id}`}>All projects</a>
      </nav>

      <header className="cx-hero">
        <div className="cx-hero__art">
          <picture>
            <source media="(max-width: 760px)" srcSet={`${ART}hero-tall.webp`} />
            <img
              src={`${ART}hero-wide.webp`}
              srcSet={`${ART}hero-wide-1440.webp 1440w, ${ART}hero-wide.webp 2400w`}
              sizes="100vw"
              alt="Comic-book art: Lyra winks through a monocle and aims a golden staff whose head is a glowing crosshair, with Tesk throwing lightning on one side and Brandt flying on jets of fire on the other."
              width={2400}
              height={775}
              fetchPriority="high"
            />
          </picture>
          <h1 className="cx-hero__logo">
            <img src={`${ART}logo.webp`} alt="Crosshex" width={1280} height={351} />
          </h1>
        </div>
        <div className="cx-hero__band">
          <p className="cx-hero__tag">Settle it with champions.</p>
          <div className="cx-hero__pitch">
            <p>
              A first-person game of duelling wizards. Eleven of them, each with a staff,
              five spells and an opinion about whose fault it was. Play the story with
              friends, or fight the computer on your own.
            </p>
            <div className="cx-actions">
              <p className="cx-btn cx-btn--soon">
                <span>Coming soon</span>
              </p>
              <a className="cx-btn cx-btn--ghost" href="#cx-wizards">
                <span>Choose your wizard</span>
              </a>
            </div>
            <p className="cx-meta">
              {game.platform} · {game.players} · early build
            </p>
            <UpdatesLink className="cx-updates-link" />
          </div>
        </div>
      </header>

      <main id="cx-main">
        <section
          id="cx-wizards"
          className="cx-section"
          aria-labelledby="cx-wizards-title"
        >
          <div className="cx-heading">
            <h2 id="cx-wizards-title">Choose your wizard</h2>
            <p>
              Four kinds, and no two of a kind play alike. Each has a rule that nobody
              else plays by, and a way of getting about that is only theirs.
            </p>
          </div>
          <WizardPicker />
        </section>

        <section className="cx-section" aria-labelledby="cx-clips-title">
          <div className="cx-heading">
            <h2 id="cx-clips-title">In the game</h2>
          </div>
          <div className="cx-clips">
            {clips.map((clip) => (
              <figure key={clip.name} className="cx-clip">
                <LoopVideo
                  src={`${CLIPS}${clip.name}.mp4`}
                  poster={`${CLIPS}${clip.name}.jpg`}
                  label={clip.label}
                  width={960}
                  height={540}
                  className="cx-clip__video"
                />
                <figcaption>
                  <strong>{clip.title}</strong>
                  {clip.text}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="cx-story" aria-labelledby="cx-story-title">
          <div className="cx-section cx-story__inner">
            <div className="cx-story__text">
              <h2 id="cx-story-title">The Thirteenth Night</h2>
              <p>
                All magic came from one well. Then eleven archmages each decided it should
                be theirs, and on the twelfth night it cracked from lip to root. The land
                broke into pieces, and the pieces did not fall.
              </p>
              <p>
                The archmages were never found. Now something under the well has them, and
                wants the rest. Twelve nights, in four chapters, for one to four. The
                computer plays whoever is missing.
              </p>
              <p>
                In the story your spells cross. Enough hits from your staff leave a hex on
                an enemy, and any other spell from somebody else sets it off.
              </p>
            </div>
            <HexCrosser />
          </div>
        </section>

        <section className="cx-section" aria-labelledby="cx-modes-title">
          <div className="cx-heading">
            <h2 id="cx-modes-title">Or just fight</h2>
            <p>
              Seven other ways to play, alone against the computer or with up to eight of
              you. The computer takes any places left over. And nobody dies: a beaten
              wizard burns down to embers, and stands up again a moment later,
              embarrassed.
            </p>
          </div>
          <ul className="cx-modes">
            {modes.map((mode) => (
              <li key={mode.name}>
                <h3>{mode.name}</h3>
                <p className="cx-modes__who">{mode.who}</p>
                <p>{mode.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="cx-section" aria-labelledby="cx-places-title">
          <div className="cx-heading">
            <h2 id="cx-places-title">Eleven places to fall off</h2>
            <p>Most of them have a drop somewhere, and plenty of spells push.</p>
          </div>
          <PlaceReel />
        </section>

        <section className="cx-section" aria-labelledby="cx-about-title">
          <div className="cx-about">
            <div>
              <h2 id="cx-about-title">About the game</h2>
              {game.about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <ul className="cx-facts" aria-label="By the numbers">
              {facts.map(([n, what]) => (
                <li key={what}>
                  <span className="cx-facts__n">{n}</span> {what}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {images.length > 0 && (
          <section className="cx-section" aria-labelledby="cx-shots-title">
            <div className="cx-heading">
              <h2 id="cx-shots-title">Screenshots</h2>
            </div>
            <ul className="cx-shots">
              {images.map((image, i) => (
                <li key={image.src}>
                  <button type="button" onClick={() => setShown(i)}>
                    <img
                      src={image.src}
                      alt={image.alt}
                      width={1280}
                      height={720}
                      loading="lazy"
                    />
                    <span className="cx-sr">Enlarge</span>
                  </button>
                </li>
              ))}
            </ul>
            <Lightbox
              images={images}
              index={shown}
              onIndexChange={setShown}
              onClose={() => setShown(null)}
              label="Crosshex screenshots"
            />
          </section>
        )}

        <section className="cx-section cx-split" aria-label="Controls and what's new">
          <div className="cx-controls">
            <h2>Controls</h2>
            <table>
              <thead>
                <tr>
                  <td />
                  <th scope="col">Mouse and keys</th>
                  <th scope="col">Pad</th>
                </tr>
              </thead>
              <tbody>
                {controls.map(([what, keys, pad]) => (
                  <tr key={what}>
                    <th scope="row">{what}</th>
                    <td>{keys}</td>
                    <td>{pad}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p>Every one of them can be changed, on a pad too.</p>
          </div>

          <div
            className="cx-news"
            style={{ '--news': `url(${ART}maps/court.webp)` } as CSSProperties}
          >
            <h2>The well is waking</h2>
            <p>
              {project.name} is coming soon. Sign up to hear when there is something to
              play.
            </p>
            <UpdatesSignup game={project.id} name={project.name} className="cx-signup" />
          </div>
        </section>
      </main>

      <footer className="cx-footer">
        <p>
          <a href="/">ecec.dev</a>
          <span aria-hidden="true"> · </span>
          <a href="/privacy">Privacy</a>
        </p>
        <p>
          Made by Eric Clancy in Godot. The wizards, the places and the sounds are made by
          the game&rsquo;s own code, and the pictures of them are taken in the game. The
          logo and the cover art were drawn with ChatGPT. Music: &ldquo;A Legend Will
          Rise&rdquo; by CodeManu and &ldquo;Epic Boss Battle&rdquo; by Juhani Junkala,
          both CC0.
        </p>
      </footer>
    </div>
  )
}
