import { useCallback, useState, type CSSProperties } from 'react'
import { LoopVideo } from '../../../components/LoopVideo'
import { fresh, wizards } from './wizards'

// Whose eyes the film looks through, and when it changes to them, in seconds.
const cuts: [string, number][] = [
  ['fire', 0],
  ['stars', 2.4],
  ['earth', 4.8],
  ['water', 8],
  ['time', 10.6],
  ['electricity', 13.8],
  ['beasts', 16.4],
  ['shadow', 19.6],
  ['potions', 22.4],
  ['bones', 25.6],
  ['frost', 28.6],
]

// A few seconds of each wizard in a match, with who it is written underneath.
export function Film() {
  const [now, setNow] = useState(0)
  const follow = useCallback((seconds: number) => {
    setNow(cuts.findLastIndex(([, from]) => seconds >= from - 0.01))
  }, [])
  const wizard = wizards.find((w) => w.id === cuts[now][0])!

  return (
    <figure className="ch-film" style={{ '--who': wizard.colour } as CSSProperties}>
      <LoopVideo
        src={fresh('clips/gameplay.mp4')}
        poster={fresh('clips/gameplay.jpg')}
        label="Gameplay in first person: each of the eleven wizards casts their spells at other wizards, one after another"
        width={1280}
        height={720}
        onFrame={follow}
      />
      <figcaption>
        <img
          src={fresh(`wizards/${wizard.id}-face.jpg`)}
          alt=""
          width={240}
          height={240}
        />
        <strong>{wizard.name}</strong>
        <span className="ch-role">{wizard.role}</span>
      </figcaption>
    </figure>
  )
}
